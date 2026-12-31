import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  MessageCircle,
  Phone,
  Printer,
} from 'lucide-react';
import { AdminLayout } from '../../components/AdminLayout';
import { ProductVisual } from '../../components/ProductVisual';
import { useStore } from '../../context/StoreContext';
import { formatPKR } from '../../i18n/translations';
import type { AdminOrder, OrderStatus } from '../../types';

const STATUS_OPTIONS: OrderStatus[] = [
  'Pending',
  'Confirmed',
  'Ordered on Markaz',
  'Shipped',
  'Delivered',
  'Cancelled',
  'Returned',
];

export function AdminOrderDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { adminToken } = useStore();

  const [order, setOrder] = useState<AdminOrder | null>(null);
  const [status, setStatus] = useState<OrderStatus>('Pending');
  const [courierTrackingNumber, setCourierTrackingNumber] = useState('');
  const [courierNote, setCourierNote] = useState('');
  const [markazPlaced, setMarkazPlaced] = useState(false);
  const [markazOrderNumber, setMarkazOrderNumber] = useState('');
  const [internalNotes, setInternalNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!adminToken || !id) return;
    fetch('/api/admin/bootstrap', {
      headers: { Authorization: `Bearer ${adminToken}` },
    })
      .then((r) => r.json())
      .then((data) => {
        const found = (data.orders || []).find((o: AdminOrder) => o.id === id);
        if (found) {
          setOrder(found);
          setStatus(found.status);
          setCourierTrackingNumber(found.courierTrackingNumber || '');
          setCourierNote(found.courierNote || '');
          setMarkazPlaced(found.markazPlaced);
          setMarkazOrderNumber(found.markazOrderNumber || '');
          setInternalNotes(found.internalNotes || '');
        }
      });
  }, [adminToken, id]);

  const updateOrder = async (patch: Record<string, unknown>, message: string) => {
    if (!adminToken || !order) return;
    setSaving(true);
    setSavedMsg(null);
    try {
      const res = await fetch(`/api/admin/orders/${order.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify(patch),
      });
      const data = await res.json();
      if (res.ok && data.order) {
        setOrder(data.order);
        setSavedMsg(message);
      }
    } finally {
      setSaving(false);
    }
  };

  if (!order) {
    return (
      <AdminLayout title="Order Detail">
        <div className="p-10 text-center text-sm text-[#6B7280]">
          Loading order details...
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title={`Order ${order.orderNumber}`}>
      <div className="space-y-6">
        {/* Top Action Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white rounded-[12px] border border-[#E5E1D8] p-5 no-print">
          <div className="flex items-center gap-3">
            <Link
              to="/admin/orders"
              className="p-2 rounded-lg border border-[#E5E1D8] text-[#0F1B2D] hover:bg-[#F7F5F0]"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-lg font-bold text-[#0F1B2D]">
                  {order.orderNumber}
                </span>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#0F1B2D] text-white">
                  {order.status}
                </span>
              </div>
              <div className="text-xs text-[#6B7280] mt-0.5">
                Placed {new Date(order.createdAt).toLocaleString('en-PK')}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as OrderStatus)}
              className="h-10 px-3 rounded-lg border border-[#E5E1D8] bg-white text-sm"
            >
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>

            <button
              type="button"
              disabled={saving}
              onClick={() =>
                updateOrder(
                  { status, courierTrackingNumber, courierNote },
                  'Order status updated'
                )
              }
              className="h-10 px-4 rounded-lg bg-[#B8924A] text-[#0F1B2D] text-xs font-semibold hover:bg-[#c8a156]"
            >
              Update Status
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="h-10 inline-flex items-center gap-1.5 px-4 rounded-lg border border-[#E5E1D8] text-xs font-semibold text-[#0F1B2D]"
            >
              <Printer className="w-4 h-4" />
              <span>Print Order</span>
            </button>
          </div>
        </div>

        {savedMsg && (
          <div className="p-3.5 rounded-lg bg-[#2E7D5B]/10 border border-[#2E7D5B]/30 text-xs font-semibold text-[#2E7D5B]">
            {savedMsg}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left: Items & Timeline */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white rounded-[12px] border border-[#E5E1D8] overflow-hidden">
              <div className="px-6 py-4 border-b border-[#E5E1D8]">
                <h2 className="font-serif text-lg font-semibold text-[#0F1B2D]">
                  Order Items &amp; Margin Breakdown
                </h2>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm text-start">
                  <thead>
                    <tr className="border-b border-[#E5E1D8] text-xs text-[#6B7280] bg-[#F7F5F0]/60">
                      <th className="py-3 px-4 text-start font-medium">Item</th>
                      <th className="py-3 px-4 text-center font-medium">Qty</th>
                      <th className="py-3 px-4 text-end font-medium">Markaz Price</th>
                      <th className="py-3 px-4 text-end font-medium">Selling Price</th>
                      <th className="py-3 px-4 text-end font-medium">Line Total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E1D8]">
                    {order.items.map((item, idx) => (
                      <tr key={idx}>
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-10 rounded-lg overflow-hidden border border-[#E5E1D8] shrink-0">
                              <ProductVisual
                                src={item.image}
                                visualKey={item.visualKey}
                                alt={item.name}
                              />
                            </div>
                            <div>
                              <div className="font-medium text-[#0F1B2D]">
                                {item.name}
                              </div>
                              <div className="text-xs text-[#6B7280]">
                                {item.size} · {item.color}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 text-center tabular-nums">
                          {item.quantity}
                        </td>
                        <td className="py-3 px-4 text-end font-mono text-xs text-[#6B7280] tabular-nums">
                          {formatPKR(item.markazPrice)}
                        </td>
                        <td className="py-3 px-4 text-end font-mono text-xs text-[#0F1B2D] tabular-nums">
                          {formatPKR(item.sellingPrice)}
                        </td>
                        <td className="py-3 px-4 text-end font-mono font-semibold text-[#0F1B2D] tabular-nums">
                          {formatPKR(item.sellingPrice * item.quantity)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="p-6 bg-[#F7F5F0]/50 border-t border-[#E5E1D8] space-y-2 text-sm tabular-nums max-w-xs ms-auto">
                <div className="flex justify-between text-[#6B7280]">
                  <span>Subtotal</span>
                  <span>{formatPKR(order.subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#6B7280]">
                  <span>Delivery</span>
                  <span>{formatPKR(order.deliveryCharges)}</span>
                </div>
                <div className="flex justify-between font-bold text-[#0F1B2D] pt-2 border-t border-[#E5E1D8]">
                  <span>Total</span>
                  <span>{formatPKR(order.total)}</span>
                </div>
                <div className="flex justify-between font-semibold text-[#2E7D5B] pt-1">
                  <span>Estimated Profit</span>
                  <span>{formatPKR(order.estimatedProfit)}</span>
                </div>
              </div>
            </div>

            {/* Status History Timeline */}
            <div className="bg-white rounded-[12px] border border-[#E5E1D8] p-6 space-y-4">
              <h2 className="font-serif text-lg font-semibold text-[#0F1B2D]">
                Status History
              </h2>
              <div className="space-y-3">
                {order.timeline.map((entry, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm">
                    <CheckCircle2
                      className="w-4 h-4 text-[#2E7D5B] mt-0.5 shrink-0"
                      strokeWidth={1.75}
                    />
                    <div>
                      <div className="font-semibold text-[#0F1B2D]">
                        {entry.status}
                      </div>
                      <div className="text-xs text-[#6B7280]">
                        {new Date(entry.timestamp).toLocaleString('en-PK')}
                        {entry.note ? ` — ${entry.note}` : ''}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Customer, Payment, Markaz Fulfilment */}
          <div className="lg:col-span-4 space-y-6">
            {/* Customer Card */}
            <div className="bg-white rounded-[12px] border border-[#E5E1D8] p-5 space-y-3">
              <h3 className="text-sm font-semibold text-[#0F1B2D] uppercase tracking-wider">
                Customer Details
              </h3>
              <div className="text-sm font-semibold text-[#1F2937]">
                {order.customerName}
              </div>
              <div className="text-xs text-[#6B7280] leading-relaxed">
                {order.address}, {order.city}
              </div>
              {order.notes && (
                <div className="text-xs p-2.5 rounded-lg bg-[#F7F5F0] text-[#1F2937]">
                  Note: {order.notes}
                </div>
              )}
              <div className="flex gap-2 pt-2 no-print">
                <a
                  href={`tel:${order.phone}`}
                  className="flex-1 h-10 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E5E1D8] text-xs font-semibold text-[#0F1B2D]"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{order.phone}</span>
                </a>
                <a
                  href={`https://wa.me/${order.phone.replace(/\D/g, '').replace(/^0/, '92')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="h-10 px-3 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#2E7D5B] text-white text-xs font-semibold"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Payment Card */}
            <div className="bg-white rounded-[12px] border border-[#E5E1D8] p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#0F1B2D] uppercase tracking-wider">
                  Payment
                </h3>
                <span
                  className={`text-xs font-semibold ${
                    order.paymentStatus === 'Paid'
                      ? 'text-[#2E7D5B]'
                      : 'text-[#C77D0A]'
                  }`}
                >
                  {order.paymentStatus}
                </span>
              </div>
              <div className="text-sm font-medium">{order.paymentMethod}</div>
              {order.easypaisaTxnId && (
                <div className="text-xs text-[#6B7280]">
                  Transaction ID:{' '}
                  <span className="font-mono font-semibold text-[#0F1B2D]">
                    {order.easypaisaTxnId}
                  </span>
                </div>
              )}
              {order.easypaisaScreenshot && (
                <img
                  src={order.easypaisaScreenshot}
                  alt="Easypaisa payment receipt"
                  className="w-full max-h-48 object-contain rounded-lg border border-[#E5E1D8]"
                />
              )}
              {order.paymentStatus !== 'Paid' && (
                <button
                  type="button"
                  disabled={saving}
                  onClick={() =>
                    updateOrder({ paymentStatus: 'Paid' }, 'Marked as Paid')
                  }
                  className="w-full h-10 rounded-lg bg-[#2E7D5B] text-white text-xs font-semibold hover:bg-[#25664a] no-print"
                >
                  Mark as Paid
                </button>
              )}
            </div>

            {/* Markaz Fulfilment Card */}
            <div className="bg-white rounded-[12px] border border-[#E5E1D8] p-5 space-y-3 no-print">
              <h3 className="text-sm font-semibold text-[#0F1B2D] uppercase tracking-wider">
                Markaz Fulfilment (Admin Only)
              </h3>
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={markazPlaced}
                  onChange={(e) => setMarkazPlaced(e.target.checked)}
                  className="w-4 h-4 accent-[#0F1B2D]"
                />
                <span>Order placed on Markaz</span>
              </label>

              <div>
                <label className="block text-xs font-medium text-[#6B7280] mb-1">
                  Markaz Order ID (Admin Only — Never shown to customer)
                </label>
                <input
                  type="text"
                  value={markazOrderNumber}
                  onChange={(e) => setMarkazOrderNumber(e.target.value)}
                  placeholder="MKZ-..."
                  className="w-full h-10 px-3 rounded-lg border border-[#E5E1D8] font-mono text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#6B7280] mb-1">
                  Courier Tracking Number (Visible in Track Order)
                </label>
                <input
                  type="text"
                  value={courierTrackingNumber}
                  onChange={(e) => setCourierTrackingNumber(e.target.value)}
                  placeholder="e.g., LEP-884120 or TCS-..."
                  className="w-full h-10 px-3 rounded-lg border border-[#E5E1D8] font-mono text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#6B7280] mb-1">
                  Public Courier Note (Visible in Track Order)
                </label>
                <input
                  type="text"
                  value={courierNote}
                  onChange={(e) => setCourierNote(e.target.value)}
                  placeholder="e.g., Leopards Courier — In transit"
                  className="w-full h-10 px-3 rounded-lg border border-[#E5E1D8] text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#6B7280] mb-1">
                  Internal Notes (Admin Only)
                </label>
                <textarea
                  rows={2}
                  value={internalNotes}
                  onChange={(e) => setInternalNotes(e.target.value)}
                  className="w-full p-2.5 rounded-lg border border-[#E5E1D8] text-xs"
                />
              </div>

              <button
                type="button"
                disabled={saving}
                onClick={() =>
                  updateOrder(
                    {
                      markazPlaced,
                      markazOrderNumber,
                      courierTrackingNumber,
                      courierNote,
                      internalNotes,
                    },
                    'Fulfilment details saved'
                  )
                }
                className="w-full h-10 rounded-lg bg-[#0F1B2D] text-white text-xs font-semibold"
              >
                Save Fulfilment Info
              </button>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
