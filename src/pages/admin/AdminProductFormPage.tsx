import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowDown, ArrowUp, Plus, Trash2, Upload } from 'lucide-react';
import { AdminLayout } from '../../components/AdminLayout';
import { ProductVisual } from '../../components/ProductVisual';
import { useStore } from '../../context/StoreContext';
import { formatPKR } from '../../i18n/translations';
import type {
  AdminProduct,
  Category,
  ProductColor,
  ProductVariant,
  SizeOption,
} from '../../types';

const ALL_SIZES: SizeOption[] = ['S', 'M', 'L', 'XL', 'XXL', 'One Size'];

export function AdminProductFormPage() {
  const { id } = useParams<{ id: string }>();
  const isNew = !id || id === 'new';
  const { adminToken, refreshPublicData } = useStore();
  const navigate = useNavigate();

  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState('');
  const [nameUr, setNameUr] = useState('');
  const [categoryId, setCategoryId] = useState('cat-1');
  const [description, setDescription] = useState('');
  const [descriptionUr, setDescriptionUr] = useState('');
  const [fabricCare, setFabricCare] = useState('100% Cotton · Gentle wash.');
  const [fabricCareUr, setFabricCareUr] = useState('100% کاٹن · ہلکی دھلائی۔');

  const [images, setImages] = useState<string[]>([]);
  const [imageUrlInput, setImageUrlInput] = useState('');

  const [markazPrice, setMarkazPrice] = useState<string>('3199');
  const [markup, setMarkup] = useState<string>('300');
  const [oldPrice, setOldPrice] = useState<string>('');

  const [sizes, setSizes] = useState<SizeOption[]>(['S', 'M', 'L', 'XL', 'XXL']);
  const [colors, setColors] = useState<ProductColor[]>([
    { name: 'Charcoal', nameUr: 'چارکول', hex: '#374151' },
  ]);
  const [variants, setVariants] = useState<ProductVariant[]>([
    { size: 'S', color: 'Charcoal', stock: 5 },
    { size: 'M', color: 'Charcoal', stock: 10 },
    { size: 'L', color: 'Charcoal', stock: 8 },
    { size: 'XL', color: 'Charcoal', stock: 5 },
    { size: 'XXL', color: 'Charcoal', stock: 2 },
  ]);

  const [markazUrl, setMarkazUrl] = useState('');
  const [markazNote, setMarkazNote] = useState('');

  const [active, setActive] = useState(true);
  const [featured, setFeatured] = useState(false);
  const [newArrival, setNewArrival] = useState(true);
  const [bestSeller, setBestSeller] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!adminToken) return;
    fetch('/api/admin/bootstrap', {
      headers: { Authorization: `Bearer ${adminToken}` },
    })
      .then((r) => r.json())
      .then((data) => {
        setCategories(data.categories || []);
        const defMarkup = data.settings?.defaultMarkup ?? 300;
        if (isNew) {
          setMarkup(String(defMarkup));
        } else {
          const found = (data.products || []).find(
            (p: AdminProduct) => p.id === id
          );
          if (found) {
            setName(found.name);
            setNameUr(found.nameUr);
            setCategoryId(found.categoryId);
            setDescription(found.description);
            setDescriptionUr(found.descriptionUr);
            setFabricCare(found.fabricCare);
            setFabricCareUr(found.fabricCareUr);
            setImages(found.images || []);
            setMarkazPrice(String(found.markazPrice));
            setMarkup(String(found.markup));
            setOldPrice(found.oldPrice ? String(found.oldPrice) : '');
            setSizes(found.sizes);
            setColors(found.colors);
            setVariants(found.variants);
            setMarkazUrl(found.markazUrl || '');
            setMarkazNote(found.markazNote || '');
            setActive(found.active);
            setFeatured(found.featured);
            setNewArrival(found.newArrival);
            setBestSeller(found.bestSeller);
          }
        }
      });
  }, [adminToken, id, isNew]);

  const computedSellingPrice =
    Math.max(0, Number(markazPrice) || 0) + Math.max(0, Number(markup) || 0);

  const handleUploadImages = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).slice(0, 6 - images.length);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setImages((prev) => [...prev, reader.result as string].slice(0, 6));
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const addImageUrl = () => {
    if (!imageUrlInput.trim() || images.length >= 6) return;
    setImages((prev) => [...prev, imageUrlInput.trim()]);
    setImageUrlInput('');
  };

  const moveImage = (idx: number, dir: -1 | 1) => {
    const target = idx + dir;
    if (target < 0 || target >= images.length) return;
    const copy = [...images];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    setImages(copy);
  };

  const toggleSize = (sz: SizeOption) => {
    setSizes((prev) => {
      const exists = prev.includes(sz);
      const nextSizes = exists ? prev.filter((s) => s !== sz) : [...prev, sz];
      if (!exists) {
        setVariants((vPrev) => {
          const additions: ProductVariant[] = [];
          for (const c of colors) {
            const has = vPrev.some(
              (v) => v.size === sz && v.color === c.name
            );
            if (!has) {
              additions.push({ size: sz, color: c.name, stock: 5 });
            }
          }
          return [...vPrev, ...additions];
        });
      } else {
        setVariants((vPrev) => vPrev.filter((v) => v.size !== sz));
      }
      return nextSizes;
    });
  };

  const addColor = () => {
    let idx = colors.length + 1;
    let newName = `Color ${idx}`;
    while (colors.some((c) => c.name.toLowerCase() === newName.toLowerCase())) {
      idx += 1;
      newName = `Color ${idx}`;
    }
    setColors((prev) => [
      ...prev,
      { name: newName, nameUr: newName, hex: '#0F1B2D' },
    ]);
    setVariants((vPrev) => [
      ...vPrev,
      ...sizes.map((sz) => ({ size: sz, color: newName, stock: 0 })),
    ]);
  };

  const renameColor = (idx: number, nextName: string) => {
    const oldName = colors[idx]?.name;
    setColors((prev) =>
      prev.map((item, i) =>
        i === idx ? { ...item, name: nextName } : item
      )
    );
    if (oldName !== undefined) {
      setVariants((vPrev) =>
        vPrev.map((v) => (v.color === oldName ? { ...v, color: nextName } : v))
      );
    }
  };

  const removeColor = (idx: number) => {
    const removed = colors[idx]?.name;
    setColors((prev) => prev.filter((_, i) => i !== idx));
    if (removed !== undefined) {
      setVariants((vPrev) => vPrev.filter((v) => v.color !== removed));
    }
  };

  const updateVariantStock = (sz: SizeOption, color: string, stock: number) => {
    const safeStock = Math.max(0, Math.round(Number.isFinite(stock) ? stock : 0));
    setVariants((prev) => {
      const idx = prev.findIndex((v) => v.size === sz && v.color === color);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], stock: safeStock };
        return next;
      }
      return [...prev, { size: sz, color, stock: safeStock }];
    });
  };

  const getVariantStock = (sz: SizeOption, color: string) =>
    variants.find((v) => v.size === sz && v.color === color)?.stock ?? 0;

  const totalMatrixStock = colors.reduce(
    (sum, c) =>
      sum + sizes.reduce((cSum, sz) => cSum + getVariantStock(sz, c.name), 0),
    0
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (name.trim().length < 2) {
      setError('Product English name is required.');
      return;
    }
    if (!Number.isFinite(Number(markazPrice)) || Number(markazPrice) <= 0) {
      setError('Markaz price must be greater than 0.');
      return;
    }
    if (sizes.length === 0) {
      setError('Please select at least one size.');
      return;
    }
    const cleanColors = colors.map((c) => ({
      ...c,
      name: c.name.trim() || 'Standard',
      nameUr: c.nameUr.trim() || c.name.trim() || 'Standard',
    }));
    const lowerNames = cleanColors.map((c) => c.name.toLowerCase());
    if (new Set(lowerNames).size !== lowerNames.length) {
      setError('Color names must be unique.');
      return;
    }
    const normalizedVariants: ProductVariant[] = [];
    for (const c of cleanColors) {
      for (const sz of sizes) {
        normalizedVariants.push({
          size: sz,
          color: c.name,
          stock: getVariantStock(sz, c.name),
        });
      }
    }

    setSaving(true);
    try {
      const url = isNew ? '/api/admin/products' : `/api/admin/products/${id}`;
      const method = isNew ? 'POST' : 'PUT';
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({
          name,
          nameUr,
          categoryId,
          description,
          descriptionUr,
          fabricCare,
          fabricCareUr,
          images,
          markazPrice: Number(markazPrice),
          markup: Number(markup),
          oldPrice: oldPrice ? Number(oldPrice) : null,
          sizes,
          colors: cleanColors,
          variants: normalizedVariants,
          markazUrl,
          markazNote,
          active,
          featured,
          newArrival,
          bestSeller,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not save product.');
        return;
      }
      refreshPublicData();
      navigate('/admin/products');
    } catch {
      setError('Network error while saving product.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AdminLayout title={isNew ? 'Add Product' : 'Edit Product'}>
      <form onSubmit={handleSubmit} className="space-y-6 pb-20">
        {error && (
          <div className="p-4 rounded-xl border border-[#B3261E]/30 bg-[#B3261E]/5 text-sm text-[#B3261E]">
            {error}
          </div>
        )}

        {/* Basic Info */}
        <section className="bg-white rounded-[12px] border border-[#E5E1D8] p-6 space-y-4">
          <h2 className="font-serif text-lg font-semibold text-[#0F1B2D]">
            Basic Information
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Product Name (English) *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-12 px-4 rounded-lg border border-[#E5E1D8] text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Product Name (Urdu)
              </label>
              <input
                type="text"
                dir="rtl"
                value={nameUr}
                onChange={(e) => setNameUr(e.target.value)}
                className="w-full h-12 px-4 rounded-lg border border-[#E5E1D8] text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Category *</label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full h-12 px-4 rounded-lg border border-[#E5E1D8] bg-white text-sm"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Description (English)
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-3.5 rounded-lg border border-[#E5E1D8] text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Description (Urdu)
              </label>
              <textarea
                rows={3}
                dir="rtl"
                value={descriptionUr}
                onChange={(e) => setDescriptionUr(e.target.value)}
                className="w-full p-3.5 rounded-lg border border-[#E5E1D8] text-sm"
              />
            </div>
          </div>
        </section>

        {/* Pricing (Markaz + Markup = Auto Selling Price) */}
        <section className="bg-white rounded-[12px] border border-[#E5E1D8] p-6 space-y-4">
          <h2 className="font-serif text-lg font-semibold text-[#0F1B2D]">
            Markaz Pricing &amp; Margin
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Markaz Price (PKR) *
              </label>
              <input
                type="number"
                min={0}
                required
                value={markazPrice}
                onChange={(e) => setMarkazPrice(e.target.value)}
                className="w-full h-12 px-4 rounded-lg border border-[#E5E1D8] font-mono text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Markup (PKR)
              </label>
              <input
                type="number"
                min={0}
                value={markup}
                onChange={(e) => setMarkup(e.target.value)}
                className="w-full h-12 px-4 rounded-lg border border-[#E5E1D8] font-mono text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Selling Price (Auto-Calculated)
              </label>
              <input
                type="text"
                readOnly
                value={formatPKR(computedSellingPrice)}
                className="w-full h-12 px-4 rounded-lg border border-[#B8924A] bg-[#F7F5F0] font-mono font-bold text-[#0F1B2D] text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Old Price (Optional Sale)
              </label>
              <input
                type="number"
                min={0}
                value={oldPrice}
                onChange={(e) => setOldPrice(e.target.value)}
                placeholder="e.g. 3999"
                className="w-full h-12 px-4 rounded-lg border border-[#E5E1D8] font-mono text-sm"
              />
            </div>
          </div>
        </section>

        {/* Images (Up to 6, reorder, set main) */}
        <section className="bg-white rounded-[12px] border border-[#E5E1D8] p-6 space-y-4">
          <h2 className="font-serif text-lg font-semibold text-[#0F1B2D]">
            Product Images (Up to 6)
          </h2>

          <div className="flex flex-wrap gap-3">
            <label className="h-11 px-4 rounded-lg border border-dashed border-[#0F1B2D]/40 bg-[#F7F5F0] inline-flex items-center gap-2 text-xs font-semibold text-[#0F1B2D] cursor-pointer">
              <Upload className="w-4 h-4 text-[#B8924A]" />
              <span>Upload Image</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                multiple
                onChange={handleUploadImages}
                className="hidden"
              />
            </label>
            <div className="flex flex-1 min-w-[240px] gap-2">
              <input
                type="text"
                value={imageUrlInput}
                onChange={(e) => setImageUrlInput(e.target.value)}
                placeholder="Or paste image URL..."
                className="flex-1 h-11 px-3.5 rounded-lg border border-[#E5E1D8] text-sm"
              />
              <button
                type="button"
                onClick={addImageUrl}
                className="h-11 px-4 rounded-lg bg-[#0F1B2D] text-white text-xs font-semibold"
              >
                Add
              </button>
            </div>
          </div>

          {images.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 pt-2">
              {images.map((img, i) => (
                <div
                  key={`${img}-${i}`}
                  className="border border-[#E5E1D8] rounded-xl overflow-hidden bg-[#F7F5F0]"
                >
                  <div className="aspect-[4/3] relative">
                    <ProductVisual src={img} alt={`Preview ${i + 1}`} />
                    {i === 0 && (
                      <span className="absolute top-2 start-2 px-2 py-0.5 rounded bg-[#0F1B2D] text-white text-[10px] font-semibold">
                        Main
                      </span>
                    )}
                  </div>
                  <div className="p-2 flex items-center justify-between">
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => moveImage(i, -1)}
                        className="p-1 text-[#0F1B2D] hover:bg-white rounded"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveImage(i, 1)}
                        className="p-1 text-[#0F1B2D] hover:bg-white rounded"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setImages((prev) => prev.filter((_, idx) => idx !== i))
                      }
                      className="p-1 text-[#B3261E]"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Variants */}
        <section className="bg-white rounded-[12px] border border-[#E5E1D8] p-6 space-y-5">
          <h2 className="font-serif text-lg font-semibold text-[#0F1B2D]">
            Sizes, Colors &amp; Variant Stock
          </h2>

          <div className="space-y-2">
            <div className="text-xs font-medium text-[#6B7280]">Available Sizes</div>
            <div className="flex flex-wrap gap-2">
              {ALL_SIZES.map((sz) => {
                const checked = sizes.includes(sz);
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => toggleSize(sz)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold border ${
                      checked
                        ? 'bg-[#0F1B2D] text-white border-[#0F1B2D]'
                        : 'bg-white border-[#E5E1D8] text-[#1F2937]'
                    }`}
                  >
                    {sz}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-[#6B7280]">Colors</span>
              <button
                type="button"
                onClick={addColor}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#B8924A]"
              >
                <Plus className="w-3.5 h-3.5" /> Add Color
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {colors.map((c, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 p-2.5 rounded-lg border border-[#E5E1D8]"
                >
                  <input
                    type="color"
                    value={c.hex}
                    onChange={(e) =>
                      setColors((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, hex: e.target.value } : item
                        )
                      )
                    }
                    className="w-9 h-9 rounded cursor-pointer border-0 shrink-0"
                  />
                  <input
                    type="text"
                    value={c.name}
                    placeholder="Color (EN)"
                    onChange={(e) => renameColor(idx, e.target.value)}
                    className="flex-1 min-w-0 h-9 px-2.5 rounded border border-[#E5E1D8] text-xs"
                  />
                  <input
                    type="text"
                    dir="rtl"
                    value={c.nameUr}
                    placeholder="رنگ (اردو)"
                    onChange={(e) =>
                      setColors((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, nameUr: e.target.value } : item
                        )
                      )
                    }
                    className="w-28 h-9 px-2.5 rounded border border-[#E5E1D8] text-xs"
                  />
                  {colors.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeColor(idx)}
                      className="p-1.5 text-[#B3261E] shrink-0"
                      aria-label="Remove color"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Full Color × Size Stock Matrix */}
          <div className="space-y-2.5 pt-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-medium text-[#6B7280]">
                Stock Matrix (Every Color &amp; Size)
              </span>
              <span className="text-xs font-semibold text-[#0F1B2D] tabular-nums">
                Total Stock: {totalMatrixStock}
              </span>
            </div>

            {sizes.length === 0 ? (
              <p className="text-xs text-[#B3261E]">
                Select at least one size above to enter stock quantities.
              </p>
            ) : (
              <div className="overflow-x-auto rounded-lg border border-[#E5E1D8]">
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#F7F5F0] border-b border-[#E5E1D8] text-xs text-[#6B7280]">
                      <th className="py-2.5 px-3 text-start font-semibold text-[#0F1B2D] whitespace-nowrap">
                        Color
                      </th>
                      {sizes.map((sz) => (
                        <th
                          key={sz}
                          className="py-2.5 px-2 text-center font-semibold text-[#0F1B2D] whitespace-nowrap"
                        >
                          {sz}
                        </th>
                      ))}
                      <th className="py-2.5 px-3 text-end font-semibold text-[#0F1B2D] whitespace-nowrap">
                        Row Total
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E1D8]">
                    {colors.map((c, idx) => {
                      const rowTotal = sizes.reduce(
                        (s, sz) => s + getVariantStock(sz, c.name),
                        0
                      );
                      return (
                        <tr key={`${idx}-${c.name}`} className="hover:bg-[#F7F5F0]/40">
                          <td className="py-2.5 px-3 whitespace-nowrap">
                            <div className="flex items-center gap-2">
                              <span
                                className="w-3.5 h-3.5 rounded-full border border-[#E5E1D8] shrink-0"
                                style={{ backgroundColor: c.hex }}
                              />
                              <span className="text-xs font-semibold text-[#0F1B2D]">
                                {c.name || `Color ${idx + 1}`}
                              </span>
                            </div>
                          </td>
                          {sizes.map((sz) => (
                            <td key={sz} className="py-2 px-2 text-center">
                              <input
                                type="number"
                                min={0}
                                value={getVariantStock(sz, c.name)}
                                onChange={(e) =>
                                  updateVariantStock(
                                    sz,
                                    c.name,
                                    Number(e.target.value)
                                  )
                                }
                                aria-label={`${c.name} ${sz} stock`}
                                className="w-16 h-9 px-2 text-center rounded border border-[#E5E1D8] bg-white font-mono text-xs tabular-nums focus:outline-none focus:ring-2 focus:ring-[#B8924A]"
                              />
                            </td>
                          ))}
                          <td className="py-2.5 px-3 text-end font-mono text-xs font-semibold text-[#0F1B2D] tabular-nums">
                            {rowTotal}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>

        {/* Internal Markaz Reference & Status */}
        <section className="bg-white rounded-[12px] border border-[#E5E1D8] p-6 space-y-4">
          <h2 className="font-serif text-lg font-semibold text-[#0F1B2D]">
            Internal Markaz Info &amp; Visibility
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">
                Markaz Product Link (Admin Only)
              </label>
              <input
                type="url"
                value={markazUrl}
                onChange={(e) => setMarkazUrl(e.target.value)}
                placeholder="https://markaz.app/..."
                className="w-full h-12 px-4 rounded-lg border border-[#E5E1D8] text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">
                Internal Supplier Note (Admin Only)
              </label>
              <input
                type="text"
                value={markazNote}
                onChange={(e) => setMarkazNote(e.target.value)}
                className="w-full h-12 px-4 rounded-lg border border-[#E5E1D8] text-sm"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-6 pt-2 text-sm">
            {[
              { label: 'Active (Visible in Store)', state: active, set: setActive },
              { label: 'Featured', state: featured, set: setFeatured },
              { label: 'New Arrival', state: newArrival, set: setNewArrival },
              { label: 'Best Seller', state: bestSeller, set: setBestSeller },
            ].map((toggle) => (
              <label key={toggle.label} className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={toggle.state}
                  onChange={(e) => toggle.set(e.target.checked)}
                  className="w-4 h-4 accent-[#0F1B2D]"
                />
                <span>{toggle.label}</span>
              </label>
            ))}
          </div>
        </section>

        {/* Sticky Footer */}
        <div className="sticky bottom-16 lg:bottom-0 bg-white border-t border-[#E5E1D8] p-4 rounded-xl flex items-center justify-end gap-3 shadow-md">
          <Link
            to="/admin/products"
            className="min-h-[44px] inline-flex items-center px-6 rounded-lg border border-[#E5E1D8] text-sm font-medium text-[#1F2937]"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="min-h-[44px] px-7 rounded-lg bg-[#B8924A] text-[#0F1B2D] text-sm font-semibold hover:bg-[#c8a156] disabled:opacity-60"
          >
            {saving ? 'Saving...' : 'Save Product'}
          </button>
        </div>
      </form>
    </AdminLayout>
  );
}
