import { useState } from 'react';
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  LayoutDashboard,
  Inbox,
  FolderKanban,
  Layers,
  CreditCard,
  Settings,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useSiteData } from '../../context/SiteDataContext';

const ADMIN_NAV = [
  { label: 'Dashboard', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Leads', to: '/admin/leads', icon: Inbox },
  { label: 'Projects', to: '/admin/projects', icon: FolderKanban },
  { label: 'Services', to: '/admin/services', icon: Layers },
  { label: 'Pricing', to: '/admin/pricing', icon: CreditCard },
  { label: 'Settings', to: '/admin/settings', icon: Settings },
];

export function AdminLayout() {
  const { user, signOut } = useAuth();
  const { settings } = useSiteData();
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await signOut();
      toast.success('Signed out safely.');
      navigate('/admin/login');
    } catch (err) {
      toast.error(err.message || 'Sign out failed.');
    }
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#2A4B33] text-[#FFFFFF]">
      {/* Brand */}
      <div className="flex h-20 items-center justify-between border-b border-[#FFFFFF]/15 px-6">
        <Link to="/admin" className="flex items-center gap-2.5 text-[#FFFFFF]">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F5A623] font-heading text-[13px] font-extrabold text-[#1A1A1A]">
            N
          </span>
          <span className="font-heading text-xl font-bold tracking-[-0.025em]">
            {settings.agency_name}
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setDrawerOpen(false)}
          className="text-[#D8E2D9] lg:hidden"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Nav links */}
      <nav className="flex-1 space-y-1 px-3 py-6" aria-label="Admin Navigation">
        <p className="mb-3 px-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#D8E2D9]/70">
          Studio CMS
        </p>
        {ADMIN_NAV.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setDrawerOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-[10px] px-3.5 py-2.5 font-mono text-[12px] uppercase tracking-[0.1em] transition-colors ${
                  isActive
                    ? 'bg-[#F5A623] text-[#1A1A1A] font-semibold'
                    : 'text-[#D8E2D9] hover:bg-[#1F3826] hover:text-[#FFFFFF]'
                }`
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer / User / Logout */}
      <div className="border-t border-[#FFFFFF]/15 p-4">
        <Link
          to="/"
          target="_blank"
          rel="noopener noreferrer"
          className="mb-3 flex items-center justify-between rounded-[10px] border border-[#FFFFFF]/20 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#FFFFFF] transition-colors hover:border-[#F5A623] hover:text-[#F5A623]"
        >
          <span>View Live Site</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>

        <div className="mb-3 px-1">
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#D8E2D9]/70">
            Signed In
          </p>
          <p className="mt-0.5 truncate text-[13px] font-medium text-[#FFFFFF]">
            {user?.email || 'Admin'}
          </p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] border border-[#FFFFFF]/20 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#FFFFFF] transition-colors hover:border-[#F5A623] hover:bg-[#F5A623] hover:text-[#1A1A1A]"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-[#F5F5F2] text-[#1A1A1A]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">{sidebarContent}</aside>

      {/* Mobile Sidebar Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="w-64 shrink-0">{sidebarContent}</div>
          <div
            className="flex-1 bg-[#2A4B33]/70"
            onClick={() => setDrawerOpen(false)}
          />
        </div>
      )}

      {/* Main Content Area (native snappy scrolling, Lenis disabled on /admin) */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-[#E6E6E1] bg-[#FFFFFF] px-5 lg:hidden">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex h-9 w-9 items-center justify-center border border-[#E6E6E1] text-[#1A1A1A]"
            aria-label="Open admin menu"
          >
            <Menu className="h-4 w-4" />
          </button>
          <span className="font-heading font-semibold tracking-[-0.025em] text-xl">{settings.agency_name} Admin</span>
          <Link to="/" className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2A4B33]">
            Site
          </Link>
        </header>

        <main className="admin-scroll flex-1 overflow-y-auto px-5 py-8 md:px-10 md:py-10">
          <div className="mx-auto max-w-6xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
