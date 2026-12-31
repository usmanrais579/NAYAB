import React, { useEffect, useState } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import { useStore } from '../../context/StoreContext';
import type { AdminStoreSettings } from '../../types';

export function AdminSettingsPage() {
  const { adminToken, refreshPublicData } = useStore();
  const [settings, setSettings] = useState<AdminStoreSettings | null>(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [pwMsg, setPwMsg] = useState<{ text: string; isError: boolean } | null>(null);
  const [managedByEnv, setManagedByEnv] = useState(false);

  useEffect(() => {
    if (!adminToken) return;
    fetch('/api/admin/bootstrap', {
      headers: { Authorization: `Bearer ${adminToken}` },
    })
      .then((r) => r.json())
      .then((d) => setSettings(d.settings));
    fetch('/api/admin/auth/status')
      .then((r) => r.json())
      .then((d) => setManagedByEnv(Boolean(d.managedByEnv)))
      .catch(() => {});
  }, [adminToken]);

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken || !settings) return;
    setSaving(true);
    setToast(null);
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify(settings),
      });
      if (res.ok) {
        setToast('Store settings saved successfully.');
        refreshPublicData();
      }
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminToken) return;
    setPwMsg(null);
    const res = await fetch('/api/admin/auth/change-password', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ currentPassword, newPassword }),
    });
    const data = await res.json();
    if (!res.ok) {
      setPwMsg({ text: data.error || 'Could not update password.', isError: true });
    } else {
      setPwMsg({ text: 'Admin password updated successfully.', isError: false });
      setCurrentPassword('');
      setNewPassword('');
    }
  };

  if (!settings) {
    return (
      <AdminLayout title="Settings">
        <div className="p-8 text-sm text-[#6B7280]">Loading settings...</div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title="Settings">
      <div className="space-y-6 max-w-4xl">
        {toast && (
          <div className="p-4 rounded-xl bg-[#2E7D5B]/10 border border-[#2E7D5B]/30 text-sm font-semibold text-[#2E7D5B]">
            {toast}
          </div>
        )}

        <form onSubmit={handleSaveSettings} className="space-y-6">
          {/* Pricing Section */}
          <section className="bg-white rounded-[12px] border border-[#E5E1D8] p-6 space-y-4">
            <h2 className="font-serif text-lg font-semibold text-[#0F1B2D]">
              Pricing &amp; Delivery Charges
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium mb-1">
                  Default Markup (PKR)
                </label>
                <input
                  type="number"
                  min={0}
                  value={settings.defaultMarkup}
                  onChange={(e) =>
                    setSettings({ ...settings, defaultMarkup: Number(e.target.value) })
                  }
                  className="w-full h-11 px-3.5 rounded-lg border border-[#E5E1D8] font-mono text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">
                  Delivery Charges (PKR)
                </label>
                <input
                  type="number"
                  min={0}
                  value={settings.deliveryCharges}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      deliveryCharges: Number(e.target.value),
                    })
                  }
                  className="w-full h-11 px-3.5 rounded-lg border border-[#E5E1D8] font-mono text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">
                  Free Delivery Minimum (PKR)
                </label>
                <input
                  type="number"
                  min={0}
                  value={settings.freeDeliveryMinimum}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      freeDeliveryMinimum: Number(e.target.value),
                    })
                  }
                  className="w-full h-11 px-3.5 rounded-lg border border-[#E5E1D8] font-mono text-sm"
                />
              </div>
            </div>
          </section>

          {/* Payments Section */}
          <section className="bg-white rounded-[12px] border border-[#E5E1D8] p-6 space-y-4">
            <h2 className="font-serif text-lg font-semibold text-[#0F1B2D]">
              Payment Methods
            </h2>
            <div className="flex flex-wrap gap-6 text-sm">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.codEnabled}
                  onChange={(e) =>
                    setSettings({ ...settings, codEnabled: e.target.checked })
                  }
                  className="w-4 h-4 accent-[#0F1B2D]"
                />
                <span>Enable Cash on Delivery (COD)</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.easypaisaEnabled}
                  onChange={(e) =>
                    setSettings({ ...settings, easypaisaEnabled: e.target.checked })
                  }
                  className="w-4 h-4 accent-[#0F1B2D]"
                />
                <span>Enable Easypaisa</span>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium mb-1">
                  Easypaisa Account Title
                </label>
                <input
                  type="text"
                  value={settings.easypaisaTitle}
                  onChange={(e) =>
                    setSettings({ ...settings, easypaisaTitle: e.target.value })
                  }
                  className="w-full h-11 px-3.5 rounded-lg border border-[#E5E1D8] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">
                  Easypaisa Number
                </label>
                <input
                  type="text"
                  value={settings.easypaisaNumber}
                  onChange={(e) =>
                    setSettings({ ...settings, easypaisaNumber: e.target.value })
                  }
                  className="w-full h-11 px-3.5 rounded-lg border border-[#E5E1D8] font-mono text-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">
                Easypaisa Instructions (English)
              </label>
              <textarea
                rows={2}
                value={settings.easypaisaInstructions}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    easypaisaInstructions: e.target.value,
                  })
                }
                className="w-full p-3 rounded-lg border border-[#E5E1D8] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium mb-1">
                Easypaisa Instructions (Urdu)
              </label>
              <textarea
                rows={2}
                dir="rtl"
                value={settings.easypaisaInstructionsUr}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    easypaisaInstructionsUr: e.target.value,
                  })
                }
                className="w-full p-3 rounded-lg border border-[#E5E1D8] text-sm"
              />
            </div>
          </section>

          {/* Store Contact Info */}
          <section className="bg-white rounded-[12px] border border-[#E5E1D8] p-6 space-y-4">
            <h2 className="font-serif text-lg font-semibold text-[#0F1B2D]">
              Store &amp; Contact Details
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium mb-1">Store Name</label>
                <input
                  type="text"
                  value={settings.storeName}
                  onChange={(e) =>
                    setSettings({ ...settings, storeName: e.target.value })
                  }
                  className="w-full h-11 px-3.5 rounded-lg border border-[#E5E1D8] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">
                  Support Email
                </label>
                <input
                  type="email"
                  value={settings.email}
                  onChange={(e) =>
                    setSettings({ ...settings, email: e.target.value })
                  }
                  className="w-full h-11 px-3.5 rounded-lg border border-[#E5E1D8] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">
                  Tagline (English)
                </label>
                <input
                  type="text"
                  value={settings.tagline}
                  onChange={(e) =>
                    setSettings({ ...settings, tagline: e.target.value })
                  }
                  className="w-full h-11 px-3.5 rounded-lg border border-[#E5E1D8] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">
                  Tagline (Urdu)
                </label>
                <input
                  type="text"
                  dir="rtl"
                  value={settings.taglineUr}
                  onChange={(e) =>
                    setSettings({ ...settings, taglineUr: e.target.value })
                  }
                  className="w-full h-11 px-3.5 rounded-lg border border-[#E5E1D8] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">Phone</label>
                <input
                  type="text"
                  value={settings.phone}
                  onChange={(e) =>
                    setSettings({ ...settings, phone: e.target.value })
                  }
                  className="w-full h-11 px-3.5 rounded-lg border border-[#E5E1D8] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">
                  WhatsApp (923XXXXXXXXX)
                </label>
                <input
                  type="text"
                  value={settings.whatsapp}
                  onChange={(e) =>
                    setSettings({ ...settings, whatsapp: e.target.value })
                  }
                  className="w-full h-11 px-3.5 rounded-lg border border-[#E5E1D8] font-mono text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">
                  Working Hours (English)
                </label>
                <input
                  type="text"
                  value={settings.workingHours}
                  onChange={(e) =>
                    setSettings({ ...settings, workingHours: e.target.value })
                  }
                  className="w-full h-11 px-3.5 rounded-lg border border-[#E5E1D8] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">
                  Working Hours (Urdu)
                </label>
                <input
                  type="text"
                  dir="rtl"
                  value={settings.workingHoursUr}
                  onChange={(e) =>
                    setSettings({ ...settings, workingHoursUr: e.target.value })
                  }
                  className="w-full h-11 px-3.5 rounded-lg border border-[#E5E1D8] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">
                  City / Address (English)
                </label>
                <input
                  type="text"
                  value={settings.address}
                  onChange={(e) =>
                    setSettings({ ...settings, address: e.target.value })
                  }
                  className="w-full h-11 px-3.5 rounded-lg border border-[#E5E1D8] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">
                  City / Address (Urdu)
                </label>
                <input
                  type="text"
                  dir="rtl"
                  value={settings.addressUr}
                  onChange={(e) =>
                    setSettings({ ...settings, addressUr: e.target.value })
                  }
                  className="w-full h-11 px-3.5 rounded-lg border border-[#E5E1D8] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">
                  Instagram URL
                </label>
                <input
                  type="url"
                  value={settings.socialInstagram}
                  onChange={(e) =>
                    setSettings({ ...settings, socialInstagram: e.target.value })
                  }
                  placeholder="https://instagram.com/..."
                  className="w-full h-11 px-3.5 rounded-lg border border-[#E5E1D8] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium mb-1">
                  Facebook URL
                </label>
                <input
                  type="url"
                  value={settings.socialFacebook}
                  onChange={(e) =>
                    setSettings({ ...settings, socialFacebook: e.target.value })
                  }
                  placeholder="https://facebook.com/..."
                  className="w-full h-11 px-3.5 rounded-lg border border-[#E5E1D8] text-sm"
                />
              </div>
            </div>
          </section>

          {/* Editable Policy Pages Section */}
          <section className="bg-white rounded-[12px] border border-[#E5E1D8] p-6 space-y-6">
            <div>
              <h2 className="font-serif text-lg font-semibold text-[#0F1B2D]">
                Store Policy Pages (English &amp; Urdu)
              </h2>
              <p className="text-xs text-[#6B7280] mt-1">
                Separate sections with a blank line. A short first line of a paragraph automatically displays as a section heading.
              </p>
            </div>

            {(
              [
                { key: 'privacy' as const, label: 'Privacy Policy' },
                { key: 'returns' as const, label: 'Return & Exchange Policy' },
                { key: 'delivery' as const, label: 'Delivery Information' },
              ] as const
            ).map(({ key, label }) => {
              const doc = settings.policies?.[key] || {
                title: label,
                titleUr: label,
                content: '',
                contentUr: '',
                updatedAt: '',
              };
              const updatePolicy = (field: 'title' | 'titleUr' | 'content' | 'contentUr', value: string) => {
                setSettings({
                  ...settings,
                  policies: {
                    ...settings.policies,
                    [key]: {
                      ...doc,
                      [field]: value,
                    },
                  },
                });
              };
              return (
                <div
                  key={key}
                  className="p-4 rounded-xl border border-[#E5E1D8] bg-[#F7F5F0]/50 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-[#0F1B2D]">{label}</h3>
                    {doc.updatedAt && (
                      <span className="text-[11px] text-[#6B7280]">
                        Updated: {doc.updatedAt}
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium mb-1">
                        Title (English)
                      </label>
                      <input
                        type="text"
                        value={doc.title}
                        onChange={(e) => updatePolicy('title', e.target.value)}
                        className="w-full h-10 px-3 rounded-lg border border-[#E5E1D8] bg-white text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">
                        Title (Urdu)
                      </label>
                      <input
                        type="text"
                        dir="rtl"
                        value={doc.titleUr}
                        onChange={(e) => updatePolicy('titleUr', e.target.value)}
                        className="w-full h-10 px-3 rounded-lg border border-[#E5E1D8] bg-white text-sm"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium mb-1">
                        Content (English)
                      </label>
                      <textarea
                        rows={6}
                        value={doc.content}
                        onChange={(e) => updatePolicy('content', e.target.value)}
                        className="w-full p-3 rounded-lg border border-[#E5E1D8] bg-white text-xs leading-relaxed"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium mb-1">
                        Content (Urdu)
                      </label>
                      <textarea
                        rows={6}
                        dir="rtl"
                        value={doc.contentUr}
                        onChange={(e) => updatePolicy('contentUr', e.target.value)}
                        className="w-full p-3 rounded-lg border border-[#E5E1D8] bg-white text-xs leading-relaxed"
                      />
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="pt-2">
              <button
                type="submit"
                disabled={saving}
                className="min-h-[48px] px-8 rounded-lg bg-[#B8924A] text-[#0F1B2D] text-sm font-semibold hover:bg-[#c8a156]"
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>
          </section>
        </form>

        {/* Account Password Section */}
        <form
          onSubmit={handlePasswordChange}
          className="bg-white rounded-[12px] border border-[#E5E1D8] p-6 space-y-4"
        >
          <h2 className="font-serif text-lg font-semibold text-[#0F1B2D]">
            Admin Password
          </h2>
          {managedByEnv ? (
            <div className="p-4 rounded-lg bg-[#F7F5F0] border border-[#E5E1D8] text-xs leading-relaxed text-[#1F2937]">
              Your admin login email and password are managed through <strong>Secrets</strong> (
              <span className="font-mono">ADMIN_EMAIL</span> and{' '}
              <span className="font-mono">ADMIN_PASSWORD</span>). Update them there and restart
              the server to change your credentials.
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium mb-1">
                    Current Password
                  </label>
                  <input
                    type="password"
                    required
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-lg border border-[#E5E1D8] text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">
                    New Password (min 6 chars)
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-lg border border-[#E5E1D8] text-sm"
                  />
                </div>
              </div>
              {pwMsg && (
                <div
                  className={`text-xs font-medium ${
                    pwMsg.isError ? 'text-[#B3261E]' : 'text-[#2E7D5B]'
                  }`}
                >
                  {pwMsg.text}
                </div>
              )}
              <button
                type="submit"
                className="h-11 px-6 rounded-lg bg-[#0F1B2D] text-white text-xs font-semibold"
              >
                Update Password
              </button>
            </>
          )}
        </form>
      </div>
    </AdminLayout>
  );
}
