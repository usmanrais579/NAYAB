import React, { useEffect, useState } from 'react';
import { Calendar, Edit2, Plus, Trash2, Upload, X } from 'lucide-react';
import { AdminLayout } from '../../components/AdminLayout';
import { ProductVisual } from '../../components/ProductVisual';
import { useStore } from '../../context/StoreContext';
import type { Banner } from '../../types';

export function AdminBannersPage() {
  const { adminToken, refreshPublicData } = useStore();
  const [banners, setBanners] = useState<Banner[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Banner | null>(null);

  const [heading, setHeading] = useState('');
  const [headingUr, setHeadingUr] = useState('');
  const [subtext, setSubtext] = useState('');
  const [subtextUr, setSubtextUr] = useState('');
  const [buttonText, setButtonText] = useState('Shop Now');
  const [buttonTextUr, setButtonTextUr] = useState('خریداری کریں');
  const [buttonLink, setButtonLink] = useState('/shop');
  const [desktopImage, setDesktopImage] = useState(
    '/src/assets/images/hero_menswear_kurta_1796525872258.jpg'
  );
  const [mobileImage, setMobileImage] = useState(
    '/src/assets/images/hero_menswear_kurta_1796525872258.jpg'
  );
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [order, setOrder] = useState(1);
  const [active, setActive] = useState(true);

  const load = async () => {
    if (!adminToken) return;
    const res = await fetch('/api/admin/bootstrap', {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    const data = await res.json();
    setBanners(data.banners || []);
  };

  useEffect(() => {
    load();
  }, [adminToken]);

  const openModal = (b?: Banner) => {
    if (b) {
      setEditing(b);
      setHeading(b.heading);
      setHeadingUr(b.headingUr);
      setSubtext(b.subtext);
      setSubtextUr(b.subtextUr);
      setButtonText(b.buttonText);
      setButtonTextUr(b.buttonTextUr || 'خریداری کریں');
      setButtonLink(b.buttonLink);
      setDesktopImage(b.desktopImage);
      setMobileImage(b.mobileImage);
      setStartDate(b.startDate || '');
      setEndDate(b.endDate || '');
      setOrder(b.order);
      setActive(b.active);
    } else {
      setEditing(null);
      setHeading('');
      setHeadingUr('');
      setSubtext('');
      setSubtextUr('');
      setButtonText('Shop Now');
      setButtonTextUr('خریداری کریں');
      setButtonLink('/shop');
      setDesktopImage('/src/assets/images/hero_menswear_kurta_1796525872258.jpg');
      setMobileImage('/src/assets/images/hero_menswear_kurta_1796525872258.jpg');
      setStartDate('');
      setEndDate('');
      setOrder(banners.length + 1);
      setActive(true);
    }
    setUploadError(null);
    setModalOpen(true);
  };

  const handleBannerFile = (
    e: React.ChangeEvent<HTMLInputElement>,
    target: 'desktop' | 'mobile'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      setUploadError('Banner image must be under 3 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        if (target === 'desktop') setDesktopImage(reader.result);
        else setMobileImage(reader.result);
        setUploadError(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken) return;
    const url = editing
      ? `/api/admin/banners/${editing.id}`
      : '/api/admin/banners';
    const method = editing ? 'PUT' : 'POST';
    await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({
        heading,
        headingUr,
        subtext,
        subtextUr,
        buttonText,
        buttonTextUr,
        buttonLink,
        desktopImage,
        mobileImage,
        startDate: startDate || null,
        endDate: endDate || null,
        order,
        active,
      }),
    });
    setModalOpen(false);
    await load();
    refreshPublicData();
  };

  const toggleActive = async (b: Banner) => {
    if (!adminToken) return;
    await fetch(`/api/admin/banners/${b.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ active: !b.active }),
    });
    setBanners((prev) =>
      prev.map((item) =>
        item.id === b.id ? { ...item, active: !item.active } : item
      )
    );
    refreshPublicData();
  };

  const deleteBanner = async (b: Banner) => {
    if (!adminToken) return;
    await fetch(`/api/admin/banners/${b.id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    setBanners((prev) => prev.filter((item) => item.id !== b.id));
    refreshPublicData();
  };

  return (
    <AdminLayout title="Homepage Banners">
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs text-[#6B7280]">
            Manage hero and seasonal campaign banners displayed on the storefront homepage.
          </p>
          <button
            type="button"
            onClick={() => openModal()}
            className="min-h-[44px] inline-flex items-center gap-2 px-5 rounded-lg bg-[#B8924A] text-[#0F1B2D] font-semibold text-sm whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>Add Banner</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {banners.map((b) => (
            <div
              key={b.id}
              className="bg-white rounded-[12px] border border-[#E5E1D8] overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/9] bg-[#0F1B2D] relative">
                <ProductVisual src={b.desktopImage} alt={b.heading} />
                <span className="absolute top-3 start-3 px-2.5 py-1 rounded-full bg-[#0F1B2D]/85 text-white text-xs font-semibold">
                  Order #{b.order}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#0F1B2D]">
                    {b.heading}
                  </h3>
                  <p className="text-xs text-[#6B7280] mt-1">{b.subtext}</p>
                  <div className="text-xs text-[#B8924A] font-mono mt-2">
                    CTA: {b.buttonText} → {b.buttonLink}
                  </div>
                  {(b.startDate || b.endDate) && (
                    <div className="flex items-center gap-1.5 text-[11px] text-[#6B7280] mt-2">
                      <Calendar className="w-3.5 h-3.5 text-[#0F1B2D]" />
                      <span>
                        {b.startDate || 'Now'} → {b.endDate || 'No end'}
                      </span>
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-[#E5E1D8]">
                  <button
                    type="button"
                    onClick={() => toggleActive(b)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      b.active
                        ? 'bg-[#2E7D5B]/15 text-[#2E7D5B]'
                        : 'bg-[#E5E1D8] text-[#6B7280]'
                    }`}
                  >
                    {b.active ? 'Active' : 'Hidden'}
                  </button>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => openModal(b)}
                      className="p-2 rounded-lg text-[#0F1B2D] hover:bg-[#F7F5F0]"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteBanner(b)}
                      className="p-2 rounded-lg text-[#B3261E] hover:bg-[#B3261E]/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1B2D]/60 p-4">
          <div className="w-full max-w-3xl bg-white rounded-[16px] border border-[#E5E1D8] p-6 max-h-[90vh] overflow-y-auto space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5E1D8]">
              <h3 className="font-serif text-xl font-semibold text-[#0F1B2D]">
                {editing ? 'Edit Banner' : 'Add Banner'}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form onSubmit={handleSave} className="lg:col-span-7 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium mb-1">
                      Heading (EN) *
                    </label>
                    <input
                      type="text"
                      required
                      value={heading}
                      onChange={(e) => setHeading(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-[#E5E1D8] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">
                      Heading (Urdu)
                    </label>
                    <input
                      type="text"
                      dir="rtl"
                      value={headingUr}
                      onChange={(e) => setHeadingUr(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-[#E5E1D8] text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium mb-1">
                    Subtext (EN)
                  </label>
                  <input
                    type="text"
                    value={subtext}
                    onChange={(e) => setSubtext(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-[#E5E1D8] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">
                    Subtext (Urdu)
                  </label>
                  <input
                    type="text"
                    dir="rtl"
                    value={subtextUr}
                    onChange={(e) => setSubtextUr(e.target.value)}
                    className="w-full h-10 px-3 rounded-lg border border-[#E5E1D8] text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-medium mb-1">
                      Button Text (EN)
                    </label>
                    <input
                      type="text"
                      value={buttonText}
                      onChange={(e) => setButtonText(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-[#E5E1D8] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">
                      Button Text (UR)
                    </label>
                    <input
                      type="text"
                      dir="rtl"
                      value={buttonTextUr}
                      onChange={(e) => setButtonTextUr(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-[#E5E1D8] text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">
                      Button Link
                    </label>
                    <input
                      type="text"
                      value={buttonLink}
                      onChange={(e) => setButtonLink(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-[#E5E1D8] text-sm"
                    />
                  </div>
                </div>

                {/* Desktop Image Upload + URL */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-medium">
                      Desktop Banner Image
                    </label>
                    <label className="px-2.5 py-1 rounded-md border border-dashed border-[#0F1B2D]/40 bg-[#F7F5F0] inline-flex items-center gap-1 text-[11px] font-semibold text-[#0F1B2D] cursor-pointer hover:border-[#B8924A]">
                      <Upload className="w-3 h-3 text-[#B8924A]" />
                      <span>Upload</span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={(e) => handleBannerFile(e, 'desktop')}
                        className="hidden"
                      />
                    </label>
                  </div>
                  <input
                    type="text"
                    value={desktopImage}
                    onChange={(e) => setDesktopImage(e.target.value)}
                    placeholder="Or paste desktop image URL..."
                    className="w-full h-10 px-3 rounded-lg border border-[#E5E1D8] text-xs"
                  />
                </div>

                {/* Separate Mobile Image Upload + URL */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-medium">
                      Mobile Banner Image
                    </label>
                    <label className="px-2.5 py-1 rounded-md border border-dashed border-[#0F1B2D]/40 bg-[#F7F5F0] inline-flex items-center gap-1 text-[11px] font-semibold text-[#0F1B2D] cursor-pointer hover:border-[#B8924A]">
                      <Upload className="w-3 h-3 text-[#B8924A]" />
                      <span>Upload</span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        onChange={(e) => handleBannerFile(e, 'mobile')}
                        className="hidden"
                      />
                    </label>
                  </div>
                  <input
                    type="text"
                    value={mobileImage}
                    onChange={(e) => setMobileImage(e.target.value)}
                    placeholder="Or paste mobile image URL..."
                    className="w-full h-10 px-3 rounded-lg border border-[#E5E1D8] text-xs"
                  />
                </div>

                {uploadError && (
                  <p className="text-xs text-[#B3261E]">{uploadError}</p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-medium mb-1">
                      Start Date (Optional)
                    </label>
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-[#E5E1D8] text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">
                      End Date (Optional)
                    </label>
                    <input
                      type="date"
                      value={endDate}
                      onChange={(e) => setEndDate(e.target.value)}
                      className="w-full h-10 px-3 rounded-lg border border-[#E5E1D8] text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1">
                      Display Order
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={order}
                      onChange={(e) => setOrder(Number(e.target.value))}
                      className="w-full h-10 px-3 rounded-lg border border-[#E5E1D8] text-sm"
                    />
                  </div>
                </div>

                <label className="inline-flex items-center gap-2 text-sm cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={active}
                    onChange={(e) => setActive(e.target.checked)}
                    className="w-4 h-4 accent-[#0F1B2D]"
                  />
                  <span>Active Banner</span>
                </label>

                <div className="flex justify-end gap-2 pt-3">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="h-10 px-4 rounded-lg border border-[#E5E1D8] text-xs font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="h-10 px-5 rounded-lg bg-[#B8924A] text-[#0F1B2D] text-xs font-semibold"
                  >
                    Save Banner
                  </button>
                </div>
              </form>

              {/* Live Preview Panel */}
              <div className="lg:col-span-5 space-y-4">
                <div className="space-y-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                    Desktop Preview
                  </div>
                  <div className="rounded-xl overflow-hidden bg-[#0F1B2D] text-white border border-[#E5E1D8]">
                    <div className="aspect-[16/9]">
                      <ProductVisual src={desktopImage} alt={heading || 'Desktop preview'} />
                    </div>
                    <div className="p-4 space-y-2">
                      <div className="font-serif text-base font-semibold">
                        {heading || 'Banner Heading'}
                      </div>
                      <div className="text-xs text-white/75">
                        {subtext || 'Banner subtitle appears here'}
                      </div>
                      <span className="inline-block px-3 py-1 rounded bg-[#B8924A] text-[#0F1B2D] text-xs font-semibold">
                        {buttonText || 'Shop Now'}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                    Mobile Image Preview
                  </div>
                  <div className="w-40 aspect-[4/3] rounded-lg overflow-hidden bg-[#0F1B2D] border border-[#E5E1D8]">
                    <ProductVisual
                      src={mobileImage || desktopImage}
                      alt="Mobile preview"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
