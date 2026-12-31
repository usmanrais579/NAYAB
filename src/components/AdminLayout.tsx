import React, { useEffect, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  FolderTree,
  Image as ImageIcon,
  Settings,
  LogOut,
  Menu,
  X,
  ExternalLink,
  MoreHorizontal,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

export function AdminLayout({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const { adminToken, adminEmail, setAdminSession } = useStore();
  const location = useLocation();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Force LTR in Admin panel so tables and numeric inputs stay clean
  useEffect(() => {
    document.documentElement.dir = 'ltr';
    document.documentElement.lang = 'en';
  }, []);

  if (!adminToken) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }

  const navItems = [
    { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
    { to: '/admin/products', label: 'Products', icon: Package },
    { to: '/admin/orders', label: 'Orders', icon: ShoppingCart },
    { to: '/admin/categories', label: 'Categories', icon: FolderTree },
    { to: '/admin/banners', label: 'Banners', icon: ImageIcon },
    { to: '/admin/settings', label: 'Settings', icon: Settings },
  ];

  const isSelected = (to: string, exact?: boolean) =>
    exact
      ? location.pathname === to
      : location.pathname === to || location.pathname.startsWith(`${to}/`);

  const handleLogout = () => {
    setAdminSession(null);
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-[#F7F5F0] text-[#1F2937] flex pb-16 lg:pb-0">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-[#0F1B2D] text-white no-print">
        <div className="p-6 border-b border-white/10">
          <div className="font-serif text-lg font-semibold tracking-wide text-white">
            NAYAB COLLECTION
          </div>
          <div className="text-[11px] text-[#B8924A] uppercase tracking-widest mt-0.5">
            Admin Console
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const active = isSelected(item.to, item.exact);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#B8924A] text-[#0F1B2D] font-semibold'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <item.icon className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2">
          <Link
            to="/"
            className="flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-xs text-white/75 hover:bg-white/10 hover:text-white"
          >
            <ExternalLink className="w-4 h-4" strokeWidth={1.5} />
            <span>View Public Store</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-lg text-xs text-red-300 hover:bg-red-500/15"
          >
            <LogOut className="w-4 h-4" strokeWidth={1.5} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:ps-64 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-[#E5E1D8] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 no-print">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="lg:hidden p-2 -ms-2 rounded-lg text-[#0F1B2D]"
              aria-label="Open admin menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-serif text-xl font-semibold text-[#0F1B2D] truncate">
              {title}
            </h1>
          </div>

          <div className="flex items-center gap-4 text-xs text-[#6B7280]">
            <span className="hidden sm:inline truncate max-w-[200px]">
              {adminEmail}
            </span>
            <Link
              to="/"
              className="inline-flex items-center gap-1 text-[#0F1B2D] font-medium hover:text-[#B8924A]"
            >
              <span>Storefront</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#0F1B2D]/60"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative w-72 bg-[#0F1B2D] text-white h-full p-6 flex flex-col justify-between z-10">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <span className="font-serif text-base font-semibold">
                  NAYAB ADMIN
                </span>
                <button type="button" onClick={() => setDrawerOpen(false)}>
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="mt-4 space-y-1">
                {navItems.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setDrawerOpen(false)}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm ${
                      isSelected(item.to, item.exact)
                        ? 'bg-[#B8924A] text-[#0F1B2D] font-semibold'
                        : 'text-white/80'
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Link>
                ))}
              </nav>
            </div>
            <button
              type="button"
              onClick={handleLogout}
              className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg text-sm text-red-300 hover:bg-white/10"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white border-t border-[#E5E1D8] grid grid-cols-4 h-16 no-print">
        {[
          { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
          { to: '/admin/products', label: 'Products', icon: Package },
          { to: '/admin/orders', label: 'Orders', icon: ShoppingCart },
        ].map((item) => {
          const active = isSelected(item.to, item.exact);
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium ${
                active ? 'text-[#0F1B2D] font-semibold' : 'text-[#6B7280]'
              }`}
            >
              <item.icon
                className={`w-5 h-5 ${active ? 'text-[#B8924A]' : ''}`}
                strokeWidth={1.5}
              />
              <span>{item.label}</span>
            </Link>
          );
        })}
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="flex flex-col items-center justify-center gap-1 text-[11px] font-medium text-[#6B7280]"
        >
          <MoreHorizontal className="w-5 h-5" strokeWidth={1.5} />
          <span>More</span>
        </button>
      </nav>
    </div>
  );
}
