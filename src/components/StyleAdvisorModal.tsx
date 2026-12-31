import React, { useState } from 'react';
import { Sparkles, X, Loader2, Send } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { PublicProduct } from '../types';

interface StyleAdvisorModalProps {
  open: boolean;
  onClose: () => void;
  product?: PublicProduct;
}

const PRESET_PROMPTS = {
  en: [
    'I am 5\'10", 78 kg — what size Shalwar Kameez fits cleanly, and which Waistcoat pairs best for a Nikah?',
    'Suggest a smart-casual office outfit for Karachi weather under Rs 5,000.',
    'What should I layer for an evening winter dinner in Islamabad?',
  ],
  ur: [
    'میرا قد 5 فٹ 10 انچ اور وزن 78 کلو ہے۔ مجھے کس سائز کا شلوار قمیض اور نکاح کے لیے کون سی واسکٹ لینی چاہیے؟',
    'کراچی کے موسم کے لیے 5,000 روپے کے اندر آفس آؤٹ فِٹ تجویز کریں۔',
    'اسلام آباد کی سرد شام کے لیے کون سا ونٹر ویئر بہتر رہے گا؟',
  ],
};

export function StyleAdvisorModal({ open, onClose, product }: StyleAdvisorModalProps) {
  const { language } = useStore();
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const submitQuery = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setLoading(true);
    setError(null);
    setAdvice(null);

    try {
      const res = await fetch('/api/public/style-advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: trimmed,
          productId: product?.id,
          language,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Unable to reach AI Style Advisor.');
      } else {
        setAdvice(data.advice);
      }
    } catch {
      setError('Network error while connecting to Style Advisor.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitQuery(query);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1B2D]/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="style-advisor-title"
    >
      <div className="w-full max-w-xl bg-white rounded-[16px] border border-[#E5E1D8] shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-[#0F1B2D] text-white">
          <div className="flex items-center gap-2.5">
            <Sparkles className="w-5 h-5 text-[#B8924A]" strokeWidth={1.5} />
            <div>
              <h2 id="style-advisor-title" className="text-lg font-semibold leading-tight">
                {language === 'ur' ? 'AI اسٹائل اور سائز مشیر' : 'AI Style & Fit Advisor'}
              </h2>
              <p className="text-xs text-white/70">
                {language === 'ur'
                  ? 'کپڑے، سائز اور تقریب کے مطابق ذاتی مشورہ'
                  : 'Tailored sizing, climate fabric & outfit pairing'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10"
            aria-label="Close"
          >
            <X className="w-5 h-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {product && (
            <div className="text-xs text-[#6B7280] pb-2 border-b border-[#E5E1D8]">
              {language === 'ur' ? 'منتخب پروڈکٹ:' : 'Consulting on:'}{' '}
              <span className="font-semibold text-[#0F1B2D]">
                {language === 'ur' ? product.nameUr : product.name}
              </span>
            </div>
          )}

          <div className="space-y-2">
            <div className="text-xs font-medium text-[#6B7280]">
              {language === 'ur' ? 'فوری سوالات:' : 'Quick questions:'}
            </div>
            <div className="flex flex-col gap-2">
              {PRESET_PROMPTS[language].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    setQuery(preset);
                    submitQuery(preset);
                  }}
                  className="text-start text-xs px-3 py-2.5 rounded-lg border border-[#E5E1D8] bg-[#F7F5F0] hover:border-[#B8924A] text-[#1F2937] transition-colors"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <label className="block text-sm font-medium text-[#1F2937]">
              {language === 'ur'
                ? 'اپنا قد، وزن، شہر یا تقریب بتائیں'
                : 'Describe your height, weight, occasion, or city'}
            </label>
            <textarea
              rows={3}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                language === 'ur'
                  ? 'مثال: میرا قد 5 فٹ 9 انچ ہے، ولیمہ کے لیے کون سا کرتہ اور واسکٹ بہترین رہے گی؟'
                  : 'e.g., 5ft 9in, 75kg, attending a daytime Nikah in Lahore — what size and pairing do you recommend?'
              }
              className="w-full rounded-lg border border-[#E5E1D8] px-3.5 py-2.5 text-sm text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#B8924A]"
            />
            <button
              type="submit"
              disabled={loading || query.trim().length < 3}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#B8924A] text-[#0F1B2D] font-semibold text-sm px-5 py-2.5 hover:bg-[#a6813d] disabled:opacity-50 transition-colors"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{language === 'ur' ? 'جواب تیار ہو رہا ہے...' : 'Analyzing fit & styling...'}</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" strokeWidth={1.5} />
                  <span>{language === 'ur' ? 'مشورہ حاصل کریں' : 'Get Tailored Advice'}</span>
                </>
              )}
            </button>
          </form>

          {error && (
            <div className="p-3.5 rounded-lg border border-[#B3261E]/30 bg-[#B3261E]/5 text-sm text-[#B3261E]">
              {error}
            </div>
          )}

          {advice && (
            <div className="p-4 rounded-xl bg-[#F7F5F0] border border-[#E5E1D8] space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#B8924A]">
                {language === 'ur' ? 'نایاب اسٹائلسٹ کا مشورہ' : 'Master Tailor Recommendation'}
              </div>
              <div className="text-sm text-[#1F2937] whitespace-pre-line leading-relaxed">
                {advice}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
