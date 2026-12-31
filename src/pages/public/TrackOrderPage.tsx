import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, Copy, Package, RotateCcw, Search, Truck, XCircle } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPKR } from '../../i18n/translations';
import type { OrderStatus, PublicOrderReceipt } from '../../types';

const STATUS_STEPS: { status: OrderStatus; labelKey: string }[] = [
  { status: 'Pending', labelKey: 'statusPending' },
  { status: 'Confirmed', labelKey: 'statusConfirmed' },
  { status: 'Ordered on Markaz', labelKey: 'statusOrderedOnMarkaz' },
  { status: 'Shipped', labelKey: 'statusShipped' },
  { status: 'Delivered', labelKey: 'statusDelivered' },
];

function getStatusLabelKey(status: OrderStatus): string {
  switch (status) {
    case 'Pending':
      return 'statusPending';
    case 'Confirmed':
      return 'statusConfirmed';
    case 'Ordered on Markaz':
      return 'statusOrderedOnMarkaz';
    case 'Shipped':
      return 'statusShipped';
    case 'Delivered':
      return 'statusDelivered';
    case 'Cancelled':
      return 'statusCancelled';
    case 'Returned':
      return 'statusReturned';
  }
}

export function TrackOrderPage() {
  const { language, t } = useStore();
  const [searchParams] = useSearchParams();

  const [orderNumber, setOrderNumber] = useState(searchParams.get('order') || '');
  const [phone, setPhone] = useState(searchParams.get('phone') || '');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PublicOrderReceipt | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [copiedTracking, setCopiedTracking] = useState(false);

  const performLookup = async (ord: string, ph: string) => {
    if (!ord.trim() || !ph.trim()) return;
    setLoading(true);
    setNotFound(false);
    setResult(null);
    try {
      const res = await fetch('/api/public/orders/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderNumber: ord.trim(), phone: ph.trim() }),
      });
      if (!res.ok) {
        setNotFound(true);
        return;
      }
      const data = await res.json();
      setResult(data.order);
    } catch {
      setNotFound(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const o = searchParams.get('order');
    const p = searchParams.get('phone');
    if (o && p) {
      performLookup(o, p);
    }
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    performLookup(orderNumber, phone);
  };

  const activeIdx = result
    ? STATUS_STEPS.findIndex((s) => s.status === result.status)
    : -1;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 lg:py-14 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F1B2D]">
          {t('trackOrderHeading')}
        </h1>
        <p className="text-sm text-[#6B7280] max-w-lg mx-auto">
          {t('trackOrderSub')}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-[12px] border border-[#E5E1D8] p-6 sm:p-8 space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-[#1F2937] mb-1.5">
              {t('orderNumberLabel')}
            </label>
            <input
              type="text"
              required
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              placeholder="NC-10024"
              className="w-full h-12 px-4 rounded-lg border border-[#E5E1D8] text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#B8924A]"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-[#1F2937] mb-1.5">
              {t('phoneNumber')}
            </label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="0300-1234567"
              className="w-full h-12 px-4 rounded-lg border border-[#E5E1D8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B8924A]"
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={() => {
              setOrderNumber('NC-10024');
              setPhone('0300-1234567');
              performLookup('NC-10024', '0300-1234567');
            }}
            className="text-xs text-[#B8924A] font-medium hover:underline text-start"
          >
            {language === 'ur'
              ? 'نمونہ آزمائیں: NC-10024 / 0300-1234567'
              : 'Try sample order: NC-10024 / 0300-1234567'}
          </button>

          <button
            type="submit"
            disabled={loading}
            className="min-h-[48px] inline-flex items-center justify-center gap-2 px-8 rounded-lg bg-[#B8924A] text-[#0F1B2D] font-semibold text-sm hover:bg-[#c8a156] disabled:opacity-60"
          >
            <Search className="w-4 h-4" strokeWidth={1.5} />
            <span>{t('trackOrderBtn')}</span>
          </button>
        </div>
      </form>

      {notFound && (
        <div className="bg-white rounded-[12px] border border-[#B3261E]/30 p-6 text-center space-y-2">
          <Package className="w-8 h-8 text-[#B3261E] mx-auto" strokeWidth={1.5} />
          <p className="text-sm font-medium text-[#B3261E]">{t('orderNotFound')}</p>
        </div>
      )}

      {result && (
        <div className="bg-white rounded-[12px] border border-[#E5E1D8] p-6 sm:p-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E5E1D8]">
            <div>
              <div className="text-xs text-[#6B7280]">{t('orderNumberLabel')}</div>
              <div className="font-mono text-xl font-bold text-[#0F1B2D]">
                {result.orderNumber}
              </div>
            </div>
            <div className="text-end">
              <div className="text-xs text-[#6B7280]">
                {new Date(result.createdAt).toLocaleDateString('en-PK', {
                  dateStyle: 'medium',
                })}
              </div>
              <div
                className={`text-sm font-semibold ${
                  result.status === 'Cancelled'
                    ? 'text-[#B3261E]'
                    : result.status === 'Returned'
                    ? 'text-[#C77D0A]'
                    : 'text-[#2E7D5B]'
                }`}
              >
                {t(getStatusLabelKey(result.status))}
              </div>
            </div>
          </div>

          {result.status === 'Cancelled' ? (
            <div className="p-4 rounded-xl bg-[#B3261E]/8 border border-[#B3261E]/30 flex items-center gap-3 text-sm text-[#B3261E]">
              <XCircle className="w-5 h-5 shrink-0" strokeWidth={1.5} />
              <span>
                {language === 'ur'
                  ? 'یہ آرڈر منسوخ کر دیا گیا ہے۔ مزید معلومات کے لیے ہم سے واٹس ایپ پر رابطہ کریں۔'
                  : 'This order has been cancelled. Contact us on WhatsApp if you need any assistance.'}
              </span>
            </div>
          ) : result.status === 'Returned' ? (
            <div className="p-4 rounded-xl bg-[#C77D0A]/10 border border-[#C77D0A]/30 flex items-center gap-3 text-sm text-[#C77D0A]">
              <RotateCcw className="w-5 h-5 shrink-0" strokeWidth={1.5} />
              <span>
                {language === 'ur'
                  ? 'یہ آرڈر واپس موصول ہو چکا ہے۔ تبدیلی یا رقم کی واپسی کی تفصیلات کے لیے رابطہ کریں۔'
                  : 'This order has been marked as returned. Reach out on WhatsApp for exchange or refund updates.'}
              </span>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
              {STATUS_STEPS.map((step, i) => {
                const done = i <= activeIdx;
                return (
                  <div
                    key={step.status}
                    className={`p-3 rounded-xl border text-center flex sm:flex-col items-center gap-2.5 ${
                      done
                        ? 'border-[#2E7D5B] bg-[#2E7D5B]/8 text-[#0F1B2D]'
                        : 'border-[#E5E1D8] bg-[#F7F5F0] text-[#6B7280]'
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                        done ? 'bg-[#2E7D5B] text-white' : 'bg-[#E5E1D8] text-[#6B7280]'
                      }`}
                    >
                      {done ? <Check className="w-4 h-4" /> : i + 1}
                    </div>
                    <span className="text-xs font-semibold">{t(step.labelKey)}</span>
                  </div>
                );
              })}
            </div>
          )}

          {(result.courierTrackingNumber || result.courierNote) && (
            <div className="p-4 rounded-xl bg-[#F7F5F0] border border-[#E5E1D8] space-y-2.5 text-sm text-[#0F1B2D]">
              {result.courierTrackingNumber && (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Truck className="w-5 h-5 text-[#B8924A] shrink-0" strokeWidth={1.5} />
                    <span className="text-xs text-[#6B7280]">
                      {t('courierTrackingLabel')}:
                    </span>
                    <span className="font-mono font-bold text-[#0F1B2D]">
                      {result.courierTrackingNumber}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(result.courierTrackingNumber || '');
                      setCopiedTracking(true);
                      setTimeout(() => setCopiedTracking(false), 2000);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-[#E5E1D8] bg-white text-xs font-medium hover:border-[#B8924A]"
                  >
                    {copiedTracking ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#2E7D5B]" />
                        <span>{language === 'ur' ? 'کاپی ہو گیا' : 'Copied'}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>{language === 'ur' ? 'کاپی کریں' : 'Copy'}</span>
                      </>
                    )}
                  </button>
                </div>
              )}
              {result.courierNote && (
                <div className="flex items-center gap-3 text-xs sm:text-sm text-[#1F2937]">
                  {!result.courierTrackingNumber && (
                    <Truck className="w-5 h-5 text-[#B8924A] shrink-0" strokeWidth={1.5} />
                  )}
                  <span>{result.courierNote}</span>
                </div>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="space-y-2 text-sm">
              <h3 className="font-semibold text-[#0F1B2D]">
                {language === 'ur' ? 'ڈیلیوری پتہ' : 'Delivery Details'}
              </h3>
              <p className="text-[#1F2937]">{result.customerName}</p>
              <p className="text-[#6B7280]">
                {result.address}, {result.city}
              </p>
              <p className="font-mono text-xs text-[#6B7280]">{result.phone}</p>
            </div>

            <div className="space-y-2 text-sm">
              <h3 className="font-semibold text-[#0F1B2D]">
                {language === 'ur' ? 'آرڈر کی اشیاء' : 'Items'}
              </h3>
              <div className="space-y-1.5">
                {result.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between gap-2">
                    <span className="text-[#1F2937]">
                      {language === 'ur' ? item.nameUr : item.name} ({item.size}) ×
                      {item.quantity}
                    </span>
                    <span className="font-medium tabular-nums">
                      {formatPKR(item.sellingPrice * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="pt-2 border-t border-[#E5E1D8] flex justify-between font-bold text-[#0F1B2D] tabular-nums">
                <span>{t('total')}</span>
                <span>{formatPKR(result.total)}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
