import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronDown,
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { ProductVisual } from '../../components/ProductVisual';

// ==========================================
// SCREEN 8 — ABOUT US
// ==========================================
export function AboutPage() {
  const { language, t } = useStore();

  return (
    <div className="space-y-12 pb-8">
      <section className="bg-[#0F1B2D] text-white py-14 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#B8924A]">
            {t('brand')}
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-white">
            {t('aboutHeading')}
          </h1>
          <p className="text-base sm:text-lg text-[#F7F5F0]/80 max-w-2xl mx-auto leading-relaxed">
            {language === 'ur'
              ? 'پاکستانی مردوں کے لیے معیاری شلوار قمیض، کرتے، واسکٹ اور روزمرہ ملبوسات — شفاف قیمتوں اور بااعتماد ڈیلیوری کے ساتھ۔'
              : 'Crafted for the modern Pakistani gentleman — uniting timeless eastern tailoring and sharp everyday essentials with honest nationwide delivery.'}
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 aspect-[4/3] rounded-[16px] overflow-hidden border border-[#E5E1D8] bg-white">
          <ProductVisual
            src="/src/assets/images/hero_menswear_kurta_1796525872258.jpg"
            visualKey="kurta"
            alt="Nayab Collection Craftsmanship"
          />
        </div>
        <div className="lg:col-span-6 space-y-4">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F1B2D]">
            {language === 'ur' ? 'ہماری کہانی' : 'Our Story'}
          </h2>
          <p className="text-sm sm:text-base text-[#1F2937] leading-relaxed">
            {language === 'ur'
              ? 'نایاب کلیکشن کا آغاز اس سادہ سوچ کے ساتھ ہوا کہ ہر پاکستانی مرد کو بغیر زیادہ قیمت ادا کیے معیاری اور نفیس ملبوسات گھر بیٹھے مل سکیں۔ ہم فیصل آباد، لاہور اور سیالکوٹ کے بہترین کاریگروں سے منتخب مصنوعات آپ تک پہنچاتے ہیں۔'
              : 'NAYAB COLLECTION started with a straightforward conviction: refined menswear in Pakistan should never require guesswork on quality or inflated boutique markups. We curate directly from trusted mills and ateliers in Faisalabad, Lahore, and Sialkot, inspecting fabric weight and stitching before every parcel leaves.'}
          </p>
          <p className="text-sm sm:text-base text-[#6B7280] leading-relaxed">
            {language === 'ur'
              ? 'کیش آن ڈیلیوری اور ایزی پیسہ کے ذریعے پورے پاکستان میں تیز ترسیل اور 7 دن کی آسان تبدیلی ہمارا وعدہ ہے۔'
              : 'Whether you are dressing for Jummah, a family Nikah, or Monday mornings at the office, every piece ships nationwide with Cash on Delivery and a 7-day size exchange guarantee.'}
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#0F1B2D] text-center mb-8">
          {language === 'ur' ? 'ہمارا وعدہ' : 'Our Promise'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: ShieldCheck,
              title: language === 'ur' ? 'معیار پہلے' : 'Quality First',
              desc:
                language === 'ur'
                  ? 'خالص کاٹن، پائیدار سلائی اور معیاری فنشنگ۔'
                  : 'Breathable Egyptian cottons, structured suiting, and inspected seams.',
            },
            {
              icon: Truck,
              title: language === 'ur' ? 'قابل اعتماد ڈیلیوری' : 'Reliable Delivery',
              desc:
                language === 'ur'
                  ? 'ملک بھر میں 3 تا 7 کاروباری دنوں میں محفوظ ترسیل۔'
                  : '3–7 working day courier delivery across every major city and town.',
            },
            {
              icon: RefreshCw,
              title: language === 'ur' ? 'دیانتدار قیمتیں' : 'Honest Prices',
              desc:
                language === 'ur'
                  ? 'کوئی پوشیدہ چارجز نہیں، شفاف قیمت اور آسان تبدیلی۔'
                  : 'Transparent PKR pricing with zero hidden fees and 7-day exchanges.',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-[12px] border border-[#E5E1D8] p-6 space-y-3"
            >
              <item.icon className="w-6 h-6 text-[#B8924A]" strokeWidth={1.5} />
              <h3 className="text-lg font-semibold text-[#0F1B2D]">{item.title}</h3>
              <p className="text-sm text-[#6B7280] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Numbers Strip */}
      <section className="bg-white border-y border-[#E5E1D8] py-10">
        <div className="max-w-5xl mx-auto px-4 grid grid-cols-3 gap-6 text-center tabular-nums">
          <div>
            <div className="font-serif text-2xl sm:text-4xl font-semibold text-[#0F1B2D]">
              5,000+
            </div>
            <div className="text-xs sm:text-sm text-[#6B7280] mt-1">
              {language === 'ur' ? 'مطمئن صارفین' : 'Happy Customers'}
            </div>
          </div>
          <div>
            <div className="font-serif text-2xl sm:text-4xl font-semibold text-[#0F1B2D]">
              9
            </div>
            <div className="text-xs sm:text-sm text-[#6B7280] mt-1">
              {language === 'ur' ? 'مردانہ کیٹیگریز' : 'Menswear Categories'}
            </div>
          </div>
          <div>
            <div className="font-serif text-2xl sm:text-4xl font-semibold text-[#0F1B2D]">
              100+
            </div>
            <div className="text-xs sm:text-sm text-[#6B7280] mt-1">
              {language === 'ur' ? 'پاکستانی شہر' : 'Cities Delivered'}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 text-center">
        <div className="bg-[#0F1B2D] text-white rounded-[16px] p-8 sm:p-12 space-y-4">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-white">
            {language === 'ur' ? 'کلیکشن دریافت کریں' : 'Explore the Collection'}
          </h2>
          <p className="text-sm text-[#F7F5F0]/80 max-w-md mx-auto">
            {t('heroSubtext')}
          </p>
          <div className="pt-2">
            <Link
              to="/shop"
              className="min-h-[48px] inline-flex items-center justify-center px-8 rounded-lg bg-[#B8924A] text-[#0F1B2D] font-semibold text-sm hover:bg-[#c8a156]"
            >
              {t('shopNow')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

// ==========================================
// SCREEN 9 — CONTACT
// ==========================================
export function ContactPage() {
  const { language, t, settings } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await fetch('/api/public/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, email, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not send message.');
        return;
      }
      setSent(true);
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
    } catch {
      setError('Network error. Please try WhatsApp support.');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 lg:py-14 space-y-10">
      <div className="text-center space-y-2">
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F1B2D]">
          {t('contactHeading')}
        </h1>
        <p className="text-sm text-[#6B7280]">
          {language === 'ur'
            ? 'آرڈر، سائز یا واپسی سے متعلق کسی بھی سوال کے لیے رابطہ کریں۔'
            : 'Questions about sizing, bulk orders, or courier status? Our team responds within a few hours.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 bg-white rounded-[12px] border border-[#E5E1D8] p-6 sm:p-8">
          {sent ? (
            <div className="py-12 text-center space-y-3">
              <div className="text-lg font-semibold text-[#2E7D5B]">
                {language === 'ur'
                  ? 'آپ کا پیغام موصول ہو گیا ہے!'
                  : 'Thank you! Your message has been sent.'}
              </div>
              <p className="text-sm text-[#6B7280]">
                {language === 'ur'
                  ? 'ہماری ٹیم جلد آپ سے رابطہ کرے گی۔'
                  : 'Our support team will reach out shortly.'}
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="min-h-[44px] px-5 rounded-lg border border-[#0F1B2D] text-sm font-medium text-[#0F1B2D]"
              >
                {language === 'ur' ? 'نیا پیغام بھیجیں' : 'Send Another Message'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#1F2937] mb-1">
                    {t('fullName')} *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full h-12 px-4 rounded-lg border border-[#E5E1D8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B8924A]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1F2937] mb-1">
                    {t('phoneNumber')} *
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
              <div>
                <label className="block text-sm font-medium text-[#1F2937] mb-1">
                  {t('emailOptional')}
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-12 px-4 rounded-lg border border-[#E5E1D8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B8924A]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1F2937] mb-1">
                  {language === 'ur' ? 'پیغام' : 'Message'} *
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full p-3.5 rounded-lg border border-[#E5E1D8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B8924A]"
                />
              </div>
              {error && <p className="text-xs text-[#B3261E]">{error}</p>}
              <button
                type="submit"
                className="min-h-[48px] px-8 rounded-lg bg-[#0F1B2D] text-white font-semibold text-sm hover:bg-[#192b47]"
              >
                {t('sendMessage')}
              </button>
            </form>
          )}
        </div>

        <div className="lg:col-span-5 space-y-4">
          {[
            {
              icon: Phone,
              title: language === 'ur' ? 'فون / واٹس ایپ' : 'Phone & WhatsApp',
              value: settings?.phone || '0323 3097016',
            },
            {
              icon: Mail,
              title: language === 'ur' ? 'ای میل' : 'Email',
              value: settings?.email || 'collectionnayab46@gmail.com',
            },
            {
              icon: Clock,
              title: language === 'ur' ? 'اوقاتِ کار' : 'Working Hours',
              value:
                language === 'ur'
                  ? settings?.workingHoursUr || 'پیر تا ہفتہ، 10 صبح – 8 شام'
                  : settings?.workingHours || 'Mon – Sat, 10:00 AM – 8:00 PM',
            },
            {
              icon: MapPin,
              title: language === 'ur' ? 'پتہ' : 'Location',
              value:
                language === 'ur'
                  ? settings?.addressUr || 'لاہور، پاکستان'
                  : settings?.address || 'Gulberg III, Lahore, Pakistan',
            },
          ].map((card) => (
            <div
              key={card.title}
              className="bg-white rounded-[12px] border border-[#E5E1D8] p-4 flex items-center gap-4"
            >
              <div className="w-11 h-11 rounded-lg bg-[#F7F5F0] border border-[#E5E1D8] flex items-center justify-center shrink-0">
                <card.icon className="w-5 h-5 text-[#0F1B2D]" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-xs text-[#6B7280]">{card.title}</div>
                <div className="text-sm font-semibold text-[#0F1B2D]">{card.value}</div>
              </div>
            </div>
          ))}

          <a
            href={`https://wa.me/${settings?.whatsapp || '923233097016'}`}
            target="_blank"
            rel="noreferrer"
            className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#2E7D5B] text-white font-semibold text-sm hover:bg-[#25664a]"
          >
            <MessageCircle className="w-5 h-5" strokeWidth={1.5} />
            <span>
              {language === 'ur' ? 'واٹس ایپ پر چیٹ کریں' : 'Chat on WhatsApp'}
            </span>
          </a>

          {((settings?.socialInstagram && /^https?:\/\//.test(settings.socialInstagram)) ||
            (settings?.socialFacebook && /^https?:\/\//.test(settings.socialFacebook))) && (
            <div className="bg-white rounded-[12px] border border-[#E5E1D8] p-4 flex items-center justify-between gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                {t('followUs')}
              </span>
              <div className="flex items-center gap-2">
                {settings?.socialInstagram && /^https?:\/\//.test(settings.socialInstagram) && (
                  <a
                    href={settings.socialInstagram}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="w-10 h-10 rounded-lg border border-[#E5E1D8] flex items-center justify-center text-[#0F1B2D] hover:border-[#B8924A]"
                  >
                    <Instagram className="w-4 h-4" strokeWidth={1.5} />
                  </a>
                )}
                {settings?.socialFacebook && /^https?:\/\//.test(settings.socialFacebook) && (
                  <a
                    href={settings.socialFacebook}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="w-10 h-10 rounded-lg border border-[#E5E1D8] flex items-center justify-center text-[#0F1B2D] hover:border-[#B8924A]"
                  >
                    <Facebook className="w-4 h-4" strokeWidth={1.5} />
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// SCREEN 10 — FAQ
// ==========================================
const FAQ_ITEMS = [
  {
    group: 'Ordering',
    groupUr: 'آرڈر کا طریقہ',
    q: 'How do I place an order?',
    qUr: 'آرڈر کیسے دیا جائے؟',
    a: 'Select your preferred size and color, click Add to Cart, proceed to Checkout, and enter your name, Pakistani mobile number, and delivery address. No account registration is required.',
    aUr: 'اپنا سائز اور رنگ منتخب کر کے کارٹ میں شامل کریں، چیک آؤٹ پر جائیں اور اپنا نام، موبائل نمبر اور پتہ درج کریں۔ کسی اکاؤنٹ کی ضرورت نہیں۔',
  },
  {
    group: 'Payment',
    groupUr: 'ادائیگی',
    q: 'Is Cash on Delivery available across Pakistan?',
    qUr: 'کیا پورے پاکستان میں کیش آن ڈیلیوری دستیاب ہے؟',
    a: 'Yes! Cash on Delivery (COD) is available nationwide. You can pay the courier in cash when your parcel arrives.',
    aUr: 'جی ہاں! پورے پاکستان میں کیش آن ڈیلیوری کی سہولت موجود ہے۔ آپ پارسل موصول کرتے وقت ادائیگی کر سکتے ہیں۔',
  },
  {
    group: 'Payment',
    groupUr: 'ادائیگی',
    q: 'How do I pay with Easypaisa?',
    qUr: 'ایزی پیسہ سے ادائیگی کیسے کریں؟',
    a: 'Select Easypaisa at checkout, transfer the exact order total to our displayed Easypaisa number, and enter your Transaction ID along with a payment screenshot.',
    aUr: 'چیک آؤٹ پر ایزی پیسہ منتخب کریں، دیے گئے نمبر پر رقم بھیجیں اور ٹرانزیکشن آئی ڈی اور اسکرین شاٹ اپلوڈ کریں۔',
  },
  {
    group: 'Delivery',
    groupUr: 'ڈیلیوری',
    q: 'How long does delivery take?',
    qUr: 'ڈیلیوری میں کتنا وقت لگتا ہے؟',
    a: 'Major cities (Lahore, Karachi, Islamabad, Rawalpindi) typically receive orders within 3–4 working days. Other cities take 4–7 working days.',
    aUr: 'بڑے شہروں میں 3 سے 4 کاروباری دن، اور دیگر شہروں میں 4 سے 7 کاروباری دن لگتے ہیں۔',
  },
  {
    group: 'Exchange & Returns',
    groupUr: 'تبدیلی اور واپسی',
    q: 'Can I exchange a wrong size or defective item?',
    qUr: 'کیا غلط سائز یا نقص کی صورت میں تبدیلی ممکن ہے؟',
    a: 'Yes. Unworn items with original tags can be exchanged within 7 days of delivery. Contact us on WhatsApp with your Order Number.',
    aUr: 'جی ہاں! غیر استعمال شدہ کپڑے ٹیگ کے ساتھ ڈیلیوری کے 7 دن کے اندر تبدیل کروائے جا سکتے ہیں۔',
  },
];

export function FaqPage() {
  const { language, t } = useStore();
  const [search, setSearch] = useState('');
  const [openIdx, setOpenIdx] = useState<number>(0);

  const filtered = FAQ_ITEMS.filter((item) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      item.q.toLowerCase().includes(q) ||
      item.a.toLowerCase().includes(q) ||
      item.qUr.includes(search) ||
      item.aUr.includes(search)
    );
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 lg:py-14 space-y-8">
      <div className="text-center space-y-3">
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F1B2D]">
          {t('faqHeading')}
        </h1>
        <div className="relative max-w-md mx-auto">
          <Search className="w-4 h-4 text-[#6B7280] absolute top-1/2 -translate-y-1/2 start-3.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              language === 'ur' ? 'سوال تلاش کریں...' : 'Search questions...'
            }
            className="w-full h-12 ps-10 pe-4 rounded-lg border border-[#E5E1D8] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#B8924A]"
          />
        </div>
      </div>

      <div className="bg-white rounded-[12px] border border-[#E5E1D8] divide-y divide-[#E5E1D8]">
        {filtered.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.q}>
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-start"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#B8924A] block mb-1">
                    {language === 'ur' ? item.groupUr : item.group}
                  </span>
                  <span className="text-sm sm:text-base font-semibold text-[#0F1B2D]">
                    {language === 'ur' ? item.qUr : item.q}
                  </span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-[#0F1B2D] shrink-0 transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="px-6 pb-5 text-sm text-[#6B7280] leading-relaxed">
                  {language === 'ur' ? item.aUr : item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-[12px] border border-[#E5E1D8] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-xl font-semibold text-[#0F1B2D]">
            {language === 'ur' ? 'مزید سوالات ہیں؟' : 'Still have questions?'}
          </h2>
          <p className="text-sm text-[#6B7280]">
            {language === 'ur'
              ? 'ہماری کسٹمر سپورٹ ٹیم مدد کے لیے حاضر ہے۔'
              : 'Our team is happy to assist you via phone or WhatsApp.'}
          </p>
        </div>
        <Link
          to="/contact"
          className="min-h-[48px] inline-flex items-center px-6 rounded-lg bg-[#0F1B2D] text-white text-sm font-semibold whitespace-nowrap"
        >
          {t('navContact')}
        </Link>
      </div>
    </div>
  );
}

// ==========================================
// SCREEN 11 — DELIVERY & RETURN POLICY
// ==========================================
export function PolicyPage() {
  const { language, t, settings } = useStore();

  const sections = [
    {
      id: 'delivery-time',
      title: language === 'ur' ? 'ڈیلیوری کا وقت' : '1. Delivery Time',
      body:
        language === 'ur'
          ? 'ملک بھر میں آرڈرز 3 سے 7 کاروباری دنوں میں پہنچائے جاتے ہیں۔ بڑے شہروں (کراچی، لاہور، اسلام آباد، راولپنڈی) میں عموماً 3 تا 4 دن لگتے ہیں۔'
          : 'Orders are dispatched via trusted courier partners and delivered within 3–7 working days nationwide. Major metropolitan areas typically receive parcels within 3–4 working days.',
    },
    {
      id: 'delivery-charges',
      title: language === 'ur' ? 'ڈیلیوری چارجز' : '2. Delivery Charges',
      body:
        language === 'ur'
          ? `معیاری ڈیلیوری چارجز Rs ${settings?.deliveryCharges ?? 200} ہیں۔ Rs ${settings?.freeDeliveryMinimum ?? 5000} یا اس سے زائد کے آرڈر پر ڈیلیوری بالکل مفت ہے۔`
          : `Standard flat-rate nationwide shipping is Rs ${settings?.deliveryCharges ?? 200}. Orders of Rs ${settings?.freeDeliveryMinimum ?? 5000} or above qualify for Free Delivery automatically at checkout.`,
    },
    {
      id: 'cod',
      title: language === 'ur' ? 'کیش آن ڈیلیوری (COD)' : '3. Cash on Delivery',
      body:
        language === 'ur'
          ? 'پاکستان بھر میں کیش آن ڈیلیوری دستیاب ہے۔ آرڈر کی تصدیق کے لیے ہماری ٹیم آپ کو فون کر سکتی ہے۔'
          : 'Pay in cash directly to the courier rider when your parcel arrives. For first-time orders, our team places a brief confirmation call prior to dispatch.',
    },
    {
      id: 'easypaisa',
      title: language === 'ur' ? 'ایزی پیسہ ادائیگی' : '4. Easypaisa Payments',
      body:
        language === 'ur'
          ? 'ایزی پیسہ ادائیگی کی صورت میں ٹرانزیکشن آئی ڈی اور اسکرین شاٹ جمع کروائیں۔ تصدیق چند گھنٹوں میں مکمل ہو جاتی ہے۔'
          : 'Easypaisa transfers are verified within a few working hours using your submitted Transaction ID and payment screenshot, prioritizing fast dispatch.',
    },
    {
      id: 'exchange-policy',
      title: language === 'ur' ? 'تبدیلی کی پالیسی (7 دن)' : '5. Exchange Policy (7 Days)',
      body:
        language === 'ur'
          ? 'اگر سائز درست نہ ہو یا کسی قسم کا مینوفیکچرنگ نقص ہو تو ڈیلیوری کے 7 دن کے اندر تبدیلی کی درخواست کی جا سکتی ہے۔ کپڑے کا غیر استعمال شدہ اور اصل ٹیگ کے ساتھ ہونا ضروری ہے۔'
          : 'You may request an exchange within 7 days of delivery if you received an incorrect size or a manufacturing defect. Items must be unworn, unwashed, and retain original tags and packaging.',
    },
    {
      id: 'how-to-exchange',
      title: language === 'ur' ? 'تبدیلی کا طریقہ' : '6. How to Request an Exchange',
      body:
        language === 'ur'
          ? 'اپنے آرڈر نمبر اور تصویر کے ساتھ ہمارے واٹس ایپ یا کانٹیکٹ پیج پر رابطہ کریں۔ ہماری ٹیم 24 گھنٹوں میں رہنمائی کرے گی۔'
          : 'Message us on WhatsApp or via the Contact page with your Order Number (e.g. NC-10024) and a photo of the item. Our team will arrange the pickup and replacement within 24 hours.',
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 lg:py-14 space-y-8">
      <div className="space-y-2 border-b border-[#E5E1D8] pb-6">
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F1B2D]">
          {t('policyHeading')}
        </h1>
        <p className="text-xs text-[#6B7280]">
          {language === 'ur' ? 'آخری تازہ کاری: دسمبر 2026' : 'Last updated: December 2026'}
        </p>
      </div>

      {/* Table of Contents */}
      <div className="bg-white rounded-[12px] border border-[#E5E1D8] p-5">
        <div className="text-xs font-semibold uppercase tracking-wider text-[#B8924A] mb-3">
          {language === 'ur' ? 'فہرست' : 'Table of Contents'}
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="text-[#0F1B2D] hover:text-[#B8924A] underline-offset-4 hover:underline"
            >
              {s.title}
            </a>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        {sections.map((s) => (
          <section
            key={s.id}
            id={s.id}
            className="bg-white rounded-[12px] border border-[#E5E1D8] p-6 space-y-2"
          >
            <h2 className="font-serif text-xl font-semibold text-[#0F1B2D]">
              {s.title}
            </h2>
            <p className="text-sm sm:text-base text-[#1F2937] leading-relaxed">
              {s.body}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
}

// ==========================================
// EDITABLE POLICY PAGES (Privacy / Returns / Delivery)
// ==========================================
function EditablePolicyView({
  policyKey,
  fallbackTitleKey,
}: {
  policyKey: 'privacy' | 'returns' | 'delivery';
  fallbackTitleKey: string;
}) {
  const { language, t, settings } = useStore();
  const doc = settings?.policies?.[policyKey];

  const title = doc
    ? language === 'ur'
      ? doc.titleUr || doc.title
      : doc.title
    : t(fallbackTitleKey);

  const rawContent = doc
    ? language === 'ur'
      ? doc.contentUr || doc.content
      : doc.content
    : '';

  const blocks = rawContent
    .split(/\n{2,}/)
    .map((b) => b.trim())
    .filter(Boolean);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 lg:py-14 space-y-8">
      <div className="space-y-2 border-b border-[#E5E1D8] pb-6">
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F1B2D]">
          {title}
        </h1>
        {doc?.updatedAt && (
          <p className="text-xs text-[#6B7280]">
            {t('lastUpdated')}: {doc.updatedAt}
          </p>
        )}
        <div className="flex flex-wrap gap-3 pt-2 text-xs font-medium">
          <Link
            to="/privacy-policy"
            className={`px-3 py-1.5 rounded-lg border transition-colors ${
              policyKey === 'privacy'
                ? 'border-[#0F1B2D] bg-[#0F1B2D] text-white'
                : 'border-[#E5E1D8] bg-white text-[#1F2937] hover:border-[#B8924A]'
            }`}
          >
            {t('privacyPolicy')}
          </Link>
          <Link
            to="/return-policy"
            className={`px-3 py-1.5 rounded-lg border transition-colors ${
              policyKey === 'returns'
                ? 'border-[#0F1B2D] bg-[#0F1B2D] text-white'
                : 'border-[#E5E1D8] bg-white text-[#1F2937] hover:border-[#B8924A]'
            }`}
          >
            {t('returnPolicy')}
          </Link>
          <Link
            to="/delivery-info"
            className={`px-3 py-1.5 rounded-lg border transition-colors ${
              policyKey === 'delivery'
                ? 'border-[#0F1B2D] bg-[#0F1B2D] text-white'
                : 'border-[#E5E1D8] bg-white text-[#1F2937] hover:border-[#B8924A]'
            }`}
          >
            {t('deliveryInfo')}
          </Link>
        </div>
      </div>

      <div className="bg-white rounded-[12px] border border-[#E5E1D8] p-6 sm:p-8 space-y-6">
        {blocks.length === 0 ? (
          <p className="text-sm text-[#6B7280]">
            {language === 'ur'
              ? 'یہ پالیسی فی الحال دستیاب نہیں ہے۔'
              : 'Policy content is currently being updated.'}
          </p>
        ) : (
          blocks.map((block, idx) => {
            const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
            const hasHeading = lines.length >= 2 && lines[0].length <= 80;
            return (
              <div key={idx} className="space-y-2">
                {hasHeading ? (
                  <>
                    <h2 className="font-serif text-lg sm:text-xl font-semibold text-[#0F1B2D]">
                      {lines[0]}
                    </h2>
                    {lines.slice(1).map((line, lIdx) => (
                      <p
                        key={lIdx}
                        className="text-sm sm:text-base text-[#1F2937] leading-relaxed"
                      >
                        {line}
                      </p>
                    ))}
                  </>
                ) : (
                  lines.map((line, lIdx) => (
                    <p
                      key={lIdx}
                      className="text-sm sm:text-base text-[#1F2937] leading-relaxed"
                    >
                      {line}
                    </p>
                  ))
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export function PrivacyPolicyPage() {
  return <EditablePolicyView policyKey="privacy" fallbackTitleKey="privacyPolicy" />;
}

export function ReturnPolicyPage() {
  return <EditablePolicyView policyKey="returns" fallbackTitleKey="returnPolicy" />;
}

export function DeliveryInfoPage() {
  return <EditablePolicyView policyKey="delivery" fallbackTitleKey="deliveryInfo" />;
}
