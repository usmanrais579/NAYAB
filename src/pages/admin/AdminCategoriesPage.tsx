import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, Edit2, Plus, Trash2, Upload, X } from 'lucide-react';
import { AdminLayout } from '../../components/AdminLayout';
import { ProductVisual } from '../../components/ProductVisual';
import { useStore } from '../../context/StoreContext';
import type { Category } from '../../types';

export function AdminCategoriesPage() {
  const { adminToken, refreshPublicData } = useStore();
  const [categories, setCategories] = useState<Category[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [name, setName] = useState('');
  const [nameUr, setNameUr] = useState('');
  const [image, setImage] = useState('');
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [active, setActive] = useState(true);

  const load = async () => {
    if (!adminToken) return;
    const res = await fetch('/api/admin/bootstrap', {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    const data = await res.json();
    setCategories(data.categories || []);
  };

  useEffect(() => {
    load();
  }, [adminToken]);

  const openModal = (cat?: Category) => {
    if (cat) {
      setEditing(cat);
      setName(cat.name);
      setNameUr(cat.nameUr);
      setImage(cat.image);
      setActive(cat.active);
    } else {
      setEditing(null);
      setName('');
      setNameUr('');
      setImage('');
      setActive(true);
    }
    setUploadError(null);
    setModalOpen(true);
  };

  const handleImageFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      setUploadError('Image must be under 3 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setImage(reader.result);
        setUploadError(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken) return;
    const url = editing
      ? `/api/admin/categories/${editing.id}`
      : '/api/admin/categories';
    const method = editing ? 'PUT' : 'POST';
    await fetch(url, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ name, nameUr, image, active }),
    });
    setModalOpen(false);
    await load();
    refreshPublicData();
  };

  const moveCategory = async (idx: number, dir: -1 | 1) => {
    if (!adminToken) return;
    const target = idx + dir;
    if (target < 0 || target >= categories.length) return;
    const next = [...categories];
    [next[idx], next[target]] = [next[target], next[idx]];
    setCategories(next);
    await fetch('/api/admin/categories/reorder', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ orderedIds: next.map((c) => c.id) }),
    });
    refreshPublicData();
  };

  const toggleActive = async (cat: Category) => {
    if (!adminToken) return;
    await fetch(`/api/admin/categories/${cat.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ active: !cat.active }),
    });
    setCategories((prev) =>
      prev.map((c) => (c.id === cat.id ? { ...c, active: !c.active } : c))
    );
    refreshPublicData();
  };

  const deleteCategory = async (cat: Category) => {
    if (!adminToken) return;
    await fetch(`/api/admin/categories/${cat.id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    setCategories((prev) => prev.filter((c) => c.id !== cat.id));
    refreshPublicData();
  };

  return (
    <AdminLayout title="Categories">
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-4">
          <p className="text-xs text-[#6B7280]">
            Reorder, translate, and toggle the men&apos;s apparel categories shown on your storefront.
          </p>
          <button
            type="button"
            onClick={() => openModal()}
            className="min-h-[44px] inline-flex items-center gap-2 px-5 rounded-lg bg-[#B8924A] text-[#0F1B2D] font-semibold text-sm whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>Add Category</span>
          </button>
        </div>

        <div className="bg-white rounded-[12px] border border-[#E5E1D8] divide-y divide-[#E5E1D8]">
          {categories.map((cat, idx) => (
            <div
              key={cat.id}
              className="p-4 flex flex-wrap sm:flex-nowrap items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex flex-col gap-0.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveCategory(idx, -1)}
                    className="p-1 text-[#0F1B2D] disabled:opacity-25 hover:bg-[#F7F5F0] rounded"
                    aria-label="Move up"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === categories.length - 1}
                    onClick={() => moveCategory(idx, 1)}
                    className="p-1 text-[#0F1B2D] disabled:opacity-25 hover:bg-[#F7F5F0] rounded"
                    aria-label="Move down"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="w-14 h-12 rounded-lg overflow-hidden border border-[#E5E1D8] shrink-0">
                  <ProductVisual
                    src={cat.image}
                    visualKey={cat.visualKey}
                    alt={cat.name}
                  />
                </div>

                <div className="min-w-0">
                  <div className="font-semibold text-sm text-[#0F1B2D] truncate">
                    {cat.name}
                  </div>
                  <div className="text-xs text-[#6B7280] flex items-center gap-2">
                    <span>{cat.nameUr}</span>
                    <span>·</span>
                    <span className="tabular-nums">
                      {cat.productCount ?? 0} products
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => toggleActive(cat)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    cat.active
                      ? 'bg-[#2E7D5B]/15 text-[#2E7D5B]'
                      : 'bg-[#E5E1D8] text-[#6B7280]'
                  }`}
                >
                  {cat.active ? 'Active' : 'Hidden'}
                </button>
                <button
                  type="button"
                  onClick={() => openModal(cat)}
                  className="p-2 rounded-lg text-[#0F1B2D] hover:bg-[#F7F5F0]"
                  aria-label="Edit category"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => deleteCategory(cat)}
                  className="p-2 rounded-lg text-[#B3261E] hover:bg-[#B3261E]/10"
                  aria-label="Delete category"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1B2D]/60 p-4">
          <div className="w-full max-w-md bg-white rounded-[16px] border border-[#E5E1D8] p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E5E1D8]">
              <h3 className="font-serif text-lg font-semibold text-[#0F1B2D]">
                {editing ? 'Edit Category' : 'Add Category'}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)}>
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-medium mb-1">
                  English Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg border border-[#E5E1D8] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Urdu Name</label>
                <input
                  type="text"
                  dir="rtl"
                  value={nameUr}
                  onChange={(e) => setNameUr(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-lg border border-[#E5E1D8] text-sm"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-xs font-medium">
                  Category Image (Upload or URL)
                </label>
                <div className="flex items-center gap-2">
                  <label className="h-10 px-3.5 rounded-lg border border-dashed border-[#0F1B2D]/40 bg-[#F7F5F0] inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F1B2D] cursor-pointer hover:border-[#B8924A] whitespace-nowrap">
                    <Upload className="w-3.5 h-3.5 text-[#B8924A]" />
                    <span>Upload Image</span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleImageFile}
                      className="hidden"
                    />
                  </label>
                  {image && (
                    <button
                      type="button"
                      onClick={() => setImage('')}
                      className="text-xs text-[#B3261E] hover:underline font-medium"
                    >
                      Remove
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="Or paste URL (/src/assets/images/...)"
                  className="w-full h-11 px-3.5 rounded-lg border border-[#E5E1D8] text-xs"
                />
                {uploadError && (
                  <p className="text-xs text-[#B3261E]">{uploadError}</p>
                )}
                {image && (
                  <div className="w-28 h-20 rounded-lg overflow-hidden border border-[#E5E1D8] bg-[#F7F5F0]">
                    <ProductVisual src={image} alt={name || 'Category preview'} />
                  </div>
                )}
              </div>
              <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={active}
                  onChange={(e) => setActive(e.target.checked)}
                  className="w-4 h-4 accent-[#0F1B2D]"
                />
                <span>Active on Storefront</span>
              </label>
              <div className="flex justify-end gap-2 pt-2">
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
                  Save Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
