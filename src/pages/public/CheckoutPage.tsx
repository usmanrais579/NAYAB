import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Banknote, ChevronDown, MessageCircle, Smartphone, Upload, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPKR } from '../../i18n/translations';
import type { PaymentMethod } from '../../types';

const PAKISTAN_CITIES = [
  'Lahore',
  'Karachi',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Quetta',
  'Sialkot',
  'Gujranwala',
  'Hyderabad',
  'Bahawalpur',
  'Sargodha',
  'Abbottabad',
  'Other',
];

export function CheckoutPage() {
  const {
    language,
    t,
    cart,
    cartSubtotal,
    settings,
    clearCart,
    setLastPlacedOrder,
    refreshPublicData,
  } = useStore();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Lahore');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(
    settings?.codEnabled === false && settings?.easypaisaEnabled ? 'Easypaisa' : 'COD'
  );
  const [easypaisaTxnId, setEasypaisaTxnId] = useState('');
  const [screenshotDataUrl, setScreenshotDataUrl] = useState('');
  const [mobileSummaryOpen, setMobileSummaryOpen] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const deliveryBase = settings?.deliveryCharges ?? 200;
  const freeMin = settings?.freeDeliveryMinimum ?? 5000;
  const deliveryCharges =
    cartSubtotal === 0 || (freeMin > 0 && cartSubtotal >= freeMin)
      ? 0
      : deliveryBase;
  const total = cartSubtotal + deliveryCharges;

  const whatsappCheckoutMessage = encodeURIComponent(
    [
      'Assalam-o-Alaikum, I would like to place an order from NAYAB COLLECTION:',
      '',
      ...cart.map(
        (item, idx) =>
          `${idx + 1}. ${item.name} | Size: ${item.size} | Color: ${item.color} | Qty: ${item.quantity} | ${formatPKR(item.sellingPrice * item.quantity)}`
      ),
      '',
      `Subtotal: ${formatPKR(cartSubtotal)}`,
      `Delivery: ${deliveryCharges === 0 ? 'Free' : formatPKR(deliveryCharges)}`,
      `Total: ${formatPKR(total)}`,
      ...(fullName.trim() ? [`Name: ${fullName.trim()}`] : []),
      ...(phone.trim() ? [`Phone: ${phone.trim()}`] : []),
      ...(city.trim() ? [`City: ${city.trim()}`] : []),
      ...(address.trim() ? [`Address: ${address.trim()}`] : []),
      `Payment: ${paymentMethod}${
        paymentMethod === 'Easypaisa' && easypaisaTxnId.trim()
          ? ` (TID: ${easypaisaTxnId.trim()})`
          : ''
      }`,
    ].join('\n')
  );
  const whatsappCheckoutUrl = `https://wa.me/${settings?.whatsapp || '923233097016'}?text=${whatsappCheckoutMessage}`;

  if (cart.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-2xl font-semibold text-[#0F1B2D]">
          {t('emptyCartTitle')}
        </h1>
        <Link
          to="/shop"
          className="inline-flex items-center justify-center min-h-[48px] px-8 rounded-lg bg-[#B8924A] text-[#0F1B2D] font-semibold text-sm"
        >
          {t('startShopping')}
        </Link>
      </div>
    );
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      setErrors((prev) => ({
        ...prev,
        screenshot: 'Screenshot must be under 3 MB.',
      }));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setScreenshotDataUrl(reader.result);
        setErrors((prev) => {
          const next = { ...prev };
          delete next.screenshot;
          return next;
        });
      }
    };
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName =
        language === 'ur' ? 'مکمل نام درج کریں' : 'Please enter your full name';
    }
    const digits = phone.replace(/\D/g, '');
    const normalized = digits.startsWith('92') && digits.length === 12 ? `0${digits.slice(2)}` : digits;
    if (!/^03\d{9}$/.test(normalized)) {
      nextErrors.phone =
        language === 'ur'
          ? 'درست پاکستانی موبائل نمبر درج کریں (03XX-XXXXXXX)'
          : 'Enter a valid Pakistani mobile number (03XX-XXXXXXX)';
    }
    if (!city.trim()) {
      nextErrors.city = language === 'ur' ? 'شہر منتخب کریں' : 'Please select your city';
    }
    if (address.trim().length < 6) {
      nextErrors.address =
        language === 'ur'
          ? 'مکمل پتہ درج کریں'
          : 'Please enter your complete street address';
    }
    if (paymentMethod === 'Easypaisa' && easypaisaTxnId.trim().length < 4) {
      nextErrors.easypaisaTxnId =
        language === 'ur'
          ? 'درست ٹرانزیکشن آئی ڈی درج کریں'
          : 'Please enter your Easypaisa Transaction ID';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/public/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim() || undefined,
          city,
          address: address.trim(),
          notes: notes.trim() || undefined,
          paymentMethod,
          easypaisaTxnId:
            paymentMethod === 'Easypaisa' ? easypaisaTxnId.trim() : undefined,
          easypaisaScreenshot:
            paymentMethod === 'Easypaisa' && screenshotDataUrl
              ? screenshotDataUrl
              : undefined,
          items: cart.map((item) => ({
            productId: item.productId,
            size: item.size,
            color: item.color,
            quantity: item.quantity,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.error || 'Could not place order. Please review your details.');
        return;
      }

      setLastPlacedOrder(data.order);
      clearCart();
      refreshPublicData();
      navigate('/order-success');
    } catch {
      setSubmitError('Network error while placing order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const summaryContent = (
    <div className="space-y-4">
      <div className="space-y-3 max-h-64 overflow-y-auto pe-1">
        {cart.map((item) => (
          <div
            key={`${item.productId}-${item.size}-${item.color}`}
            className="flex items-start justify-between gap-3 text-sm"
          >
            <div>
              <div className="font-medium text-[#0F1B2D]">
                {language === 'ur' ? item.nameUr : item.name}
              </div>
              <div className="text-xs text-[#6B7280]">
                {item.size} · {item.color} · ×{item.quantity}
              </div>
            </div>
            <span className="font-medium text-[#0F1B2D] tabular-nums shrink-0">
              {formatPKR(item.sellingPrice * item.quantity)}
            </span>
          </div>
        ))}
      </div>

      <div className="space-y-2.5 pt-4 border-t border-[#E5E1D8] text-sm tabular-nums">
        <div className="flex justify-between text-[#6B7280]">
          <span>{t('subtotal')}</span>
          <span>{formatPKR(cartSubtotal)}</span>
        </div>
        <div className="flex justify-between text-[#6B7280]">
          <span>{t('deliveryCharges')}</span>
          <span>
            {deliveryCharges === 0 ? t('freeDelivery') : formatPKR(deliveryCharges)}
          </span>
        </div>
        <div className="flex justify-between pt-3 border-t border-[#E5E1D8] text-base font-bold text-[#0F1B2D]">
          <span>{t('total')}</span>
          <span>{formatPKR(total)}</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      {/* Step Indicator */}
      <div className="flex items-center gap-2 text-xs font-medium text-[#6B7280] mb-6">
        <Link to="/cart" className="hover:text-[#0F1B2D]">
          {t('stepCart')}
        </Link>
        <span>&gt;</span>
        <span className="text-[#0F1B2D] font-semibold">{t('stepDetails')}</span>
        <span>&gt;</span>
        <span className="text-[#0F1B2D] font-semibold">{t('stepPayment')}</span>
      </div>

      <h1 className="font-serif text-3xl font-semibold text-[#0F1B2D] mb-8">
        {t('checkoutTitle')}
      </h1>

      {/* Mobile Collapsible Summary */}
      <div className="lg:hidden mb-6 bg-white rounded-[12px] border border-[#E5E1D8] overflow-hidden">
        <button
          type="button"
          onClick={() => setMobileSummaryOpen((o) => !o)}
          className="w-full flex items-center justify-between px-4 py-3.5 text-sm font-semibold text-[#0F1B2D]"
        >
          <span className="flex items-center gap-2">
            <span>{language === 'ur' ? 'آرڈر کا خلاصہ' : 'Order Summary'}</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${
                mobileSummaryOpen ? 'rotate-180' : ''
              }`}
            />
          </span>
          <span className="tabular-nums">{formatPKR(total)}</span>
        </button>
        {mobileSummaryOpen && (
          <div className="px-4 pb-4 pt-2 border-t border-[#E5E1D8]">
            {summaryContent}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-8 bg-white rounded-[12px] border border-[#E5E1D8] p-6 sm:p-8 space-y-6"
          noValidate
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-[#1F2937] mb-1.5">
                {t('fullName')} *
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Hamza Tariq"
                className="w-full h-12 px-4 rounded-lg border border-[#E5E1D8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B8924A]"
              />
              {errors.fullName && (
                <p className="mt-1 text-xs text-[#B3261E]">{errors.fullName}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1F2937] mb-1.5">
                {t('phoneNumber')} (03XX-XXXXXXX) *
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0300-1234567"
                className={`w-full h-12 px-4 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-[#B8924A] ${
                  errors.phone ? 'border-[#B3261E]' : 'border-[#E5E1D8]'
                }`}
              />
              {errors.phone && (
                <p className="mt-1 text-xs text-[#B3261E]">{errors.phone}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1F2937] mb-1.5">
                {t('emailOptional')}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.com"
                className="w-full h-12 px-4 rounded-lg border border-[#E5E1D8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B8924A]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#1F2937] mb-1.5">
                {t('city')} *
              </label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full h-12 px-4 rounded-lg border border-[#E5E1D8] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#B8924A]"
              >
                {PAKISTAN_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-[#1F2937] mb-1.5">
              {t('completeAddress')} *
            </label>
            <textarea
              rows={2}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House / Flat No., Street, Sector / Block, Landmark"
              className="w-full p-3.5 rounded-lg border border-[#E5E1D8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B8924A]"
            />
            {errors.address && (
              <p className="mt-1 text-xs text-[#B3261E]">{errors.address}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-[#1F2937] mb-1.5">
              {t('orderNotesOptional')}
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={
                language === 'ur'
                  ? 'مثال: شام 5 بجے کے بعد کال کریں'
                  : 'e.g., Call before delivery'
              }
              className="w-full h-12 px-4 rounded-lg border border-[#E5E1D8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B8924A]"
            />
          </div>

          {/* Payment Method Radio Cards */}
          <div className="space-y-3 pt-4 border-t border-[#E5E1D8]">
            <h2 className="text-base font-semibold text-[#0F1B2D]">
              {t('paymentMethod')}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {settings?.codEnabled !== false && (
                <label
                  className={`cursor-pointer rounded-xl border p-4 flex items-start gap-3 transition-colors ${
                    paymentMethod === 'COD'
                      ? 'border-[#0F1B2D] bg-[#F7F5F0]'
                      : 'border-[#E5E1D8] hover:border-[#0F1B2D]/40'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === 'COD'}
                    onChange={() => setPaymentMethod('COD')}
                    className="mt-1 accent-[#0F1B2D]"
                  />
                  <div>
                    <div className="flex items-center gap-2 font-semibold text-sm text-[#0F1B2D]">
                      <Banknote className="w-4 h-4 text-[#B8924A]" strokeWidth={1.5} />
                      <span>{t('codTitle')}</span>
                    </div>
                    <p className="text-xs text-[#6B7280] mt-1">{t('codDesc')}</p>
                  </div>
                </label>
              )}

              {settings?.easypaisaEnabled !== false && (
                <label
                  className={`cursor-pointer rounded-xl border p-4 flex items-start gap-3 transition-colors ${
                    paymentMethod === 'Easypaisa'
                      ? 'border-[#0F1B2D] bg-[#F7F5F0]'
                      : 'border-[#E5E1D8] hover:border-[#0F1B2D]/40'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === 'Easypaisa'}
                    onChange={() => setPaymentMethod('Easypaisa')}
                    className="mt-1 accent-[#0F1B2D]"
                  />
                  <div>
                    <div className="flex items-center gap-2 font-semibold text-sm text-[#0F1B2D]">
                      <Smartphone className="w-4 h-4 text-[#2E7D5B]" strokeWidth={1.5} />
                      <span>{t('easypaisaTitle')}</span>
                    </div>
                    <p className="text-xs text-[#6B7280] mt-1">{t('easypaisaDesc')}</p>
                  </div>
                </label>
              )}
            </div>

            {paymentMethod === 'Easypaisa' && (
              <div className="mt-4 rounded-xl border border-[#E5E1D8] bg-[#F7F5F0] p-5 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="text-xs text-[#6B7280] block">
                      {t('accountTitle')}
                    </span>
                    <span className="font-semibold text-[#0F1B2D]">
                      {settings?.easypaisaTitle || 'Nayab Collection'}
                    </span>
                  </div>
                  <div>
                    <span className="text-xs text-[#6B7280] block">
                      {t('accountNumber')}
                    </span>
                    <span className="font-mono font-semibold text-[#0F1B2D] tabular-nums">
                      {settings?.easypaisaNumber || '0300-1234567'}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-[#1F2937]">
                  {language === 'ur'
                    ? settings?.easypaisaInstructionsUr
                    : settings?.easypaisaInstructions}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#1F2937] mb-1">
                      {t('transactionId')} *
                    </label>
                    <input
                      type="text"
                      value={easypaisaTxnId}
                      onChange={(e) => setEasypaisaTxnId(e.target.value)}
                      placeholder="EP-12345678"
                      className="w-full h-12 px-3.5 rounded-lg border border-[#E5E1D8] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#B8924A]"
                    />
                    {errors.easypaisaTxnId && (
                      <p className="mt-1 text-xs text-[#B3261E]">
                        {errors.easypaisaTxnId}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#1F2937] mb-1">
                      {t('uploadScreenshot')}
                    </label>
                    <label className="h-12 px-3.5 rounded-lg border border-dashed border-[#0F1B2D]/40 bg-white flex items-center gap-2 text-xs text-[#0F1B2D] cursor-pointer hover:border-[#B8924A]">
                      <Upload className="w-4 h-4 text-[#B8924A]" strokeWidth={1.5} />
                      <span className="truncate">
                        {screenshotDataUrl
                          ? language === 'ur'
                            ? 'اسکرین شاٹ منسلک ہو گیا'
                            : 'Screenshot attached'
                          : language === 'ur'
                          ? 'تصویر منتخب کریں'
                          : 'Choose image (PNG/JPG)'}
                      </span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                    {errors.screenshot && (
                      <p className="mt-1 text-xs text-[#B3261E]">
                        {errors.screenshot}
                      </p>
                    )}
                  </div>
                </div>

                {screenshotDataUrl && (
                  <div className="pt-2 space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-[#6B7280]">
                      <span>{t('screenshotPreview')}</span>
                      <button
                        type="button"
                        onClick={() => setScreenshotDataUrl('')}
                        className="inline-flex items-center gap-1 text-[#B3261E] hover:underline font-medium"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>{language === 'ur' ? 'ہٹائیں' : 'Remove'}</span>
                      </button>
                    </div>
                    <img
                      src={screenshotDataUrl}
                      alt={t('screenshotPreview')}
                      className="max-h-40 rounded-lg border border-[#E5E1D8] bg-white object-contain p-1"
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          {submitError && (
            <div className="p-3.5 rounded-lg border border-[#B3261E]/30 bg-[#B3261E]/5 text-sm text-[#B3261E]">
              {submitError}
            </div>
          )}

          <div className="space-y-3">
            <button
              type="submit"
              disabled={submitting}
              className="w-full min-h-[48px] rounded-lg bg-[#B8924A] text-[#0F1B2D] font-semibold text-sm hover:bg-[#c8a156] disabled:opacity-60 transition-colors"
            >
              {submitting ? t('placingOrder') : `${t('placeOrder')} · ${formatPKR(total)}`}
            </button>
            <a
              href={whatsappCheckoutUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#2E7D5B] text-white font-semibold text-sm hover:bg-[#25664a] transition-colors"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
              <span>{t('orderOnWhatsapp')}</span>
            </a>
          </div>
        </form>

        {/* Desktop Sidebar Summary */}
        <aside className="hidden lg:block lg:col-span-4 bg-white rounded-[12px] border border-[#E5E1D8] p-6 sticky top-24 space-y-4">
          <h2 className="font-serif text-xl font-semibold text-[#0F1B2D] pb-3 border-b border-[#E5E1D8]">
            {language === 'ur' ? 'آرڈر کا خلاصہ' : 'Order Summary'}
          </h2>
          {summaryContent}
        </aside>
      </div>
    </div>
  );
}
