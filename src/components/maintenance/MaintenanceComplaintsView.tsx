import React, { useState } from 'react';
import {
  Wrench,
  Search,
  Plus,
  Clock,
  CheckCircle2,
  AlertCircle,
  Building2,
  Filter,
} from 'lucide-react';
import { Complaint, ComplaintPriority, ComplaintStatus } from '../../types';

interface MaintenanceComplaintsViewProps {
  complaints: Complaint[];
  selectedPropertyId: string;
  onUpdateComplaintStatus: (id: string, status: ComplaintStatus) => void;
}

export const MaintenanceComplaintsView: React.FC<MaintenanceComplaintsViewProps> = ({
  complaints,
  selectedPropertyId,
  onUpdateComplaintStatus,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');

  const filteredComplaints = complaints.filter((c) => {
    const matchesProperty = selectedPropertyId === 'all' || c.propertyId === selectedPropertyId;
    const matchesSearch =
      c.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.residentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.roomNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = priorityFilter === 'all' || c.priority === priorityFilter;
    return matchesProperty && matchesSearch && matchesPriority;
  });

  return (
    <div className="space-y-6 pb-8 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Maintenance & Complaint Tickets</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Resident maintenance tickets, vendor work order assignments, and resolution progress.
          </p>
        </div>

        <button className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-md flex items-center space-x-1.5 self-start sm:self-auto">
          <Plus className="h-4 w-4" />
          <span>Raise Ticket</span>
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
            placeholder="Search ticket title, room, resident..."
            className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none"
          />
        </div>

        <div className="flex items-center space-x-2">
          <Filter className="h-4 w-4 text-slate-400" />
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
          >
            <option value="all">All Priorities</option>
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>
        </div>
      </div>

      {/* Complaint Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredComplaints.map((ticket) => (
          <div
            key={ticket.id}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-all space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] text-slate-400 font-bold">{ticket.id}</span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  ticket.priority === 'High' || ticket.priority === 'Emergency'
                    ? 'bg-rose-100 text-rose-700'
                    : ticket.priority === 'Medium'
                    ? 'bg-amber-100 text-amber-700'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                {ticket.priority} Priority
              </span>
            </div>

            <div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">{ticket.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{ticket.category}</p>
            </div>

            <div className="grid grid-cols-2 gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs">
              <div>
                <span className="block text-[10px] text-slate-400">Resident</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{ticket.residentName} (Room {ticket.roomNumber})</span>
              </div>
              <div>
                <span className="block text-[10px] text-slate-400">Assigned Vendor</span>
                <span className="font-semibold text-indigo-600">{ticket.assignedStaffName || 'Unassigned'}</span>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between text-xs">
              <span className="text-[10px] text-slate-400">Raised: {ticket.createdAt}</span>
              <div className="flex items-center space-x-1">
                {(['Open', 'Assigned', 'Working', 'Completed'] as ComplaintStatus[]).map((st) => (
                  <button
                    key={st}
                    onClick={() => onUpdateComplaintStatus(ticket.id, st)}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-all ${
                      ticket.status === st
                        ? 'bg-indigo-600 text-white shadow-xs'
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
    </div>
  );
};
