import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Edit2, Plus, Search, Trash2 } from 'lucide-react';
import { AdminLayout } from '../../components/AdminLayout';
import { ProductVisual } from '../../components/ProductVisual';
import { useStore } from '../../context/StoreContext';
import { formatPKR } from '../../i18n/translations';
import type { AdminProduct, Category } from '../../types';

export function AdminProductsPage() {
  const { adminToken, refreshPublicData } = useStore();
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [stockFilter, setStockFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState<AdminProduct | null>(null);

  const loadData = async () => {
    if (!adminToken) return;
    setLoading(true);
    try {
      const res = await fetch('/api/admin/bootstrap', {
        headers: { Authorization: `Bearer ${adminToken}` },
      });
      const data = await res.json();
      setProducts(data.products || []);
      setCategories(data.categories || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [adminToken]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      if (
        search.trim() &&
        !p.name.toLowerCase().includes(search.toLowerCase()) &&
        !p.categoryName.toLowerCase().includes(search.toLowerCase())
      ) {
        return false;
      }
      if (catFilter !== 'all' && p.categoryId !== catFilter) return false;
      if (statusFilter === 'active' && !p.active) return false;
      if (statusFilter === 'hidden' && p.active) return false;
      if (stockFilter === 'low' && p.totalStock > 10) return false;
      if (stockFilter === 'out' && p.totalStock > 0) return false;
      return true;
    });
  }, [products, search, catFilter, statusFilter, stockFilter]);

  const pageSize = 8;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const toggleActive = async (product: AdminProduct) => {
    if (!adminToken) return;
    await fetch(`/api/admin/products/${product.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ active: !product.active }),
    });
    setProducts((prev) =>
      prev.map((p) => (p.id === product.id ? { ...p, active: !p.active } : p))
    );
    refreshPublicData();
  };

  const confirmDelete = async () => {
    if (!adminToken || !deleteTarget) return;
    await fetch(`/api/admin/products/${deleteTarget.id}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    setProducts((prev) => prev.filter((p) => p.id !== deleteTarget.id));
    setDeleteTarget(null);
    refreshPublicData();
  };

  return (
    <AdminLayout title="Products">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-[#6B7280]">
            Manage Markaz wholesale cost, automatic selling price, and variant stock.
          </p>
          <Link
            to="/admin/products/new"
            className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 rounded-lg bg-[#B8924A] text-[#0F1B2D] font-semibold text-sm hover:bg-[#c8a156] whitespace-nowrap"
          >
            <Plus className="w-4 h-4" />
            <span>Add Product</span>
          </Link>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-[12px] border border-[#E5E1D8] p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#6B7280] absolute top-1/2 -translate-y-1/2 start-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search products..."
              className="w-full h-11 ps-9 pe-3 rounded-lg border border-[#E5E1D8] text-sm focus:outline-none focus:ring-2 focus:ring-[#B8924A]"
            />
          </div>

          <select
            value={catFilter}
            onChange={(e) => {
              setCatFilter(e.target.value);
              setPage(1);
            }}
            className="h-11 px-3 rounded-lg border border-[#E5E1D8] bg-white text-sm"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setPage(1);
            }}
            className="h-11 px-3 rounded-lg border border-[#E5E1D8] bg-white text-sm"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="hidden">Hidden</option>
          </select>

          <select
            value={stockFilter}
            onChange={(e) => {
              setStockFilter(e.target.value);
              setPage(1);
            }}
            className="h-11 px-3 rounded-lg border border-[#E5E1D8] bg-white text-sm"
          >
            <option value="all">All Stock Levels</option>
            <option value="low">Low Stock (&le; 10)</option>
            <option value="out">Out of Stock (0)</option>
          </select>
        </div>

        {/* Empty State */}
        {!loading && paginated.length === 0 ? (
          <div className="bg-white rounded-[12px] border border-[#E5E1D8] p-12 text-center space-y-3">
            <p className="text-sm font-medium text-[#1F2937]">
              No products match the selected filters.
            </p>
            <Link
              to="/admin/products/new"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0F1B2D] text-white text-xs font-semibold"
            >
              + Add Product
            </Link>
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden md:block bg-white rounded-[12px] border border-[#E5E1D8] overflow-x-auto">
              <table className="w-full text-sm text-start">
                <thead>
                  <tr className="border-b border-[#E5E1D8] text-xs text-[#6B7280] bg-[#F7F5F0]/60">
                    <th className="py-3 px-4 text-start font-medium">Product</th>
                    <th className="py-3 px-4 text-start font-medium">Category</th>
                    <th className="py-3 px-4 text-end font-medium">Markaz Price</th>
                    <th className="py-3 px-4 text-end font-medium">Selling Price</th>
                    <th className="py-3 px-4 text-end font-medium">Stock</th>
                    <th className="py-3 px-4 text-center font-medium">Active</th>
                    <th className="py-3 px-4 text-end font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E1D8]">
                  {paginated.map((p) => (
                    <tr key={p.id} className="hover:bg-[#F7F5F0]/40">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-10 rounded-lg overflow-hidden border border-[#E5E1D8] shrink-0">
                            <ProductVisual
                              src={p.images[0]}
                              visualKey={p.visualKey}
                              alt={p.name}
                            />
                          </div>
                          <div className="font-medium text-[#0F1B2D] max-w-[240px] truncate">
                            {p.name}
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-xs text-[#6B7280]">
                        {p.categoryName}
                      </td>
                      <td className="py-3 px-4 text-end font-mono text-xs text-[#6B7280] tabular-nums">
                        {formatPKR(p.markazPrice)}
                      </td>
                      <td className="py-3 px-4 text-end font-mono font-semibold text-[#0F1B2D] tabular-nums">
                        {formatPKR(p.sellingPrice)}
                      </td>
                      <td className="py-3 px-4 text-end tabular-nums">
                        <span
                          className={`text-xs font-semibold ${
                            p.totalStock <= 5 ? 'text-[#B3261E]' : 'text-[#2E7D5B]'
                          }`}
                        >
                          {p.totalStock}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <button
                          type="button"
                          onClick={() => toggleActive(p)}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-semibold ${
                            p.active
                              ? 'bg-[#2E7D5B]/15 text-[#2E7D5B]'
                              : 'bg-[#E5E1D8] text-[#6B7280]'
                          }`}
                        >
                          {p.active ? 'Active' : 'Hidden'}
                        </button>
                      </td>
                      <td className="py-3 px-4 text-end">
                        <div className="inline-flex items-center gap-2">
                          <Link
                            to={`/admin/products/${p.id}`}
                            className="p-2 rounded-lg text-[#0F1B2D] hover:bg-[#F7F5F0]"
                            aria-label="Edit"
                          >
                            <Edit2 className="w-4 h-4" strokeWidth={1.5} />
                          </Link>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(p)}
                            className="p-2 rounded-lg text-[#B3261E] hover:bg-[#B3261E]/10"
                            aria-label="Delete"
                          >
                            <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-3">
              {paginated.map((p) => (
                <div
                  key={p.id}
                  className="bg-white rounded-[12px] border border-[#E5E1D8] p-4 space-y-3"
                >
                  <div className="flex gap-3 items-center">
                    <div className="w-16 h-14 rounded-lg overflow-hidden border border-[#E5E1D8] shrink-0">
                      <ProductVisual
                        src={p.images[0]}
                        visualKey={p.visualKey}
                        alt={p.name}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="font-semibold text-sm text-[#0F1B2D] truncate">
                        {p.name}
                      </div>
                      <div className="text-xs text-[#6B7280]">{p.categoryName}</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-xs pt-2 border-t border-[#E5E1D8] tabular-nums">
                    <div>
                      <span className="text-[#6B7280] block">Markaz</span>
                      <span className="font-mono font-medium">
                        {formatPKR(p.markazPrice)}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#6B7280] block">Selling</span>
                      <span className="font-mono font-semibold text-[#0F1B2D]">
                        {formatPKR(p.sellingPrice)}
                      </span>
                    </div>
                    <div>
                      <span className="text-[#6B7280] block">Stock</span>
                      <span className="font-semibold">{p.totalStock}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <button
                      type="button"
                      onClick={() => toggleActive(p)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        p.active
                          ? 'bg-[#2E7D5B]/15 text-[#2E7D5B]'
                          : 'bg-[#E5E1D8] text-[#6B7280]'
                      }`}
                    >
                      {p.active ? 'Active' : 'Hidden'}
                    </button>
                    <div className="flex items-center gap-2">
                      <Link
                        to={`/admin/products/${p.id}`}
                        className="px-3 py-1.5 rounded-lg border border-[#E5E1D8] text-xs font-medium"
                      >
                        Edit
                      </Link>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(p)}
                        className="px-3 py-1.5 rounded-lg border border-[#B3261E]/30 text-xs font-medium text-[#B3261E]"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between text-xs text-[#6B7280]">
                <span>
                  Page {page} of {totalPages}
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={page === 1}
                    onClick={() => setPage((p) => p - 1)}
                    className="px-3 py-1.5 rounded-lg border border-[#E5E1D8] bg-white disabled:opacity-40"
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    disabled={page === totalPages}
                    onClick={() => setPage((p) => p + 1)}
                    className="px-3 py-1.5 rounded-lg border border-[#E5E1D8] bg-white disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1B2D]/60 p-4">
          <div className="w-full max-w-md bg-white rounded-[16px] border border-[#E5E1D8] p-6 space-y-4">
            <h3 className="font-serif text-xl font-semibold text-[#0F1B2D]">
              Delete Product?
            </h3>
            <p className="text-sm text-[#6B7280]">
              Are you sure you want to delete{' '}
              <strong className="text-[#1F2937]">{deleteTarget.name}</strong>? This
              action cannot be undone.
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="min-h-[44px] px-5 rounded-lg border border-[#E5E1D8] text-sm font-medium"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="min-h-[44px] px-5 rounded-lg bg-[#B3261E] text-white text-sm font-semibold"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
