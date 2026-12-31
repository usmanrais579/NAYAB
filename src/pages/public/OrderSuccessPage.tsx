import { Link } from 'react-router-dom';
import { CheckCircle2, PackageCheck, PhoneCall, Truck, Home } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPKR } from '../../i18n/translations';

export function OrderSuccessPage() {
  const { language, t, lastPlacedOrder } = useStore();

  if (!lastPlacedOrder) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-2xl font-semibold text-[#0F1B2D]">
          {language === 'ur' ? 'آرڈر کی تفصیل دستیاب نہیں' : 'No Recent Order Found'}
        </h1>
        <div className="flex justify-center gap-3">
          <Link
            to="/track-order"
            className="min-h-[48px] inline-flex items-center px-6 rounded-lg bg-[#0F1B2D] text-white text-sm font-medium"
          >
            {t('trackYourOrder')}
          </Link>
          <Link
            to="/shop"
            className="min-h-[48px] inline-flex items-center px-6 rounded-lg border border-[#E5E1D8] bg-white text-[#0F1B2D] text-sm font-medium"
          >
            {t('continueShopping')}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 lg:py-16 space-y-8">
      <div className="bg-white rounded-[16px] border border-[#E5E1D8] p-8 sm:p-10 text-center space-y-4">
        <div className="w-16 h-16 mx-auto rounded-full bg-[#2E7D5B]/10 flex items-center justify-center">
          <CheckCircle2 className="w-9 h-9 text-[#2E7D5B]" strokeWidth={1.75} />
        </div>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F1B2D]">
          {t('orderPlacedHeading')}
        </h1>
        <p className="text-sm text-[#6B7280]">{t('weWillCallConfirm')}</p>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#F7F5F0] border border-[#E5E1D8] text-sm">
          <span className="text-[#6B7280]">{t('orderNumberLabel')}:</span>
          <span className="font-mono font-bold text-[#0F1B2D]">
            {lastPlacedOrder.orderNumber}
          </span>
        </div>

        {lastPlacedOrder.paymentMethod === 'Easypaisa' && (
          <div className="max-w-md mx-auto p-3 rounded-lg bg-[#C77D0A]/10 text-[#C77D0A] text-xs font-medium">
            {t('easypaisaVerifyNote')}
          </div>
        )}
      </div>

      {/* Summary Card */}
      <div className="bg-white rounded-[12px] border border-[#E5E1D8] p-6 sm:p-8 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-5 border-b border-[#E5E1D8] text-sm">
          <div>
            <span className="text-xs text-[#6B7280] block">{t('paymentMethod')}</span>
            <span className="font-semibold text-[#0F1B2D]">
              {lastPlacedOrder.paymentMethod === 'COD'
                ? t('codTitle')
                : t('easypaisaTitle')}
            </span>
          </div>
          <div>
            <span className="text-xs text-[#6B7280] block">{t('phoneNumber')}</span>
            <span className="font-mono font-semibold text-[#0F1B2D]">
              {lastPlacedOrder.phone}
            </span>
          </div>
          <div>
            <span className="text-xs text-[#6B7280] block">{t('total')}</span>
            <span className="font-semibold text-[#0F1B2D] tabular-nums">
              {formatPKR(lastPlacedOrder.total)}
            </span>
          </div>
        </div>

        <div className="text-sm">
          <span className="text-xs text-[#6B7280] block mb-1">
            {t('completeAddress')}
          </span>
          <p className="text-[#1F2937]">
            {lastPlacedOrder.customerName} — {lastPlacedOrder.address},{' '}
            {lastPlacedOrder.city}
          </p>
        </div>

        <div className="space-y-2.5 pt-3 border-t border-[#E5E1D8]">
          {lastPlacedOrder.items.map((item, idx) => (
            <div
              key={`${item.productId}-${idx}`}
              className="flex justify-between text-sm"
            >
              <span className="text-[#1F2937]">
                {language === 'ur' ? item.nameUr : item.name} ({item.size}, {item.color}) ×
                {item.quantity}
              </span>
              <span className="font-medium text-[#0F1B2D] tabular-nums">
                {formatPKR(item.sellingPrice * item.quantity)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Next Steps Timeline */}
      <div className="bg-white rounded-[12px] border border-[#E5E1D8] p-6 sm:p-8">
        <h2 className="font-serif text-lg font-semibold text-[#0F1B2D] mb-5">
          {language === 'ur' ? 'اگلے مراحل' : 'What Happens Next'}
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          {[
            { icon: PhoneCall, label: language === 'ur' ? 'آرڈر کی تصدیق' : 'Order Confirmed' },
            { icon: PackageCheck, label: language === 'ur' ? 'تیاری' : 'Being Prepared' },
            { icon: Truck, label: language === 'ur' ? 'راستے میں' : 'On the Way' },
            { icon: Home, label: language === 'ur' ? 'ڈیلیور' : 'Delivered' },
          ].map((step) => (
            <div
              key={step.label}
              className="p-3 rounded-xl bg-[#F7F5F0] border border-[#E5E1D8] flex flex-col items-center gap-2"
            >
              <step.icon className="w-5 h-5 text-[#0F1B2D]" strokeWidth={1.5} />
              <span className="text-xs font-medium text-[#1F2937]">{step.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <Link
          to={`/track-order?order=${encodeURIComponent(lastPlacedOrder.orderNumber)}&phone=${encodeURIComponent(lastPlacedOrder.phone)}`}
          className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-8 rounded-lg bg-[#0F1B2D] text-white text-sm font-semibold hover:bg-[#192b47]"
        >
          {t('trackYourOrder')}
        </Link>
        <Link
          to="/shop"
          className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-8 rounded-lg border border-[#0F1B2D] bg-white text-[#0F1B2D] text-sm font-semibold hover:bg-[#F7F5F0]"
        >
          {t('continueShopping')}
        </Link>
      </div>
    </div>
  );
}
