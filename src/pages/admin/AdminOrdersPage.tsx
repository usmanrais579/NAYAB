import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Download, Eye, Search } from 'lucide-react';
import { AdminLayout } from '../../components/AdminLayout';
import { useStore } from '../../context/StoreContext';
import { formatPKR } from '../../i18n/translations';
import type { AdminOrder, OrderStatus } from '../../types';

const STATUS_TABS: ('All' | OrderStatus)[] = [
  'All',
  'Pending',
  'Confirmed',
  'Ordered on Markaz',
  'Shipped',
  'Delivered',
  'Cancelled',
  'Returned',
];

export function AdminOrdersPage() {
  const { adminToken } = useStore();
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusTab, setStatusTab] = useState<'All' | OrderStatus>('All');
  const [search, setSearch] = useState('');
  const [dateFilter, setDateFilter] = useState<'all' | '7d' | '30d'>('all');

  useEffect(() => {
    if (!adminToken) return;
    setLoading(true);
    fetch('/api/admin/bootstrap', {
      headers: { Authorization: `Bearer ${adminToken}` },
    })
      .then((r) => r.json())
      .then((d) => setOrders(d.orders || []))
      .finally(() => setLoading(false));
  }, [adminToken]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { All: orders.length };
    STATUS_TABS.slice(1).forEach((st) => {
      map[st] = orders.filter((o) => o.status === st).length;
    });
    return map;
  }, [orders]);

  const filtered = useMemo(() => {
    const now = Date.now();
    return orders.filter((o) => {
      if (statusTab !== 'All' && o.status !== statusTab) return false;
      if (dateFilter === '7d' && now - new Date(o.createdAt).getTime() > 7 * 86400000) {
        return false;
      }
      if (dateFilter === '30d' && now - new Date(o.createdAt).getTime() > 30 * 86400000) {
        return false;
      }
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          o.orderNumber.toLowerCase().includes(q) ||
          o.customerName.toLowerCase().includes(q) ||
          o.phone.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [orders, statusTab, search, dateFilter]);

  const exportCsv = () => {
    const headers = [
      'Order Number',
      'Customer',
      'Phone',
      'City',
      'Total PKR',
      'Profit PKR',
      'Payment Method',
      'Payment Status',
      'Order Status',
      'Date',
    ];
    const rows = filtered.map((o) => [
      o.orderNumber,
      `"${o.customerName.replace(/"/g, '""')}"`,
      o.phone,
      o.city,
      o.total,
      o.estimatedProfit,
      o.paymentMethod,
      o.paymentStatus,
      o.status,
      new Date(o.createdAt).toISOString().slice(0, 10),
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `nayab-orders-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AdminLayout title="Orders">
      <div className="space-y-6">
        {/* Search & Date & Export */}
        <div className="flex flex-col md:flex-row gap-3 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#6B7280] absolute top-1/2 -translate-y-1/2 start-3" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search order no., customer name, or phone..."
              className="w-full h-11 ps-9 pe-4 rounded-lg border border-[#E5E1D8] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#B8924A]"
            />
          </div>

          <div className="flex items-center gap-3">
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value as 'all' | '7d' | '30d')}
              className="h-11 px-3.5 rounded-lg border border-[#E5E1D8] bg-white text-sm"
            >
              <option value="all">All Dates</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
            </select>

            <button
              type="button"
              onClick={exportCsv}
              className="h-11 inline-flex items-center gap-2 px-4 rounded-lg border border-[#0F1B2D] bg-white text-[#0F1B2D] text-xs font-semibold hover:bg-[#0F1B2D] hover:text-white transition-colors whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>

        {/* Status Tabs with Counts */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusTab(tab)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                statusTab === tab
                  ? 'bg-[#0F1B2D] text-white'
                  : 'bg-white border border-[#E5E1D8] text-[#1F2937] hover:border-[#0F1B2D]'
              }`}
            >
              {tab} ({counts[tab] ?? 0})
            </button>
          ))}
        </div>

        {loading ? (
          <div className="h-64 bg-white rounded-[12px] border border-[#E5E1D8] animate-pulse" />
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-[12px] border border-[#E5E1D8] p-12 text-center text-sm text-[#6B7280]">
            No orders found for this filter.
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden md:block bg-white rounded-[12px] border border-[#E5E1D8] overflow-x-auto">
              <table className="w-full text-sm text-start">
                <thead>
                  <tr className="border-b border-[#E5E1D8] text-xs text-[#6B7280] bg-[#F7F5F0]/60">
                    <th className="py-3 px-4 text-start font-medium">Order No.</th>
                    <th className="py-3 px-4 text-start font-medium">Customer</th>
                    <th className="py-3 px-4 text-start font-medium">Phone / City</th>
                    <th className="py-3 px-4 text-end font-medium">Total</th>
                    <th className="py-3 px-4 text-start font-medium">Payment</th>
                    <th className="py-3 px-4 text-start font-medium">Status</th>
                    <th className="py-3 px-4 text-end font-medium">Date</th>
                    <th className="py-3 px-4 text-end font-medium">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E1D8]">
                  {filtered.map((o) => (
                    <tr key={o.id} className="hover:bg-[#F7F5F0]/40">
                      <td className="py-3 px-4 font-mono font-semibold text-[#0F1B2D]">
                        {o.orderNumber}
                      </td>
                      <td className="py-3 px-4 font-medium">{o.customerName}</td>
                      <td className="py-3 px-4 text-xs text-[#6B7280]">
                        <div className="font-mono">{o.phone}</div>
                        <div>{o.city}</div>
                      </td>
                      <td className="py-3 px-4 text-end font-mono font-semibold text-[#0F1B2D] tabular-nums">
                        {formatPKR(o.total)}
                      </td>
                      <td className="py-3 px-4 text-xs">
                        <div className="font-medium text-[#1F2937]">{o.paymentMethod}</div>
                        <div
                          className={`font-semibold ${
                            o.paymentStatus === 'Paid'
                              ? 'text-[#2E7D5B]'
                              : o.paymentStatus === 'Verifying'
                              ? 'text-[#C77D0A]'
                              : 'text-[#6B7280]'
                          }`}
                        >
                          {o.paymentStatus}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-xs font-semibold text-[#0F1B2D]">
                        {o.status}
                      </td>
                      <td className="py-3 px-4 text-end text-xs text-[#6B7280] tabular-nums">
                        {new Date(o.createdAt).toLocaleDateString('en-PK', {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </td>
                      <td className="py-3 px-4 text-end">
                        <Link
                          to={`/admin/orders/${o.id}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E5E1D8] text-xs font-semibold text-[#0F1B2D] hover:border-[#B8924A]"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View</span>
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-3">
              {filtered.map((o) => (
                <div
                  key={o.id}
                  className="bg-white rounded-[12px] border border-[#E5E1D8] p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-sm text-[#0F1B2D]">
                      {o.orderNumber}
                    </span>
                    <span className="text-xs font-semibold text-[#0F1B2D]">
                      {o.status}
                    </span>
                  </div>
                  <div className="text-sm font-medium">{o.customerName}</div>
                  <div className="text-xs text-[#6B7280]">
                    {o.phone} · {o.city}
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-[#E5E1D8]">
                    <div className="tabular-nums">
                      <span className="font-mono font-semibold text-sm text-[#0F1B2D]">
                        {formatPKR(o.total)}
                      </span>
                      <span className="text-xs text-[#6B7280] ms-2">
                        {o.paymentMethod} ({o.paymentStatus})
                      </span>
                    </div>
                    <Link
                      to={`/admin/orders/${o.id}`}
                      className="px-3.5 py-1.5 rounded-lg bg-[#0F1B2D] text-white text-xs font-semibold"
                    >
                      View
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </AdminLayout>
  );
}
