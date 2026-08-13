import React, { useState } from 'react';
import { Search, Building2, Users, BedDouble, Receipt, X } from 'lucide-react';
import { NavTab } from './Sidebar';
import { Property, Resident } from '../../types';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTab: (tab: NavTab) => void;
  properties: Property[];
  residents: Resident[];
  onSelectResident: (res: Resident) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectTab,
  properties,
  residents,
  onSelectResident,
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const filteredProperties = properties.filter(
    (p) => p.name.toLowerCase().includes(query.toLowerCase()) || p.city.toLowerCase().includes(query.toLowerCase())
  );

  const filteredResidents = residents.filter(
    (r) =>
      r.name.toLowerCase().includes(query.toLowerCase()) ||
      r.roomNumber.toLowerCase().includes(query.toLowerCase()) ||
      r.phone.includes(query)
  );

  const quickNavActions: { label: string; tab: NavTab; icon: React.FC<{ className?: string }> }[] = [
    { label: 'Go to Dashboard', tab: 'dashboard', icon: Search },
    { label: 'Manage Multi-Properties', tab: 'properties', icon: Building2 },
    { label: 'View Rooms & Bed Visualizer', tab: 'rooms', icon: BedDouble },
    { label: 'View Resident Directory', tab: 'residents', icon: Users },
    { label: 'Record New Expense', tab: 'expenses', icon: Receipt },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-start justify-center pt-20 px-4">
      <div className="w-full max-w-xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Search Header */}
        <div className="flex items-center px-4 py-3 border-b border-slate-200 dark:border-slate-800">
          <Search className="h-5 w-5 text-indigo-600 dark:text-indigo-400 mr-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search residents, room numbers, properties, actions..."
            className="w-full bg-transparent text-sm text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none"
            autoFocus
          />
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-3 space-y-4 text-xs">
          {/* Quick Actions */}
          <div>
            <div className="px-2 py-1 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Navigation Shortcuts</div>
            <div className="space-y-1 mt-1">
              {quickNavActions.map((act, idx) => {
                const Icon = act.icon;
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      onSelectTab(act.tab);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between p-2 rounded-xl hover:bg-indigo-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-medium transition-colors"
                  >
                    <div className="flex items-center space-x-2.5">
                      <Icon className="h-4 w-4 text-indigo-500" />
                      <span>{act.label}</span>
                    </div>
                    <span className="text-[10px] text-slate-400">Jump</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Residents */}
          {filteredResidents.length > 0 && (
            <div>
              <div className="px-2 py-1 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Matching Residents</div>
              <div className="space-y-1 mt-1">
                {filteredResidents.map((res) => (
                  <button
                    key={res.id}
                    onClick={() => {
                      onSelectResident(res);
                      onClose();
                    }}
                    className="w-full flex items-center justify-between p-2 rounded-xl hover:bg-indigo-50 dark:hover:bg-slate-800 transition-colors text-left"
                  >
                    <div className="flex items-center space-x-2.5">
                      <img src={res.photoUrl} alt={res.name} className="h-7 w-7 rounded-full object-cover" />
                      <div>
                        <p className="font-semibold text-slate-800 dark:text-slate-200">{res.name}</p>
                        <p className="text-[10px] text-slate-400">{res.propertyName} • Room {res.roomNumber} ({res.bedNumber})</p>
                      </div>
                    </div>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${res.rentStatus === 'Paid' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                      {res.rentStatus}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Properties */}
          {filteredProperties.length > 0 && (
            <div>
              <div className="px-2 py-1 text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Properties</div>
              <div className="space-y-1 mt-1">
                {filteredProperties.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      onSelectTab('properties');
                      onClose();
                    }}
                    className="w-full flex items-center justify-between p-2 rounded-xl hover:bg-indigo-50 dark:hover:bg-slate-800 transition-colors text-left"
                  >
                    <div className="flex items-center space-x-2.5">
                      <Building2 className="h-4 w-4 text-purple-500" />
                      <div>
                        <p className="font-semibold text-slate-800 dark:text-slate-200">{p.name}</p>
                        <p className="text-[10px] text-slate-400">{p.city} • {p.stats.occupiedBeds}/{p.stats.totalBeds} Occupied</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
