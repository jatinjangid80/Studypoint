import React, { useState } from 'react';
import {
  Users,
  Search,
  Plus,
  Phone,
  Mail,
  FileText,
  ShieldCheck,
  Building2,
  Calendar,
  AlertCircle,
  CheckCircle2,
  Clock,
  X,
  CreditCard,
  User,
  Activity,
  Award,
} from 'lucide-react';
import { Resident, RentStatus } from '../../types';

interface ResidentManagementViewProps {
  residents: Resident[];
  selectedPropertyId: string;
  onAddResident: (r: Partial<Resident>) => void;
}

export const ResidentManagementView: React.FC<ResidentManagementViewProps> = ({
  residents,
  selectedPropertyId,
  onAddResident,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [rentStatusFilter, setRentStatusFilter] = useState<string>('all');
  const [selectedResident, setSelectedResident] = useState<Resident | null>(null);
  const [activeProfileTab, setActiveProfileTab] = useState<'personal' | 'docs' | 'stay' | 'timeline'>('personal');
  const [showAddResidentModal, setShowAddResidentModal] = useState(false);

  const filteredResidents = residents.filter((r) => {
    const matchesProperty = selectedPropertyId === 'all' || r.propertyId === selectedPropertyId;
    const matchesSearch =
      r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.roomNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.phone.includes(searchTerm) ||
      r.companyOrCollege.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = rentStatusFilter === 'all' || r.rentStatus === rentStatusFilter;
    return matchesProperty && matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 pb-8 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Resident Lifecycle Directory</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Complete profile views, document verifications, stay information, rent status, and timeline activity logs.
          </p>
        </div>

        <button
          onClick={() => setShowAddResidentModal(true)}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-semibold shadow-md shadow-indigo-500/20 flex items-center space-x-1.5 self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>Add New Resident</span>
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search name, phone, room, college..."
            className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto overflow-x-auto">
          {['all', 'Paid', 'Pending', 'Overdue'].map((st) => (
            <button
              key={st}
              onClick={() => setRentStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                rentStatusFilter === st
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {st === 'all' ? 'All Status' : st}
            </button>
          ))}
        </div>
      </div>

      {/* Resident Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResidents.map((resident) => (
          <div
            key={resident.id}
            onClick={() => {
              setSelectedResident(resident);
              setActiveProfileTab('personal');
            }}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-lg hover:border-indigo-300 dark:hover:border-indigo-700 transition-all cursor-pointer space-y-4"
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <img
                  src={resident.photoUrl}
                  alt={resident.name}
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-indigo-500/20"
                />
                <div>
                  <div className="flex items-center space-x-1">
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">{resident.name}</h3>
                    {resident.isVerified && <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />}
                  </div>
                  <p className="text-[11px] text-slate-400 font-medium">{resident.occupation} • {resident.companyOrCollege}</p>
                </div>
              </div>

              <span
                className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  resident.rentStatus === 'Paid'
                    ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                }`}
              >
                {resident.rentStatus}
              </span>
            </div>

            {/* Room & Stay Details */}
            <div className="grid grid-cols-2 gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs">
              <div>
                <span className="block text-[10px] text-slate-400">Property</span>
                <span className="font-bold text-slate-800 dark:text-slate-200 truncate block">{resident.propertyName}</span>
              </div>
              <div>
                <span className="block text-[10px] text-slate-400">Room & Bed</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  Room {resident.roomNumber} ({resident.bedNumber})
                </span>
              </div>
              <div>
                <span className="block text-[10px] text-slate-400">Check-in</span>
                <span className="font-medium text-slate-700 dark:text-slate-300">{resident.checkInDate}</span>
              </div>
              <div>
                <span className="block text-[10px] text-slate-400">Monthly Rent</span>
                <span className="font-bold text-indigo-600">₹{resident.monthlyRent.toLocaleString('en-IN')}</span>
              </div>
            </div>

            {/* AI Risk Score Indicator */}
            <div className="flex items-center justify-between text-xs pt-1">
              <span className="text-[11px] text-slate-500">
                AI Default Risk Score:
              </span>
              <span
                className={`font-bold ${
                  resident.riskScore < 30 ? 'text-emerald-600' : 'text-rose-600'
                }`}
              >
                {resident.riskScore}/100 {resident.riskScore < 30 ? '(Low Risk)' : '(High Risk)'}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Complete Resident Profile Drawer / Modal */}
      {selectedResident && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-3xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]">
            {/* Drawer Header */}
            <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-gradient-to-r from-slate-900 to-indigo-950 text-white flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <img
                  src={selectedResident.photoUrl}
                  alt={selectedResident.name}
                  className="h-16 w-16 rounded-full object-cover ring-4 ring-indigo-500/40"
                />
                <div>
                  <div className="flex items-center space-x-2">
                    <h2 className="text-lg font-bold">{selectedResident.name}</h2>
                    {selectedResident.isVerified && <ShieldCheck className="h-4 w-4 text-emerald-400" />}
                  </div>
                  <p className="text-xs text-slate-300">{selectedResident.occupation} at {selectedResident.companyOrCollege}</p>
                  <p className="text-[11px] text-indigo-300 mt-1">
                    {selectedResident.propertyName} • Room {selectedResident.roomNumber} ({selectedResident.bedNumber})
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedResident(null)}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white bg-white/10 hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Navigation Tabs */}
            <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 text-xs font-semibold">
              {[
                { id: 'personal', label: 'Personal Details', icon: User },
                { id: 'docs', label: 'KYC Documents', icon: FileText },
                { id: 'stay', label: 'Stay Info & Rent', icon: CreditCard },
                { id: 'timeline', label: 'Resident Timeline', icon: Activity },
              ].map((tab) => {
                const Icon = tab.icon;
                const active = activeProfileTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveProfileTab(tab.id as any)}
                    className={`flex-1 py-3 flex items-center justify-center space-x-2 border-b-2 transition-all ${
                      active
                        ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400 font-bold bg-white dark:bg-slate-900'
                        : 'border-transparent text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Profile Tab Body */}
            <div className="p-6 overflow-y-auto space-y-4 text-xs">
              {activeProfileTab === 'personal' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-2">
                    <span className="font-bold text-slate-900 dark:text-white block">Contact Info</span>
                    <p className="text-slate-600 dark:text-slate-300">Phone: <strong>{selectedResident.phone}</strong></p>
                    <p className="text-slate-600 dark:text-slate-300">Email: <strong>{selectedResident.email}</strong></p>
                    <p className="text-slate-600 dark:text-slate-300">Blood Group: <strong>{selectedResident.bloodGroup}</strong></p>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-2">
                    <span className="font-bold text-slate-900 dark:text-white block">Guardian & Emergency</span>
                    <p className="text-slate-600 dark:text-slate-300">Guardian: <strong>{selectedResident.guardianName}</strong></p>
                    <p className="text-slate-600 dark:text-slate-300">Guardian Phone: <strong>{selectedResident.guardianPhone}</strong></p>
                    <p className="text-slate-600 dark:text-slate-300">Emergency Call: <strong>{selectedResident.emergencyContact}</strong></p>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-2 sm:col-span-2">
                    <span className="font-bold text-slate-900 dark:text-white block">Identity Details</span>
                    <div className="grid grid-cols-2 gap-2">
                      <p className="text-slate-600 dark:text-slate-300">Aadhaar: <strong>{selectedResident.aadhaarNumber}</strong></p>
                      <p className="text-slate-600 dark:text-slate-300">PAN Card: <strong>{selectedResident.panNumber}</strong></p>
                    </div>
                  </div>
                </div>
              )}

              {activeProfileTab === 'docs' && (
                <div className="space-y-3">
                  {selectedResident.documents.map((doc) => (
                    <div
                      key={doc.id}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 flex items-center justify-between"
                    >
                      <div className="flex items-center space-x-3">
                        <FileText className="h-5 w-5 text-indigo-500" />
                        <div>
                          <p className="font-bold text-slate-800 dark:text-slate-200">{doc.title}</p>
                          <p className="text-[10px] text-slate-400">Uploaded {doc.uploadedDate} • Verified</p>
                        </div>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700">
                        Verified PDF
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {activeProfileTab === 'stay' && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-1">
                    <span className="text-[10px] text-slate-400">Monthly Rent</span>
                    <p className="font-bold text-indigo-600 text-base">₹{selectedResident.monthlyRent.toLocaleString('en-IN')}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-1">
                    <span className="text-[10px] text-slate-400">Security Deposit Held</span>
                    <p className="font-bold text-emerald-600 text-base">₹{selectedResident.securityDeposit.toLocaleString('en-IN')}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-1">
                    <span className="text-[10px] text-slate-400">Check-in Date</span>
                    <p className="font-bold text-slate-800 dark:text-slate-200">{selectedResident.checkInDate}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 space-y-1">
                    <span className="text-[10px] text-slate-400">Current Rent Status</span>
                    <p className="font-bold text-rose-600">{selectedResident.rentStatus}</p>
                  </div>
                </div>
              )}

              {activeProfileTab === 'timeline' && (
                <div className="space-y-3">
                  {selectedResident.timeline.map((event) => (
                    <div
                      key={event.id}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 flex items-start space-x-3"
                    >
                      <Clock className="h-4 w-4 text-indigo-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="flex items-center space-x-2 font-bold text-slate-800 dark:text-slate-200">
                          <span>{event.title}</span>
                          <span className="text-[10px] text-slate-400">({event.date})</span>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 mt-0.5">{event.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add New Resident Modal */}
      {showAddResidentModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">Register New Resident</h3>
              <button onClick={() => setShowAddResidentModal(false)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); setShowAddResidentModal(false); }} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Full Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Rahul Verma"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                    required
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+91 98765 43210"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="email@example.com"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Government ID (Aadhaar/PAN)</label>
                  <input
                    type="text"
                    placeholder="XXXX XXXX XXXX"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Room</label>
                  <input
                    type="text"
                    placeholder="e.g. 104"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                    required
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Bed No.</label>
                  <input
                    type="text"
                    placeholder="e.g. 104-A"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                    required
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Monthly Rent</label>
                  <input
                    type="number"
                    placeholder="₹ 15000"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                    required
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowAddResidentModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-medium hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
                >
                  Register Resident
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
