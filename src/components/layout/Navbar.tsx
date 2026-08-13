import React, { useState } from 'react';
import {
  Building2,
  Search,
  Bell,
  Plus,
  ChevronDown,
  CheckCircle2,
  Command,
  AlertCircle,
} from 'lucide-react';
import { Property } from '../../types';

interface NavbarProps {
  properties: Property[];
  selectedPropertyId: string;
  onSelectProperty: (id: string) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  onOpenCommandPalette: () => void;
  onOpenQuickActions: () => void;
  onOpenAiAssistant: () => void;
  activeTab: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  properties = [],
  selectedPropertyId,
  onSelectProperty,
  isDarkMode,
  onToggleDarkMode,
  onOpenCommandPalette,
  onOpenQuickActions,
  onOpenAiAssistant,
}) => {
  const [showPropertyMenu, setShowPropertyMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const safeProperties = properties || [];
  const selectedProp = safeProperties.find((p) => p.id === selectedPropertyId);

  const notifications = [
    { id: 1, title: 'Rent Overdue', text: 'Rohan Mehta (Room 101) rent payment is overdue by 3 days.', time: '10m ago', unread: true },
    { id: 2, title: 'New Assessment', text: 'Sanjay Kapoor completed Monthly Assessment for Skyline Elite.', time: '1h ago', unread: true },
    { id: 3, title: 'Maintenance Ticket', text: 'AC cooling issue in Room 201 reported.', time: '3h ago', unread: false },
  ];

  return (
    <header className="sticky top-0 z-30 h-16 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 lg:px-8 flex items-center justify-between transition-colors shrink-0">
      {/* Left: Property Selector & Live Indicator */}
      <div className="flex items-center space-x-4">
        {/* Property Selector */}
        <div className="relative">
          <button
            onClick={() => setShowPropertyMenu(!showPropertyMenu)}
            className="flex items-center space-x-2 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700/80 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-all shadow-2xs"
          >
            <Building2 className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
            <span className="max-w-[140px] sm:max-w-[180px] truncate">
              {selectedPropertyId === 'all' ? 'All 4 Properties' : selectedProp?.name}
            </span>
            <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
          </button>

          {showPropertyMenu && (
            <div className="absolute left-0 mt-2 w-64 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl py-2 z-50 text-xs">
              <div className="px-3 py-1.5 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Select Property Scope
              </div>
              <button
                onClick={() => {
                  onSelectProperty('all');
                  setShowPropertyMenu(false);
                }}
                className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-indigo-50 dark:hover:bg-slate-800 font-medium ${
                  selectedPropertyId === 'all'
                    ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-slate-800/50'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                <span>🌐 All Properties (Unified)</span>
                <span className="text-[10px] text-slate-400 bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded">4 PGs</span>
              </button>
              <div className="my-1 border-t border-slate-100 dark:border-slate-800" />
              {safeProperties.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    onSelectProperty(p.id);
                    setShowPropertyMenu(false);
                  }}
                  className={`w-full text-left px-3 py-2 flex items-center justify-between hover:bg-indigo-50 dark:hover:bg-slate-800 font-medium ${
                    selectedPropertyId === p.id
                      ? 'text-indigo-600 dark:text-indigo-400 bg-indigo-50/50 dark:bg-slate-800/50'
                      : 'text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <div className="truncate">
                    <p className="truncate font-semibold">{p.name}</p>
                    <p className="text-[10px] text-slate-400">{p.city} • {p.type}</p>
                  </div>
                  {selectedPropertyId === p.id && <CheckCircle2 className="h-4 w-4 text-indigo-600 dark:text-indigo-400 flex-shrink-0" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Middle: Spacer */}
      <div className="hidden md:flex flex-1"></div>

      {/* Right Controls */}
      <div className="flex items-center space-x-3">
        {/* Add Property Button */}
        <button
          onClick={onOpenQuickActions}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-xs font-semibold shadow-md shadow-indigo-200 dark:shadow-none hover:bg-indigo-700 transition-colors flex items-center space-x-1"
        >
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">Add Property</span>
        </button>

      </div>
    </header>
  );
};
