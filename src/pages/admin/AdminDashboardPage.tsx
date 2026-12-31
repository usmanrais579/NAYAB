import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import { AdminLayout } from '../../components/AdminLayout';
import { useStore } from '../../context/StoreContext';
import { formatPKR } from '../../i18n/translations';
import type { DashboardAnalytics } from '../../types';

export function AdminDashboardPage() {
  const { adminToken } = useStore();
  const [range, setRange] = useState<'today' | '7d' | '30d'>('30d');
  const [data, setData] = useState<DashboardAnalytics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!adminToken) return;
    setLoading(true);
    fetch(`/api/admin/analytics?range=${range}`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    })
      .then((r) => r.json())
      .then((d) => setData(d))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [adminToken, range]);

  const maxSales = Math.max(
    1,
    ...(data?.salesSeries.map((s) => s.sales) || [1])
  );
  const maxOrderCount = Math.max(
    1,
    ...(data?.ordersByStatus.map((s) => s.count) || [1])
  );

  // Build SVG polyline points for Sales Over Time
  const chartPoints =
    data?.salesSeries
      .map((pt, idx) => {
        const x =
          data.salesSeries.length > 1
            ? (idx / (data.salesSeries.length - 1)) * 460 + 20
            : 250;
        const y = 130 - (pt.sales / maxSales) * 100;
        return `${x},${y}`;
      })
      .join(' ') || '';

  return (
    <AdminLayout title="Dashboard">
      <div className="space-y-6">
        {/* Welcome + Date Filter */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#0F1B2D]">
              Welcome back
            </h2>
            <p className="text-xs text-[#6B7280] mt-0.5">
              Store revenue, Markaz profit margins, and fulfilment overview
            </p>
          </div>

          <div className="inline-flex items-center p-1 bg-white border border-[#E5E1D8] rounded-lg">
            {[
              { key: 'today' as const, label: 'Today' },
              { key: '7d' as const, label: '7 Days' },
              { key: '30d' as const, label: '30 Days' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setRange(tab.key)}
                className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  range === tab.key
                    ? 'bg-[#0F1B2D] text-white'
                    : 'text-[#6B7280] hover:text-[#0F1B2D]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Orders', value: String(data?.totalOrders ?? 0) },
            { label: 'Pending Orders', value: String(data?.pendingOrders ?? 0) },
            {
              label: 'Total Sales',
              value: formatPKR(data?.totalSales ?? 0),
            },
            {
              label: 'Estimated Profit',
              value: formatPKR(data?.estimatedProfit ?? 0),
              highlight: true,
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-[12px] border border-[#E5E1D8] p-5 space-y-1.5"
            >
              <div className="text-xs font-medium text-[#6B7280]">
                {stat.label}
              </div>
              <div
                className={`text-2xl font-bold tabular-nums ${
                  stat.highlight ? 'text-[#2E7D5B]' : 'text-[#0F1B2D]'
                }`}
              >
                {loading ? '—' : stat.value}
              </div>
            </div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Sales Over Time Line Chart */}
          <div className="lg:col-span-7 bg-white rounded-[12px] border border-[#E5E1D8] p-6 space-y-4">
            <h3 className="text-sm font-semibold text-[#0F1B2D]">
              Sales Over Time
            </h3>
            <div className="w-full overflow-x-auto">
              <svg viewBox="0 0 500 165" className="w-full h-44">
                <line x1="20" y1="30" x2="480" y2="30" stroke="#E5E1D8" strokeDasharray="3 3" />
                <line x1="20" y1="80" x2="480" y2="80" stroke="#E5E1D8" strokeDasharray="3 3" />
                <line x1="20" y1="130" x2="480" y2="130" stroke="#E5E1D8" />
                {chartPoints && (
                  <polyline
                    fill="none"
                    stroke="#0F1B2D"
                    strokeWidth="2.5"
                    points={chartPoints}
                  />
                )}
                {data?.salesSeries.map((pt, idx) => {
                  const x =
                    data.salesSeries.length > 1
                      ? (idx / (data.salesSeries.length - 1)) * 460 + 20
                      : 250;
                  const y = 130 - (pt.sales / maxSales) * 100;
                  return (
                    <g key={pt.label}>
                      <circle cx={x} cy={y} r="4" fill="#B8924A" stroke="#0F1B2D" strokeWidth="1.5" />
                      <text
                        x={x}
                        y="152"
                        textAnchor="middle"
                        fontSize="10"
                        fill="#6B7280"
                      >
                        {pt.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Orders by Status Bar Chart */}
          <div className="lg:col-span-5 bg-white rounded-[12px] border border-[#E5E1D8] p-6 space-y-4">
            <h3 className="text-sm font-semibold text-[#0F1B2D]">
              Orders by Status
            </h3>
            <div className="space-y-3">
              {data?.ordersByStatus.map((row) => {
                const pct = Math.round((row.count / maxOrderCount) * 100);
                return (
                  <div key={row.status} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-[#1F2937] font-medium">
                        {row.status}
                      </span>
                      <span className="font-mono font-semibold text-[#0F1B2D] tabular-nums">
                        {row.count}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-[#F7F5F0] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#B8924A]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Row: Recent Orders + Top Products & Low Stock */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 bg-white rounded-[12px] border border-[#E5E1D8] overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E5E1D8] flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#0F1B2D]">
                Recent Orders
              </h3>
              <Link
                to="/admin/orders"
                className="text-xs font-semibold text-[#B8924A] inline-flex items-center gap-1 hover:underline"
              >
                <span>View All</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-start">
                <thead>
                  <tr className="border-b border-[#E5E1D8] text-xs text-[#6B7280] bg-[#F7F5F0]/60">
                    <th className="py-3 px-4 text-start font-medium">Order No.</th>
                    <th className="py-3 px-4 text-start font-medium">Customer</th>
                    <th className="py-3 px-4 text-end font-medium">Total</th>
                    <th className="py-3 px-4 text-start font-medium">Status</th>
                    <th className="py-3 px-4 text-end font-medium">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E1D8]">
                  {data?.recentOrders.map((ord) => (
                    <tr key={ord.id} className="hover:bg-[#F7F5F0]/50">
                      <td className="py-3 px-4 font-mono font-semibold text-[#0F1B2D]">
                        <Link to={`/admin/orders/${ord.id}`} className="hover:underline">
                          {ord.orderNumber}
                        </Link>
                      </td>
                      <td className="py-3 px-4">{ord.customerName}</td>
                      <td className="py-3 px-4 text-end font-medium tabular-nums">
                        {formatPKR(ord.total)}
                      </td>
                      <td className="py-3 px-4">
                        <span className="text-xs font-medium text-[#0F1B2D]">
                          {ord.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-end text-xs text-[#6B7280] tabular-nums">
                        {new Date(ord.createdAt).toLocaleDateString('en-PK', {
                          month: 'short',
                          day: 'numeric',
                        })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            {/* Top Selling Products */}
            <div className="bg-white rounded-[12px] border border-[#E5E1D8] p-5 space-y-3">
              <h3 className="text-sm font-semibold text-[#0F1B2D]">
                Top Selling Products
              </h3>
              <div className="divide-y divide-[#E5E1D8]">
                {data?.topProducts.map((tp) => (
                  <div
                    key={tp.id}
                    className="py-2.5 flex items-center justify-between gap-2 text-xs"
                  >
                    <div className="truncate font-medium text-[#1F2937]">
                      {tp.name}
                    </div>
                    <div className="shrink-0 font-mono font-semibold text-[#0F1B2D] tabular-nums">
                      {tp.unitsSold} sold
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Low Stock Alert */}
            <div className="bg-white rounded-[12px] border border-[#C77D0A]/40 p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#C77D0A]">
                <AlertTriangle className="w-4 h-4" strokeWidth={1.5} />
                <span>Low Stock Alerts</span>
              </div>
              {data?.lowStockProducts.length === 0 ? (
                <p className="text-xs text-[#6B7280]">All items well stocked.</p>
              ) : (
                <div className="space-y-2">
                  {data?.lowStockProducts.map((item) => (
                    <Link
                      key={item.id}
                      to={`/admin/products/${item.id}`}
                      className="flex items-center justify-between text-xs hover:text-[#B8924A]"
                    >
                      <span className="truncate font-medium text-[#1F2937]">
                        {item.name}
                      </span>
                      <span className="font-mono font-semibold text-[#B3261E] shrink-0 tabular-nums">
                        {item.totalStock} left
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
