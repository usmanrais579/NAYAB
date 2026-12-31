import { Link } from 'react-router-dom';
import { MessageCircle, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPKR } from '../../i18n/translations';
import { ProductVisual } from '../../components/ProductVisual';

export function CartPage() {
  const {
    language,
    t,
    cart,
    cartCount,
    cartSubtotal,
    updateCartQty,
    removeFromCart,
    settings,
  } = useStore();

  const deliveryBase = settings?.deliveryCharges ?? 200;
  const freeMin = settings?.freeDeliveryMinimum ?? 5000;
  const deliveryCharges =
    cartSubtotal === 0 || (freeMin > 0 && cartSubtotal >= freeMin)
      ? 0
      : deliveryBase;
  const total = cartSubtotal + deliveryCharges;

  const whatsappMessage = encodeURIComponent(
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
    ].join('\n')
  );
  const whatsappUrl = `https://wa.me/${settings?.whatsapp || '923233097016'}?text=${whatsappMessage}`;

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20">
        <div className="bg-white rounded-[16px] border border-[#E5E1D8] p-10 sm:p-14 text-center space-y-5">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#F7F5F0] border border-[#E5E1D8] flex items-center justify-center">
            <ShoppingBag className="w-8 h-8 text-[#0F1B2D]" strokeWidth={1.5} />
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F1B2D]">
            {t('emptyCartTitle')}
          </h1>
          <p className="text-sm text-[#6B7280] max-w-md mx-auto">
            {t('emptyCartDesc')}
          </p>
          <div className="pt-2">
            <Link
              to="/shop"
              className="min-h-[48px] inline-flex items-center justify-center px-8 py-3 rounded-lg bg-[#B8924A] text-[#0F1B2D] font-semibold text-sm hover:bg-[#c8a156] transition-colors"
            >
              {t('startShopping')}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <h1 className="font-serif text-3xl font-semibold text-[#0F1B2D] mb-8">
        {t('yourCart')} ({cartCount}{' '}
        {cartCount === 1 ? t('itemLabel') : t('itemsLabel')})
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Cart Items */}
        <div className="lg:col-span-8 space-y-4">
          {cart.map((item) => (
            <div
              key={`${item.productId}-${item.size}-${item.color}`}
              className="bg-white rounded-[12px] border border-[#E5E1D8] p-4 sm:p-5 flex gap-4 sm:gap-5 items-center"
            >
              <Link
                to={`/product/${item.slug}`}
                className="w-24 h-20 sm:w-28 sm:h-24 rounded-lg overflow-hidden bg-[#F4F1EA] border border-[#E5E1D8] shrink-0"
              >
                <ProductVisual
                  src={item.image}
                  visualKey={item.visualKey}
                  alt={language === 'ur' ? item.nameUr : item.name}
                />
              </Link>

              <div className="flex-1 min-w-0 space-y-1.5">
                <Link
                  to={`/product/${item.slug}`}
                  className="text-sm sm:text-base font-semibold text-[#0F1B2D] hover:text-[#B8924A] line-clamp-1"
                >
                  {language === 'ur' ? item.nameUr : item.name}
                </Link>
                <div className="text-xs text-[#6B7280] flex items-center gap-2">
                  <span>
                    {t('size')}: <strong className="text-[#1F2937]">{item.size}</strong>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {t('color')}: <strong className="text-[#1F2937]">{item.color}</strong>
                  </span>
                </div>

                <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center border border-[#E5E1D8] rounded-lg bg-[#F7F5F0]">
                    <button
                      type="button"
                      onClick={() =>
                        updateCartQty(
                          item.productId,
                          item.size,
                          item.color,
                          item.quantity - 1
                        )
                      }
                      className="w-9 h-9 flex items-center justify-center text-[#0F1B2D]"
                      aria-label="Decrease"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-8 text-center text-xs font-semibold tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateCartQty(
                          item.productId,
                          item.size,
                          item.color,
                          item.quantity + 1
                        )
                      }
                      className="w-9 h-9 flex items-center justify-center text-[#0F1B2D]"
                      aria-label="Increase"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-sm sm:text-base font-semibold text-[#0F1B2D] tabular-nums">
                      {formatPKR(item.sellingPrice * item.quantity)}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        removeFromCart(item.productId, item.size, item.color)
                      }
                      className="p-2 text-[#6B7280] hover:text-[#B3261E] transition-colors"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Card */}
        <aside className="lg:col-span-4 bg-white rounded-[12px] border border-[#E5E1D8] p-6 space-y-5 sticky top-24">
          <h2 className="font-serif text-xl font-semibold text-[#0F1B2D]">
            {language === 'ur' ? 'آرڈر کا خلاصہ' : 'Order Summary'}
          </h2>

          <div className="space-y-3 text-sm pt-2 border-t border-[#E5E1D8] tabular-nums">
            <div className="flex items-center justify-between text-[#6B7280]">
              <span>{t('subtotal')}</span>
              <span className="font-medium text-[#1F2937]">
                {formatPKR(cartSubtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between text-[#6B7280]">
              <span>{t('deliveryCharges')}</span>
              <span className="font-medium text-[#1F2937]">
                {deliveryCharges === 0 ? t('freeDelivery') : formatPKR(deliveryCharges)}
              </span>
            </div>
            {freeMin > 0 && cartSubtotal < freeMin && (
              <div className="text-xs text-[#2E7D5B] bg-[#2E7D5B]/8 px-3 py-2 rounded-lg">
                {language === 'ur'
                  ? `${formatPKR(freeMin - cartSubtotal)} مزید کی خریداری پر مفت ڈیلیوری حاصل کریں۔`
                  : `Add ${formatPKR(freeMin - cartSubtotal)} more for free nationwide delivery.`}
              </div>
            )}
            <div className="flex items-center justify-between pt-3 border-t border-[#E5E1D8] text-base font-bold text-[#0F1B2D]">
              <span>{t('total')}</span>
              <span>{formatPKR(total)}</span>
            </div>
          </div>

          <div className="space-y-3 pt-1">
            <Link
              to="/checkout"
              className="w-full min-h-[48px] inline-flex items-center justify-center rounded-lg bg-[#B8924A] text-[#0F1B2D] font-semibold text-sm hover:bg-[#c8a156] transition-colors"
            >
              {t('proceedToCheckout')}
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#2E7D5B] text-white font-semibold text-sm hover:bg-[#25664a] transition-colors"
            >
              <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
              <span>{t('orderOnWhatsapp')}</span>
            </a>
            <Link
              to="/shop"
              className="w-full min-h-[44px] inline-flex items-center justify-center rounded-lg border border-[#E5E1D8] text-[#0F1B2D] text-sm font-medium hover:bg-[#F7F5F0] transition-colors"
            >
              {t('continueShopping')}
            </Link>
          </div>

          <p className="text-xs text-[#6B7280] text-center">
            {t('deliveryNoteCodEasypaisa')}
          </p>
        </aside>
      </div>
    </div>
  );
}
