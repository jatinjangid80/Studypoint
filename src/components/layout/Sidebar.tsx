import React from 'react';
import {
  LayoutDashboard,
  Building2,
  BedDouble,
  Users,
  UserCheck,
  Receipt,
  IndianRupee,
  BookOpen,
  Wrench,
  Megaphone,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

export type NavTab =
  | 'dashboard'
  | 'properties'
  | 'rooms'
  | 'residents'
  | 'staff'
  | 'expenses'
  | 'rent'
  | 'accounting'
  | 'assessments'
  | 'maintenance'
  | 'inventory'
  | 'visitors'
  | 'notices'
  | 'reports'
  | 'ai-hub'
  | 'admin';

interface SidebarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  badgeCounts?: {
    pendingRent?: number;
    openComplaints?: number;
  };
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  isCollapsed,
  onToggleCollapse,
  badgeCounts,
}) => {
  const navItems: { id: NavTab; label: string; icon: React.FC<{ className?: string }>; badge?: string; badgeColor?: string }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'properties', label: 'Multi Property', icon: Building2 },
    { id: 'rooms', label: 'Rooms & Beds', icon: BedDouble },
    { id: 'residents', label: 'Residents', icon: Users, badge: badgeCounts?.pendingRent ? `${badgeCounts.pendingRent} Overdue` : undefined, badgeColor: 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300' },
    { id: 'staff', label: 'Staff Management', icon: UserCheck },
    { id: 'expenses', label: 'Expense Manager', icon: Receipt },
    { id: 'rent', label: 'Rent Collection', icon: IndianRupee },
    { id: 'accounting', label: 'Accounting & Ledger', icon: BookOpen },
    { id: 'maintenance', label: 'Maintenance', icon: Wrench, badge: badgeCounts?.openComplaints ? `${badgeCounts.openComplaints}` : undefined, badgeColor: 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300' },
    { id: 'notices', label: 'Notice Board', icon: Megaphone },
  ];

  return (
    <aside
      className={`relative indigo-gradient text-white flex flex-col transition-all duration-300 z-20 shadow-xl shrink-0 ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Brand Header in Sidebar */}
      {!isCollapsed && (
        <div className="p-5 pb-3 mb-1 border-b border-white/10">
          <h1 className="text-xl font-bold tracking-tight">
            StudyPilot <span className="font-light opacity-80 text-indigo-200">SaaS</span>
          </h1>
          <p className="text-[10px] text-indigo-200/80 font-medium tracking-wide uppercase mt-0.5">
            Enterprise PG Platform
          </p>
        </div>
      )}



      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto py-3 px-2 space-y-1 custom-scrollbar">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id)}
              className={`w-full flex items-center ${
                isCollapsed ? 'justify-center px-2' : 'justify-between px-3'
              } py-2.5 rounded-lg text-xs font-semibold transition-all ${
                isActive
                  ? 'sidebar-active text-white font-bold shadow-xs'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
              }`}
              title={isCollapsed ? item.label : undefined}
            >
              <div className="flex items-center space-x-3 truncate">
                <Icon
                  className={`h-4 w-4 flex-shrink-0 ${
                    isActive ? 'text-white' : 'text-indigo-200/90'
                  }`}
                />
                {!isCollapsed && <span className="truncate">{item.label}</span>}
              </div>

              {!isCollapsed && item.badge && (
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                  isActive ? 'bg-white text-indigo-700' : 'bg-white/20 text-white'
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Bottom Status Box / User Profile */}
      {!isCollapsed && (
        <div className="p-4 border-t border-white/10 mt-auto bg-black/10">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold text-white border border-white/20">
              VS
            </div>
            <div className="truncate">
              <p className="text-xs font-bold text-white truncate">Vikramaditya S.</p>
              <p className="text-[10px] text-indigo-200 opacity-80 uppercase tracking-widest font-semibold">Super Admin</p>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};
