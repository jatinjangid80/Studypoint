import React, { useState } from 'react';
import {
  UserCheck,
  Search,
  Plus,
  Phone,
  Mail,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  XCircle,
  Star,
  CheckSquare,
} from 'lucide-react';
import { Staff, StaffRole } from '../../types';

interface StaffManagementViewProps {
  staffList: Staff[];
  selectedPropertyId: string;
  onUpdateAttendance: (staffId: string, status: 'Present' | 'Absent' | 'On Leave') => void;
}

export const StaffManagementView: React.FC<StaffManagementViewProps> = ({
  staffList,
  selectedPropertyId,
  onUpdateAttendance,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [showAddStaffModal, setShowAddStaffModal] = useState(false);

  const filteredStaff = staffList.filter((s) => {
    const matchesProperty = selectedPropertyId === 'all' || s.propertyId === selectedPropertyId;
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.phone.includes(searchTerm);
    const matchesRole = roleFilter === 'all' || s.role === roleFilter;
    return matchesProperty && matchesSearch && matchesRole;
  });

  return (
    <div className="space-y-6 pb-8 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Staff Management & Attendance</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Track PG managers, accountants, maintenance leads, housekeeping staff, and 24/7 security personnel.
          </p>
        </div>

        <button 
          onClick={() => setShowAddStaffModal(true)}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-md flex items-center space-x-1.5 self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>Add Staff Member</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs text-xs">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search staff name or phone..."
            className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto overflow-x-auto">
          {['all', 'Property Manager', 'Maintenance', 'Housekeeping', 'Security'].map((r) => (
            <button
              key={r}
              onClick={() => setRoleFilter(r)}
              className={`px-3 py-1.5 rounded-xl font-semibold whitespace-nowrap transition-all ${
                roleFilter === r
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {r === 'all' ? 'All Roles' : r}
            </button>
          ))}
        </div>
      </div>

      {/* Staff Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredStaff.map((staff) => (
          <div
            key={staff.id}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-all space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <img
                  src={staff.photoUrl}
                  alt={staff.name}
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-indigo-500/20"
                />
                <div>
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white">{staff.name}</h3>
                  <p className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400">{staff.role}</p>
                </div>
              </div>

              <div className="flex items-center space-x-1 text-amber-500 font-bold text-xs">
                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                <span>{staff.performanceRating}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs">
              <div>
                <span className="block text-[10px] text-slate-400">Property</span>
                <span className="font-bold text-slate-800 dark:text-slate-200 truncate block">{staff.propertyName}</span>
              </div>
              <div>
                <span className="block text-[10px] text-slate-400">Monthly Salary</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">₹{staff.salaryMonthly.toLocaleString('en-IN')}</span>
              </div>
              <div>
                <span className="block text-[10px] text-slate-400">Active Tasks</span>
                <span className="font-bold text-indigo-600">{staff.assignedTasksCount} Pending</span>
              </div>
              <div>
                <span className="block text-[10px] text-slate-400">Joined Date</span>
                <span className="font-medium text-slate-700 dark:text-slate-300">{staff.joinedDate}</span>
              </div>
            </div>

            {/* Attendance Toggle */}
            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="text-[11px] text-slate-500 font-medium">Today's Attendance:</span>
              <div className="flex items-center space-x-1">
                {(['Present', 'Absent', 'On Leave'] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() => onUpdateAttendance(staff.id, st)}
                    className={`px-2 py-0.5 rounded text-[10px] font-bold transition-all ${
                      staff.attendanceStatus === st
                        ? st === 'Present'
                          ? 'bg-emerald-600 text-white'
                          : st === 'Absent'
                          ? 'bg-rose-600 text-white'
                          : 'bg-amber-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 hover:bg-slate-200'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add New Staff Modal */}
      {showAddStaffModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">Add Staff Member</h3>
              <button onClick={() => setShowAddStaffModal(false)} className="p-1 text-slate-400 hover:text-slate-600">
                <XCircle className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); setShowAddStaffModal(false); }} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Full Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Ramesh Thapa"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                    required
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Role</label>
                  <select className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
                    <option value="Property Manager">Property Manager</option>
                    <option value="Maintenance">Maintenance</option>
                    <option value="Security">Security</option>
                    <option value="Housekeeping">Housekeeping</option>
                    <option value="Accountant">Accountant</option>
                    <option value="Regional Manager">Regional Manager</option>
                    <option value="Operations Head">Operations Head</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                    required
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="email@staypilot.in"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Monthly Salary (₹)</label>
                  <input
                    type="number"
                    placeholder="₹ 25000"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                    required
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Assigned Property</label>
                  <select className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
                    <option value="all">All Properties</option>
                    <option value="prop-1">Skyline Elite Boys PG</option>
                    <option value="prop-2">Serenity Girls Co-Living</option>
                    <option value="prop-3">UrbanNest Premium Co-Living</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowAddStaffModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-medium hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
                >
                  Register Staff
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
