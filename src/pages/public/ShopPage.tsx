import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, Sparkles, X, ChevronRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { formatPKR } from '../../i18n/translations';
import { ProductCard } from '../../components/ProductCard';
import { StyleAdvisorModal } from '../../components/StyleAdvisorModal';
import type { SizeOption } from '../../types';

const SIZE_FILTERS: SizeOption[] = ['S', 'M', 'L', 'XL', 'XXL'];

export function ShopPage() {
  const { language, t, categories, products, loading } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCat = searchParams.get('category') || 'all';
  const initialQuery = searchParams.get('q') || '';
  const initialSort = searchParams.get('sort') || 'newest';

  const [selectedCategory, setSelectedCategory] = useState(initialCat);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedSizes, setSelectedSizes] = useState<SizeOption[]>([]);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [maxPrice, setMaxPrice] = useState<number>(15000);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState(initialSort);
  const [visibleCount, setVisibleCount] = useState(12);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [advisorOpen, setAdvisorOpen] = useState(false);

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'all');
    setSearchQuery(searchParams.get('q') || '');
    setSortBy(searchParams.get('sort') || 'newest');
  }, [searchParams]);

  const availableColors = useMemo(() => {
    const map = new Map<string, { name: string; nameUr: string; hex: string }>();
    products.forEach((p) => {
      p.colors.forEach((c) => {
        if (!map.has(c.name)) map.set(c.name, c);
      });
    });
    return Array.from(map.values());
  }, [products]);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    if (selectedCategory !== 'all') {
      const cat = categories.find(
        (c) => c.slug === selectedCategory || c.id === selectedCategory
      );
      if (cat) {
        list = list.filter((p) => p.categoryId === cat.id);
      }
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.nameUr.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    if (selectedSizes.length > 0) {
      list = list.filter((p) =>
        selectedSizes.some((s) =>
          p.variants.some((v) => v.size === s && v.stock > 0)
        )
      );
    }

    if (selectedColor) {
      list = list.filter((p) =>
        p.colors.some((c) => c.name === selectedColor)
      );
    }

    list = list.filter((p) => p.sellingPrice <= maxPrice);

    if (inStockOnly) {
      list = list.filter((p) => p.totalStock > 0);
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.sellingPrice - b.sellingPrice);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.sellingPrice - a.sellingPrice);
    } else {
      list.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    }

    return list;
  }, [
    products,
    categories,
    selectedCategory,
    searchQuery,
    selectedSizes,
    selectedColor,
    maxPrice,
    inStockOnly,
    sortBy,
  ]);

  const toggleSize = (size: SizeOption) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const clearAllFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSelectedSizes([]);
    setSelectedColor('');
    setMaxPrice(15000);
    setInStockOnly(false);
    setSortBy('newest');
    setSearchParams({});
  };

  const handleCategorySelect = (slug: string) => {
    setSelectedCategory(slug);
    const next = new URLSearchParams(searchParams);
    if (slug === 'all') next.delete('category');
    else next.set('category', slug);
    setSearchParams(next);
  };

  const filterPanelContent = (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-[#0F1B2D] uppercase tracking-wider">
          {t('filters')}
        </h3>
        <button
          type="button"
          onClick={clearAllFilters}
          className="text-xs font-medium text-[#B8924A] hover:underline"
        >
          {t('clearFilters')}
        </button>
      </div>

      {/* Size Filter */}
      <div className="space-y-2.5 pt-4 border-t border-[#E5E1D8]">
        <div className="text-sm font-medium text-[#1F2937]">{t('size')}</div>
        <div className="flex flex-wrap gap-2">
          {SIZE_FILTERS.map((s) => {
            const active = selectedSizes.includes(s);
            return (
              <button
                key={s}
                type="button"
                onClick={() => toggleSize(s)}
                className={`min-w-[44px] h-10 px-3 rounded-lg text-xs font-semibold border transition-colors ${
                  active
                    ? 'bg-[#0F1B2D] text-white border-[#0F1B2D]'
                    : 'bg-white text-[#1F2937] border-[#E5E1D8] hover:border-[#0F1B2D]'
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </div>

      {/* Color Filter */}
      <div className="space-y-2.5 pt-4 border-t border-[#E5E1D8]">
        <div className="text-sm font-medium text-[#1F2937]">{t('color')}</div>
        <div className="flex flex-wrap gap-2.5">
          {availableColors.map((c) => {
            const active = selectedColor === c.name;
            return (
              <button
                key={c.name}
                type="button"
                title={language === 'ur' ? c.nameUr : c.name}
                onClick={() => setSelectedColor(active ? '' : c.name)}
                className={`w-7 h-7 rounded-full border-2 transition-transform ${
                  active
                    ? 'border-[#B8924A] scale-110 ring-2 ring-[#B8924A]/30'
                    : 'border-[#E5E1D8]'
                }`}
                style={{ backgroundColor: c.hex }}
              />
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-2.5 pt-4 border-t border-[#E5E1D8]">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-[#1F2937]">{t('priceRange')}</span>
          <span className="font-mono text-xs text-[#0F1B2D] tabular-nums">
            Rs 500 – {formatPKR(maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={1000}
          max={15000}
          step={500}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#B8924A]"
        />
      </div>

      {/* Availability */}
      <div className="pt-4 border-t border-[#E5E1D8]">
        <label className="flex items-center gap-2.5 cursor-pointer text-sm text-[#1F2937]">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="w-4 h-4 rounded accent-[#0F1B2D]"
          />
          <span>{t('inStockOnly')}</span>
        </label>
      </div>
    </div>
  );

  const visibleProducts = filteredProducts.slice(0, visibleCount);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      {/* Breadcrumb & Header */}
      <nav className="flex items-center gap-1.5 text-xs text-[#6B7280] mb-4">
        <Link to="/" className="hover:text-[#0F1B2D]">
          {t('navHome')}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
        <span className="text-[#0F1B2D] font-medium">{t('navShop')}</span>
      </nav>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F1B2D]">
            {t('allProducts')}
          </h1>
          <p className="text-sm text-[#6B7280] mt-1 tabular-nums">
            {filteredProducts.length}{' '}
            {language === 'ur' ? 'مصنوعات دستیاب' : 'products shown'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setAdvisorOpen(true)}
            className="h-11 inline-flex items-center gap-2 px-4 rounded-lg border border-[#B8924A] bg-white text-[#0F1B2D] text-xs font-semibold hover:bg-[#F7F5F0] whitespace-nowrap"
          >
            <Sparkles className="w-4 h-4 text-[#B8924A]" strokeWidth={1.5} />
            <span>{t('aiAdvisorBtn')}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden h-11 inline-flex items-center gap-2 px-4 rounded-lg border border-[#E5E1D8] bg-white text-sm font-medium text-[#0F1B2D]"
          >
            <SlidersHorizontal className="w-4 h-4" strokeWidth={1.5} />
            <span>{t('filters')}</span>
          </button>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label={t('sortBy')}
            className="h-11 px-3.5 rounded-lg border border-[#E5E1D8] bg-white text-sm text-[#1F2937] focus:outline-none focus:ring-2 focus:ring-[#B8924A]"
          >
            <option value="newest">{t('sortNewest')}</option>
            <option value="price-asc">{t('sortLowHigh')}</option>
            <option value="price-desc">{t('sortHighLow')}</option>
          </select>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 border-b border-[#E5E1D8]">
        <button
          type="button"
          onClick={() => handleCategorySelect('all')}
          className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
            selectedCategory === 'all'
              ? 'bg-[#0F1B2D] text-white'
              : 'bg-white border border-[#E5E1D8] text-[#1F2937] hover:border-[#0F1B2D]'
          }`}
        >
          {language === 'ur' ? 'سب' : 'All'}
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => handleCategorySelect(c.slug)}
            className={`px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
              selectedCategory === c.slug
                ? 'bg-[#0F1B2D] text-white'
                : 'bg-white border border-[#E5E1D8] text-[#1F2937] hover:border-[#0F1B2D]'
            }`}
          >
            {language === 'ur' ? c.nameUr : c.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="bg-white rounded-[12px] border border-[#E5E1D8] p-5 sticky top-24">
            {filterPanelContent}
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {loading ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div
                  key={n}
                  className="h-72 rounded-[12px] bg-white border border-[#E5E1D8] animate-pulse"
                />
              ))}
            </div>
          ) : visibleProducts.length === 0 ? (
            <div className="bg-white rounded-[12px] border border-[#E5E1D8] p-12 text-center space-y-4">
              <p className="text-base font-medium text-[#1F2937]">
                {t('noProductsFound')}
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="min-h-[48px] px-6 py-2.5 rounded-lg bg-[#0F1B2D] text-white text-sm font-medium hover:bg-[#1a2c47]"
              >
                {t('clearFilters')}
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-5">
                {visibleProducts.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>

              {visibleCount < filteredProducts.length && (
                <div className="mt-10 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((c) => c + 8)}
                    className="min-h-[48px] px-8 py-3 rounded-lg border border-[#0F1B2D] bg-white text-[#0F1B2D] text-sm font-semibold hover:bg-[#0F1B2D] hover:text-white transition-colors"
                  >
                    {t('loadMore')}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile Filter Bottom Sheet */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end">
          <div
            className="fixed inset-0 bg-[#0F1B2D]/60"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative bg-white rounded-t-[16px] p-6 max-h-[85vh] overflow-y-auto z-10 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5E1D8]">
              <h3 className="font-serif text-lg font-semibold text-[#0F1B2D]">
                {t('filters')}
              </h3>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="p-2 rounded-lg text-[#0F1B2D]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {filterPanelContent}
            <button
              type="button"
              onClick={() => setMobileFilterOpen(false)}
              className="w-full min-h-[48px] rounded-lg bg-[#0F1B2D] text-white font-semibold text-sm"
            >
              {language === 'ur'
                ? `${filteredProducts.length} مصنوعات دیکھیں`
                : `Show ${filteredProducts.length} Products`}
            </button>
          </div>
        </div>
      )}

      <StyleAdvisorModal open={advisorOpen} onClose={() => setAdvisorOpen(false)} />
    </div>
  );
}
