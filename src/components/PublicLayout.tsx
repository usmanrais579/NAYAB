import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Menu,
  Search,
  ShoppingBag,
  X,
  Phone,
  Mail,
  MessageCircle,
  Instagram,
  Facebook,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { AdBanner } from './AdBanner';

export function PublicLayout({ children }: { children: React.ReactNode }) {
  const { language, setLanguage, t, cartCount, settings, toastMessage } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const html = document.documentElement;
    html.dir = language === 'ur' ? 'rtl' : 'ltr';
    html.lang = language === 'ur' ? 'ur' : 'en';
  }, [language]);

  const isSafeExternalUrl = (url?: string) =>
    Boolean(url && (url.startsWith('https://') || url.startsWith('http://')));

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchTerm.trim();
    setSearchOpen(false);
    if (q) {
      navigate(`/shop?q=${encodeURIComponent(q)}`);
    } else {
      navigate('/shop');
    }
  };

  const navLinks = [
    { to: '/shop', label: t('navShop') },
    { to: '/track-order', label: t('navTrack') },
    { to: '/about', label: t('navAbout') },
    { to: '/contact', label: t('navContact') },
    { to: '/faq', label: t('navFaq') },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#1F2937]">
      {/* Header — Clean 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[#E5E1D8] no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
          {/* Mobile menu + Zone 1: Brand Wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 -ms-2 rounded-lg text-[#0F1B2D] hover:bg-[#F7F5F0]"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            </button>

            <Link
              to="/"
              className="group inline-flex flex-col whitespace-nowrap shrink-0"
            >
              <span className="font-serif text-lg sm:text-xl font-semibold tracking-wide text-[#0F1B2D]">
                {language === 'ur' ? 'نایاب کلیکشن' : 'NAYAB COLLECTION'}
              </span>
              <span className="h-[2px] w-10 bg-[#B8924A] transition-all duration-200 group-hover:w-full" />
            </Link>
          </div>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#1F2937]">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  isActive(link.to)
                    ? 'border-[#B8924A] text-[#0F1B2D] font-semibold'
                    : 'border-transparent hover:border-[#B8924A]/60 hover:text-[#0F1B2D]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Zone 3: Search, Cart & Language Toggle */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              className="p-2 rounded-lg text-[#0F1B2D] hover:bg-[#F7F5F0] transition-colors"
              aria-label="Search products"
            >
              <Search className="w-5 h-5" strokeWidth={1.5} />
            </button>

            <Link
              to="/cart"
              className="relative p-2 rounded-lg text-[#0F1B2D] hover:bg-[#F7F5F0] transition-colors"
              aria-label="Shopping cart"
            >
              <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -end-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#B8924A] text-[#0F1B2D] text-[11px] font-bold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </Link>

            <div className="inline-flex items-center rounded-lg border border-[#E5E1D8] bg-[#F7F5F0] p-0.5 text-xs font-medium">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2 py-1 rounded-md whitespace-nowrap transition-colors ${
                  language === 'en'
                    ? 'bg-[#0F1B2D] text-white'
                    : 'text-[#6B7280] hover:text-[#0F1B2D]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage('ur')}
                className={`px-2 py-1 rounded-md whitespace-nowrap transition-colors ${
                  language === 'ur'
                    ? 'bg-[#0F1B2D] text-white'
                    : 'text-[#6B7280] hover:text-[#0F1B2D]'
                }`}
              >
                اردو
              </button>
            </div>
          </div>
        </div>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t border-[#E5E1D8] bg-white px-4 py-3">
            <form
              onSubmit={handleSearchSubmit}
              className="max-w-3xl mx-auto flex items-center gap-2"
            >
              <input
                type="text"
                autoFocus
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={t('searchPlaceholder')}
                className="flex-1 h-11 px-4 rounded-lg border border-[#E5E1D8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B8924A]"
              />
              <button
                type="submit"
                className="h-11 px-5 rounded-lg bg-[#0F1B2D] text-white text-sm font-medium whitespace-nowrap hover:bg-[#192b47]"
              >
                {language === 'ur' ? 'تلاش' : 'Search'}
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-2.5 rounded-lg text-[#6B7280] hover:text-[#0F1B2D]"
                aria-label="Close search"
              >
                <X className="w-5 h-5" strokeWidth={1.5} />
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div
            className="fixed inset-0 bg-[#0F1B2D]/60"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] bg-white h-full flex flex-col justify-between p-6 shadow-xl z-10">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#E5E1D8]">
                <span className="font-serif text-lg font-semibold text-[#0F1B2D]">
                  {t('brand')}
                </span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-lg text-[#0F1B2D]"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>
              <nav className="mt-5 flex flex-col gap-1">
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-3 rounded-lg text-sm font-medium hover:bg-[#F7F5F0]"
                >
                  {t('navHome')}
                </Link>
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3 py-3 rounded-lg text-sm font-medium hover:bg-[#F7F5F0]"
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  to="/privacy-policy"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-3 rounded-lg text-sm font-medium hover:bg-[#F7F5F0]"
                >
                  {t('privacyPolicy')}
                </Link>
                <Link
                  to="/return-policy"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-3 rounded-lg text-sm font-medium hover:bg-[#F7F5F0]"
                >
                  {t('returnPolicy')}
                </Link>
                <Link
                  to="/delivery-info"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-3 rounded-lg text-sm font-medium hover:bg-[#F7F5F0]"
                >
                  {t('deliveryInfo')}
                </Link>
              </nav>
            </div>

            <div className="pt-4 border-t border-[#E5E1D8] text-xs text-[#6B7280] space-y-2">
              <p>{t('deliveryNoteCodEasypaisa')}</p>
              <Link
                to="/admin/login"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-block text-[#0F1B2D] font-medium underline"
              >
                {t('adminPortal')}
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-20 sm:bottom-6 end-4 z-50 bg-[#0F1B2D] text-white text-sm font-medium px-4 py-3 rounded-xl shadow-lg border border-[#B8924A]/50 flex items-center gap-3">
          <span>{toastMessage}</span>
          <Link
            to="/cart"
            className="text-xs font-semibold text-[#B8924A] underline whitespace-nowrap"
          >
            {language === 'ur' ? 'کارٹ دیکھیں' : 'View Cart'}
          </Link>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Storefront Advertisements */}
      <aside
        aria-label="Advertisements"
        className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-10 no-print"
      >
        <div className="flex flex-col items-center gap-3">
          <span className="text-[10px] uppercase tracking-[0.18em] text-[#6B7280]">
            {language === 'ur' ? 'اشتہار' : 'Advertisement'}
          </span>
          <div className="flex flex-wrap items-start justify-center gap-6">
            <AdBanner
              adKey="07f453922f59eb37b89b687d36ec1ad6"
              width={160}
              height={300}
              title="Advertisement 160x300"
            />
            <AdBanner
              adKey="f425c803fb94e97fb5394c7006b14032"
              width={160}
              height={600}
              title="Advertisement 160x600"
            />
          </div>
        </div>
      </aside>

      {/* Footer */}
      <footer className="bg-[#0F1B2D] text-[#F7F5F0] mt-16 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="space-y-3">
              <div className="font-serif text-xl font-semibold tracking-wide text-white">
                {t('brand')}
              </div>
              <div className="h-[2px] w-12 bg-[#B8924A]" />
              <p className="text-sm text-[#F7F5F0]/75 leading-relaxed max-w-xs">
                {language === 'ur'
                  ? settings?.taglineUr || t('tagline')
                  : settings?.tagline || t('tagline')}
              </p>
              <div className="pt-2 flex flex-wrap gap-2 text-xs">
                <span className="px-2.5 py-1 rounded border border-white/20 text-white/90">
                  {t('trustCod')}
                </span>
                <span className="px-2.5 py-1 rounded border border-[#B8924A]/50 text-[#B8924A]">
                  Easypaisa
                </span>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-[#B8924A]">
                {t('footerShop')}
              </h4>
              <ul className="space-y-2 text-sm text-[#F7F5F0]/80">
                <li>
                  <Link to="/shop" className="hover:text-white transition-colors">
                    {t('allProducts')}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop?category=shalwar-kameez"
                    className="hover:text-white transition-colors"
                  >
                    {language === 'ur' ? 'شلوار قمیض / سوٹس' : 'Shalwar Kameez / Suits'}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop?category=kurta"
                    className="hover:text-white transition-colors"
                  >
                    {language === 'ur' ? 'کرتہ' : 'Kurta'}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop?category=waistcoat"
                    className="hover:text-white transition-colors"
                  >
                    {language === 'ur' ? 'واسکٹ' : 'Waistcoat'}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/shop?category=winter-wear"
                    className="hover:text-white transition-colors"
                  >
                    {language === 'ur' ? 'ونٹر ویئر' : 'Winter Wear'}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-[#B8924A]">
                {t('footerHelp')}
              </h4>
              <ul className="space-y-2 text-sm text-[#F7F5F0]/80">
                <li>
                  <Link to="/track-order" className="hover:text-white transition-colors">
                    {t('navTrack')}
                  </Link>
                </li>
                <li>
                  <Link to="/delivery-info" className="hover:text-white transition-colors">
                    {t('deliveryInfo')}
                  </Link>
                </li>
                <li>
                  <Link to="/return-policy" className="hover:text-white transition-colors">
                    {t('returnPolicy')}
                  </Link>
                </li>
                <li>
                  <Link to="/privacy-policy" className="hover:text-white transition-colors">
                    {t('privacyPolicy')}
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="hover:text-white transition-colors">
                    {t('navFaq')}
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-white transition-colors">
                    {t('navAbout')}
                  </Link>
                </li>
                <li>
                  <Link to="/admin/login" className="hover:text-white transition-colors">
                    {t('adminPortal')}
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-[#B8924A]">
                {t('footerContact')}
              </h4>
              <ul className="space-y-2.5 text-sm text-[#F7F5F0]/80">
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#B8924A] shrink-0" strokeWidth={1.5} />
                  <span className="tabular-nums">{settings?.phone || '0323 3097016'}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#B8924A] shrink-0" strokeWidth={1.5} />
                  <span>{settings?.email || 'collectionnayab46@gmail.com'}</span>
                </li>
                <li className="text-xs text-[#F7F5F0]/65">
                  {language === 'ur'
                    ? settings?.workingHoursUr
                    : settings?.workingHours || 'Mon – Sat, 10:00 AM – 8:00 PM'}
                </li>
                <li className="pt-1 flex flex-wrap items-center gap-2">
                  <a
                    href={`https://wa.me/${settings?.whatsapp || '923233097016'}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#2E7D5B] text-white text-xs font-medium hover:bg-[#25664a] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" strokeWidth={1.5} />
                    <span>WhatsApp Support</span>
                  </a>
                </li>
                {(isSafeExternalUrl(settings?.socialInstagram) ||
                  isSafeExternalUrl(settings?.socialFacebook)) && (
                  <li className="pt-1 flex items-center gap-2">
                    {isSafeExternalUrl(settings?.socialInstagram) && (
                      <a
                        href={settings?.socialInstagram}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Instagram"
                        className="w-9 h-9 rounded-lg border border-white/20 flex items-center justify-center text-white/80 hover:text-[#B8924A] hover:border-[#B8924A] transition-colors"
                      >
                        <Instagram className="w-4 h-4" strokeWidth={1.5} />
                      </a>
                    )}
                    {isSafeExternalUrl(settings?.socialFacebook) && (
                      <a
                        href={settings?.socialFacebook}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Facebook"
                        className="w-9 h-9 rounded-lg border border-white/20 flex items-center justify-center text-white/80 hover:text-[#B8924A] hover:border-[#B8924A] transition-colors"
                      >
                        <Facebook className="w-4 h-4" strokeWidth={1.5} />
                      </a>
                    )}
                  </li>
                )}
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F7F5F0]/60">
            <span>{t('copyright')}</span>
            <span>
              {language === 'ur'
                ? settings?.addressUr || 'لاہور، پاکستان'
                : settings?.address || 'Gulberg III, Lahore, Pakistan'}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
