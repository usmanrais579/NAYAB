import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Banknote,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Truck,
  ArrowRight,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { ProductCard } from '../../components/ProductCard';
import { ProductVisual } from '../../components/ProductVisual';

export function HomePage() {
  const { language, t, categories, banners, products, loading } = useStore();

  const heroBanner = banners[0];
  const promoBanner = banners[1];

  const newArrivals = useMemo(
    () => products.filter((p) => p.newArrival).slice(0, 4),
    [products]
  );

  const bestSellers = useMemo(
    () => products.filter((p) => p.bestSeller).slice(0, 4),
    [products]
  );

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative bg-[#0F1B2D] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch min-h-[460px] lg:min-h-[540px]">
          <div className="lg:col-span-6 flex flex-col justify-center px-6 sm:px-10 lg:px-14 py-12 lg:py-16 z-10">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B8924A] mb-3">
              {t('brand')}
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] font-semibold leading-[1.12] text-white max-w-xl">
              {heroBanner
                ? language === 'ur'
                  ? heroBanner.headingUr
                  : heroBanner.heading
                : t('heroHeadline')}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-[#F7F5F0]/80 max-w-lg leading-relaxed">
              {heroBanner
                ? language === 'ur'
                  ? heroBanner.subtextUr
                  : heroBanner.subtext
                : t('heroSubtext')}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to={heroBanner?.buttonLink || '/shop'}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-lg bg-[#B8924A] text-[#0F1B2D] font-semibold text-sm hover:bg-[#c8a156] transition-colors whitespace-nowrap"
              >
                <span>
                  {heroBanner
                    ? language === 'ur'
                      ? heroBanner.buttonTextUr
                      : heroBanner.buttonText
                    : t('shopNow')}
                </span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" strokeWidth={1.5} />
              </Link>
              <Link
                to="/track-order"
                className="min-h-[48px] inline-flex items-center justify-center px-6 py-3 rounded-lg border border-white/25 text-white font-medium text-sm hover:bg-white/10 transition-colors whitespace-nowrap"
              >
                {t('navTrack')}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[300px] lg:min-h-full bg-[#19283f]">
            <div className="md:hidden h-full">
              <ProductVisual
                src={
                  heroBanner?.mobileImage ||
                  heroBanner?.desktopImage ||
                  '/src/assets/images/hero_menswear_kurta_1796525872258.jpg'
                }
                visualKey="kurta"
                alt={t('heroHeadline')}
                className="h-full object-cover object-top"
              />
            </div>
            <div className="hidden md:block h-full">
              <ProductVisual
                src={
                  heroBanner?.desktopImage ||
                  '/src/assets/images/hero_menswear_kurta_1796525872258.jpg'
                }
                visualKey="kurta"
                alt={t('heroHeadline')}
                className="lg:h-full object-cover object-top"
              />
            </div>
            <div className="hidden lg:block absolute inset-y-0 start-0 w-24 bg-gradient-to-r from-[#0F1B2D] to-transparent rtl:bg-gradient-to-l" />
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="bg-white border-b border-[#E5E1D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Banknote, title: t('trustCod'), desc: t('trustCodDesc') },
              { icon: Smartphone, title: t('trustEasypaisa'), desc: t('trustEasypaisaDesc') },
              { icon: Truck, title: t('trustDelivery'), desc: t('trustDeliveryDesc') },
              { icon: RefreshCw, title: t('trustExchange'), desc: t('trustExchangeDesc') },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#F7F5F0] border border-[#E5E1D8] flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5 text-[#0F1B2D]" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="text-sm font-semibold text-[#0F1B2D]">{item.title}</div>
                  <div className="text-xs text-[#6B7280] mt-0.5">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shop by Category (9 Men's Categories) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F1B2D]">
              {t('shopByCategory')}
            </h2>
          </div>
          <Link
            to="/shop"
            className="text-sm font-medium text-[#0F1B2D] hover:text-[#B8924A] inline-flex items-center gap-1 whitespace-nowrap"
          >
            <span>{t('viewAll')}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" strokeWidth={1.5} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/shop?category=${cat.slug}`}
              className="group bg-white rounded-[12px] border border-[#E5E1D8] overflow-hidden hover:-translate-y-0.5 transition-all hover:shadow-[0_4px_14px_rgba(15,27,45,0.08)]"
            >
              <div className="aspect-[4/3] bg-[#F4F1EA] overflow-hidden">
                <ProductVisual
                  src={cat.image}
                  visualKey={cat.visualKey}
                  alt={language === 'ur' ? cat.nameUr : cat.name}
                  className="transition-transform duration-300 group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-3 text-center">
                <div className="text-sm font-semibold text-[#0F1B2D] truncate">
                  {language === 'ur' ? cat.nameUr : cat.name}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="flex items-end justify-between gap-4 mb-6">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F1B2D]">
            {t('newArrivals')}
          </h2>
          <Link
            to="/shop?sort=newest"
            className="text-sm font-medium text-[#0F1B2D] hover:text-[#B8924A] inline-flex items-center gap-1 whitespace-nowrap"
          >
            <span>{t('viewAll')}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" strokeWidth={1.5} />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-72 rounded-[12px] bg-white border border-[#E5E1D8] animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="flex gap-4 overflow-x-auto pb-2 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible">
            {newArrivals.map((p) => (
              <div key={p.id} className="min-w-[230px] sm:min-w-[260px] lg:min-w-0">
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Winter Promo Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="relative rounded-[16px] overflow-hidden bg-[#0F1B2D] border border-[#E5E1D8] grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 flex flex-col justify-center text-white">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B8924A] mb-2">
              {language === 'ur' ? 'موسمی کلیکشن' : 'Seasonal Edit'}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
              {promoBanner
                ? language === 'ur'
                  ? promoBanner.headingUr
                  : promoBanner.heading
                : t('winterBannerTitle')}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#F7F5F0]/80 leading-relaxed">
              {promoBanner
                ? language === 'ur'
                  ? promoBanner.subtextUr
                  : promoBanner.subtext
                : t('winterBannerSub')}
            </p>
            <div className="mt-6">
              <Link
                to={promoBanner?.buttonLink || '/shop?category=winter-wear'}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#B8924A] text-[#0F1B2D] font-semibold text-sm hover:bg-[#c8a156] transition-colors whitespace-nowrap"
              >
                <span>
                  {promoBanner
                    ? language === 'ur'
                      ? promoBanner.buttonTextUr
                      : promoBanner.buttonText
                    : t('exploreWinter')}
                </span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7 min-h-[260px] lg:min-h-[340px]">
            <div className="md:hidden h-full">
              <ProductVisual
                src={
                  promoBanner?.mobileImage ||
                  promoBanner?.desktopImage ||
                  '/src/assets/images/promo_winter_menswear_1796525873940.jpg'
                }
                visualKey="winter"
                alt={t('winterBannerTitle')}
                className="h-full object-cover"
              />
            </div>
            <div className="hidden md:block h-full">
              <ProductVisual
                src={
                  promoBanner?.desktopImage ||
                  '/src/assets/images/promo_winter_menswear_1796525873940.jpg'
                }
                visualKey="winter"
                alt={t('winterBannerTitle')}
                className="lg:h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        <div className="flex items-end justify-between gap-4 mb-6">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F1B2D]">
            {t('bestSellers')}
          </h2>
          <Link
            to="/shop"
            className="text-sm font-medium text-[#0F1B2D] hover:text-[#B8924A] inline-flex items-center gap-1 whitespace-nowrap"
          >
            <span>{t('viewAll')}</span>
            <ArrowRight className="w-4 h-4 rtl:rotate-180" strokeWidth={1.5} />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {bestSellers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="bg-white rounded-[16px] border border-[#E5E1D8] p-8 sm:p-10 lg:p-12">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F1B2D] text-center mb-10">
            {t('whyChooseUs')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: ShieldCheck,
                title: t('whyQualityTitle'),
                desc: t('whyQualityDesc'),
              },
              {
                icon: Truck,
                title: t('whyDeliveryTitle'),
                desc: t('whyDeliveryDesc'),
              },
              {
                icon: RefreshCw,
                title: t('whyExchangeTitle'),
                desc: t('whyExchangeDesc'),
              },
            ].map((val) => (
              <div key={val.title} className="text-center space-y-3">
                <div className="w-12 h-12 mx-auto rounded-xl bg-[#F7F5F0] border border-[#E5E1D8] flex items-center justify-center">
                  <val.icon className="w-6 h-6 text-[#0F1B2D]" strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-semibold text-[#0F1B2D]">{val.title}</h3>
                <p className="text-sm text-[#6B7280] leading-relaxed max-w-xs mx-auto">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
