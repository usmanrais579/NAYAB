import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Banknote,
  ChevronDown,
  ChevronRight,
  MessageCircle,
  Minus,
  Plus,
  RefreshCw,
  Ruler,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPKR } from '../../i18n/translations';
import { ProductCard } from '../../components/ProductCard';
import { ProductVisual } from '../../components/ProductVisual';
import { StyleAdvisorModal } from '../../components/StyleAdvisorModal';
import type { SizeOption } from '../../types';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { language, t, products, settings, cart, addToCart } = useStore();

  const product = useMemo(
    () => products.find((p) => p.slug === slug || p.id === slug),
    [products, slug]
  );

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState<SizeOption>('M');
  const [quantity, setQuantity] = useState(1);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [advisorOpen, setAdvisorOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<'desc' | 'fabric' | 'delivery'>('desc');

  const getStockForVariant = (
    p: typeof product,
    sz: SizeOption,
    colorName: string
  ): number => {
    if (!p) return 0;
    const match = p.variants.find(
      (v) =>
        v.size === sz &&
        v.color.trim().toLowerCase() === colorName.trim().toLowerCase()
    );
    return match ? Math.max(0, match.stock) : 0;
  };

  useEffect(() => {
    if (!product) return;
    setActiveImageIdx(0);
    const defaultColor = product.colors[0]?.name || '';
    setSelectedColor(defaultColor);
    const firstAvailableSize =
      product.sizes.find(
        (sz) => getStockForVariant(product, sz, defaultColor) > 0
      ) ||
      product.sizes[0] ||
      'M';
    setSelectedSize(firstAvailableSize);
    setQuantity(1);
  }, [product]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.id !== product.id)
      .sort((a, b) =>
        a.categoryId === product.categoryId ? -1 : b.categoryId === product.categoryId ? 1 : 0
      )
      .slice(0, 4);
  }, [products, product]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-serif text-2xl font-semibold text-[#0F1B2D]">
          {language === 'ur' ? 'پروڈکٹ دستیاب نہیں ہے' : 'Product Not Found'}
        </h1>
        <Link
          to="/shop"
          className="inline-flex items-center justify-center min-h-[48px] px-6 rounded-lg bg-[#0F1B2D] text-white text-sm font-medium"
        >
          {t('continueShopping')}
        </Link>
      </div>
    );
  }

  const title = language === 'ur' ? product.nameUr : product.name;
  const categoryName =
    language === 'ur' ? product.categoryNameUr : product.categoryName;
  const description = language === 'ur' ? product.descriptionUr : product.description;
  const fabricCare = language === 'ur' ? product.fabricCareUr : product.fabricCare;

  const activeColorObj =
    product.colors.find((c) => c.name === selectedColor) || product.colors[0];
  const activeColorName = activeColorObj?.name || 'Standard';

  const getSizeStock = (sz: SizeOption) =>
    getStockForVariant(product, sz, activeColorName);

  const colorTotalStock = product.sizes.reduce(
    (sum, sz) => sum + getSizeStock(sz),
    0
  );

  const selectedVariantStock = getSizeStock(selectedSize);
  const inCartQty = cart
    .filter(
      (i) =>
        i.productId === product.id &&
        i.size === selectedSize &&
        i.color.trim().toLowerCase() === activeColorName.trim().toLowerCase()
    )
    .reduce((sum, i) => sum + i.quantity, 0);
  const maxAddableQty = Math.max(0, Math.min(20, selectedVariantStock - inCartQty));

  const handleSelectColor = (colorName: string) => {
    setSelectedColor(colorName);
    const stockInCurrentSize = getStockForVariant(product, selectedSize, colorName);
    if (stockInCurrentSize <= 0) {
      const firstAvail = product.sizes.find(
        (sz) => getStockForVariant(product, sz, colorName) > 0
      );
      if (firstAvail) {
        setSelectedSize(firstAvail);
      }
    }
    setQuantity(1);
  };

  const handleSelectSize = (sz: SizeOption) => {
    setSelectedSize(sz);
    setQuantity(1);
  };

  const handleAddToCart = () => {
    if (maxAddableQty <= 0) return;
    const safeQty = Math.min(quantity, maxAddableQty);
    addToCart(
      product,
      selectedSize,
      activeColorName,
      activeColorObj?.hex || '#0F1B2D',
      safeQty
    );
    setQuantity(1);
  };

  const whatsappText = encodeURIComponent(
    `Assalam-o-Alaikum, I want to order from NAYAB COLLECTION:\n• ${product.name}\n• Size: ${selectedSize}\n• Color: ${activeColorObj?.name || 'Standard'}\n• Qty: ${quantity}\n• Price: ${formatPKR(product.sellingPrice * quantity)}`
  );

  const images = product.images.length > 0 ? product.images : [''];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12 pb-24 lg:pb-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-xs text-[#6B7280] mb-6 flex-wrap">
        <Link to="/" className="hover:text-[#0F1B2D]">
          {t('navHome')}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
        <Link to="/shop" className="hover:text-[#0F1B2D]">
          {t('navShop')}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
        <span className="text-[#0F1B2D] font-medium truncate max-w-[240px]">
          {title}
        </span>
      </nav>

      {/* Main Split Module */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Sticky Gallery */}
        <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-4">
          <div className="aspect-[4/3] rounded-[12px] overflow-hidden bg-white border border-[#E5E1D8]">
            <ProductVisual
              src={images[activeImageIdx]}
              visualKey={product.visualKey}
              alt={title}
              accentHex={activeColorObj?.hex}
            />
          </div>

          {images.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto">
              {images.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  type="button"
                  onClick={() => setActiveImageIdx(i)}
                  className={`w-20 h-16 rounded-lg overflow-hidden border-2 shrink-0 transition-colors ${
                    activeImageIdx === i ? 'border-[#B8924A]' : 'border-[#E5E1D8]'
                  }`}
                >
                  <ProductVisual
                    src={img}
                    visualKey={product.visualKey}
                    alt={`${title} view ${i + 1}`}
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-white rounded-[12px] border border-[#E5E1D8] p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 text-xs text-[#6B7280]">
                <span>{categoryName}</span>
                <span
                  className={`font-semibold tabular-nums ${
                    selectedVariantStock > 0
                      ? 'text-[#2E7D5B]'
                      : colorTotalStock > 0
                      ? 'text-[#C77D0A]'
                      : 'text-[#B3261E]'
                  }`}
                >
                  {selectedVariantStock > 0
                    ? selectedVariantStock <= 5
                      ? `${selectedVariantStock} ${t('leftInStock')}`
                      : `${t('inStock')} (${selectedVariantStock})`
                    : colorTotalStock === 0
                    ? t('outOfStockColor')
                    : t('badgeOutOfStock')}
                </span>
              </div>

              <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F1B2D] leading-snug">
                {title}
              </h1>

              <div className="flex items-baseline gap-3 pt-1 tabular-nums">
                <span className="text-2xl font-semibold text-[#0F1B2D]">
                  {formatPKR(product.sellingPrice)}
                </span>
                {product.oldPrice && product.oldPrice > product.sellingPrice && (
                  <span className="text-sm text-[#6B7280] line-through">
                    {formatPKR(product.oldPrice)}
                  </span>
                )}
              </div>
              <p className="text-sm text-[#6B7280] leading-relaxed pt-1">
                {description}
              </p>
            </div>

            {/* Color Selector */}
            <div className="space-y-2.5 pt-4 border-t border-[#E5E1D8]">
              <div className="text-sm font-medium text-[#1F2937]">
                {t('color')}:{' '}
                <span className="font-semibold text-[#0F1B2D]">
                  {language === 'ur' ? activeColorObj?.nameUr : activeColorObj?.name}
                </span>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.colors.map((c) => {
                  const active = c.name === activeColorObj?.name;
                  const cStock = product.sizes.reduce(
                    (sum, sz) => sum + getStockForVariant(product, sz, c.name),
                    0
                  );
                  return (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => handleSelectColor(c.name)}
                      className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg border text-xs font-medium transition-colors ${
                        active
                          ? 'border-[#0F1B2D] bg-[#F7F5F0] text-[#0F1B2D]'
                          : 'border-[#E5E1D8] text-[#6B7280] hover:border-[#0F1B2D]'
                      } ${cStock === 0 ? 'opacity-60' : ''}`}
                    >
                      <span
                        className="w-4 h-4 rounded-full border border-[#E5E1D8]"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span>{language === 'ur' ? c.nameUr : c.name}</span>
                      {cStock === 0 && (
                        <span className="text-[10px] text-[#B3261E]">
                          ({t('badgeOutOfStock')})
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selector + Size Guide */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#1F2937]">
                  {t('size')}: <span className="font-semibold text-[#0F1B2D]">{selectedSize}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B8924A] hover:underline"
                >
                  <Ruler className="w-3.5 h-3.5" strokeWidth={1.5} />
                  <span>{t('sizeGuide')}</span>
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((sz) => {
                  const szStock = getSizeStock(sz);
                  const available = szStock > 0;
                  const active = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      disabled={!available}
                      onClick={() => handleSelectSize(sz)}
                      title={
                        available
                          ? `${szStock} ${t('leftInStock')}`
                          : t('badgeOutOfStock')
                      }
                      className={`min-w-[52px] h-11 px-3.5 rounded-lg text-sm font-semibold border transition-colors ${
                        !available
                          ? 'border-[#E5E1D8] bg-[#F7F5F0] text-[#6B7280]/40 line-through cursor-not-allowed'
                          : active
                          ? 'border-[#0F1B2D] bg-[#0F1B2D] text-white'
                          : 'border-[#E5E1D8] bg-white text-[#1F2937] hover:border-[#0F1B2D]'
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
              <div className="text-xs text-[#6B7280] tabular-nums">
                {selectedVariantStock > 0 ? (
                  <span className={selectedVariantStock <= 5 ? 'text-[#C77D0A] font-medium' : ''}>
                    {selectedVariantStock} {t('leftInStock')} ({language === 'ur' ? activeColorObj?.nameUr : activeColorObj?.name} / {selectedSize})
                  </span>
                ) : (
                  <span className="text-[#B3261E] font-medium">
                    {t('outOfStockColor')}
                  </span>
                )}
              </div>
            </div>

            {/* Quantity & CTAs */}
            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap items-center gap-4">
                <span className="text-sm font-medium text-[#1F2937]">{t('quantity')}</span>
                <div className="inline-flex items-center border border-[#E5E1D8] rounded-lg bg-[#F7F5F0]">
                  <button
                    type="button"
                    disabled={quantity <= 1}
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-11 h-11 flex items-center justify-center text-[#0F1B2D] hover:bg-white rounded-s-lg disabled:opacity-40"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-semibold tabular-nums">
                    {maxAddableQty === 0 ? 0 : quantity}
                  </span>
                  <button
                    type="button"
                    disabled={quantity >= maxAddableQty}
                    onClick={() =>
                      setQuantity((q) => Math.min(Math.max(1, maxAddableQty), q + 1))
                    }
                    className="w-11 h-11 flex items-center justify-center text-[#0F1B2D] hover:bg-white rounded-e-lg disabled:opacity-40"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                {maxAddableQty > 0 && quantity >= maxAddableQty && (
                  <span className="text-xs text-[#C77D0A] font-medium">
                    {t('maxStockReached')}
                  </span>
                )}
                {inCartQty > 0 && (
                  <span className="text-xs text-[#6B7280] tabular-nums">
                    ({inCartQty} {language === 'ur' ? 'کارٹ میں موجود' : 'already in cart'})
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  disabled={maxAddableQty <= 0}
                  onClick={handleAddToCart}
                  className="min-h-[48px] w-full rounded-lg bg-[#B8924A] text-[#0F1B2D] font-semibold text-sm px-5 py-3 hover:bg-[#c8a156] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {selectedVariantStock <= 0 ? t('badgeOutOfStock') : t('addToCart')}
                </button>
                <a
                  href={`https://wa.me/${settings?.whatsapp || '923233097016'}?text=${whatsappText}`}
                  target="_blank"
                  rel="noreferrer"
                  className="min-h-[48px] w-full inline-flex items-center justify-center gap-2 rounded-lg border border-[#0F1B2D] bg-white text-[#0F1B2D] font-semibold text-sm px-5 py-3 hover:bg-[#F7F5F0] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#2E7D5B]" strokeWidth={1.5} />
                  <span>{t('orderViaWhatsapp')}</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => setAdvisorOpen(true)}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg border border-[#E5E1D8] bg-[#F7F5F0] text-[#0F1B2D] text-xs font-semibold hover:border-[#B8924A] transition-colors"
              >
                <Sparkles className="w-4 h-4 text-[#B8924A]" strokeWidth={1.5} />
                <span>{t('aiAdvisorBtn')}</span>
              </button>
            </div>

            {/* Trust Icons */}
            <div className="grid grid-cols-3 gap-2 pt-4 border-t border-[#E5E1D8] text-center text-xs text-[#6B7280]">
              <div className="flex flex-col items-center gap-1.5">
                <Banknote className="w-4 h-4 text-[#0F1B2D]" strokeWidth={1.5} />
                <span>{t('trustCod')}</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Smartphone className="w-4 h-4 text-[#0F1B2D]" strokeWidth={1.5} />
                <span>Easypaisa</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <RefreshCw className="w-4 h-4 text-[#0F1B2D]" strokeWidth={1.5} />
                <span>{t('trustExchange')}</span>
              </div>
            </div>
          </div>

          {/* Info Accordion */}
          <div className="bg-white rounded-[12px] border border-[#E5E1D8] divide-y divide-[#E5E1D8]">
            {[
              { id: 'desc' as const, title: t('descriptionTab'), body: description },
              { id: 'fabric' as const, title: t('fabricCareTab'), body: fabricCare },
              {
                id: 'delivery' as const,
                title: t('deliveryExchangeTab'),
                body:
                  language === 'ur'
                    ? 'ملک بھر میں 3 سے 7 کاروباری دنوں میں ڈیلیوری۔ سائز یا خرابی کی صورت میں 7 دن کے اندر آسان تبدیلی دستیاب ہے۔'
                    : 'Delivered across Pakistan within 3–7 working days via verified courier partners. 7-day easy exchange on unworn items for wrong size or manufacturing defect.',
              },
            ].map((section) => {
              const isOpen = openAccordion === section.id;
              return (
                <div key={section.id}>
                  <button
                    type="button"
                    onClick={() => setOpenAccordion(section.id)}
                    className="w-full flex items-center justify-between px-6 py-4 text-sm font-semibold text-[#0F1B2D]"
                  >
                    <span>{section.title}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#6B7280] leading-relaxed">
                      {section.body}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* You May Also Like */}
      {relatedProducts.length > 0 && (
        <section className="mt-14 pt-10 border-t border-[#E5E1D8]">
          <h2 className="font-serif text-2xl font-semibold text-[#0F1B2D] mb-6">
            {t('youMayAlsoLike')}
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Mobile Sticky Bottom Buy Bar (<=15% viewport height) */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-[#E5E1D8] px-4 py-2.5 flex items-center justify-between gap-4 shadow-lg no-print">
        <div>
          <div className="text-xs text-[#6B7280]">{selectedSize}</div>
          <div className="text-base font-bold text-[#0F1B2D] tabular-nums">
            {formatPKR(product.sellingPrice)}
          </div>
        </div>
        <button
          type="button"
          disabled={maxAddableQty <= 0}
          onClick={handleAddToCart}
          className="flex-1 max-w-[220px] min-h-[44px] rounded-lg bg-[#B8924A] text-[#0F1B2D] font-semibold text-sm disabled:opacity-50"
        >
          {selectedVariantStock <= 0 ? t('badgeOutOfStock') : t('addToCart')}
        </button>
      </div>

      {/* Size Guide Modal */}
      {sizeGuideOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1B2D]/60 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg bg-white rounded-[16px] border border-[#E5E1D8] p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5E1D8]">
              <h3 className="font-serif text-xl font-semibold text-[#0F1B2D]">
                {t('sizeGuide')} (Inches)
              </h3>
              <button
                type="button"
                onClick={() => setSizeGuideOpen(false)}
                className="p-1.5 rounded-lg text-[#6B7280] hover:text-[#0F1B2D]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-start border-collapse">
                <thead>
                  <tr className="border-b border-[#E5E1D8] text-xs uppercase text-[#6B7280]">
                    <th className="py-2.5 text-start">Size</th>
                    <th className="py-2.5 text-end">Chest</th>
                    <th className="py-2.5 text-end">Shoulder</th>
                    <th className="py-2.5 text-end">Kurta Length</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E1D8] tabular-nums">
                  {[
                    { s: 'S', c: '38–39"', sh: '17.0"', l: '39"' },
                    { s: 'M', c: '40–41"', sh: '17.8"', l: '40.5"' },
                    { s: 'L', c: '42–43"', sh: '18.5"', l: '42"' },
                    { s: 'XL', c: '44–45"', sh: '19.3"', l: '43.5"' },
                    { s: 'XXL', c: '46–48"', sh: '20.2"', l: '45"' },
                  ].map((row) => (
                    <tr key={row.s}>
                      <td className="py-2.5 font-semibold text-[#0F1B2D]">{row.s}</td>
                      <td className="py-2.5 text-end">{row.c}</td>
                      <td className="py-2.5 text-end">{row.sh}</td>
                      <td className="py-2.5 text-end">{row.l}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      <StyleAdvisorModal
        open={advisorOpen}
        onClose={() => setAdvisorOpen(false)}
        product={product}
      />
    </div>
  );
}
