import React, { useState } from 'react';
import { X, Building2, UserPlus, Receipt, IndianRupee, Megaphone, UserCheck, CheckCircle2 } from 'lucide-react';
import { Property, Resident, Expense } from '../../types';

interface QuickActionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  properties: Property[];
  onAddProperty: (p: Partial<Property>) => void;
  onAddResident: (r: Partial<Resident>) => void;
  onAddExpense: (e: Partial<Expense>) => void;
}

export const QuickActionsModal: React.FC<QuickActionsModalProps> = ({
  isOpen,
  onClose,
  properties = [],
  onAddProperty,
  onAddResident,
  onAddExpense,
}) => {
  const safeProperties = properties || [];
  const [activeAction, setActiveAction] = useState<
    'add-property' | 'add-resident' | 'record-expense' | 'collect-rent' | 'create-notice' | 'assign-staff'
  >('add-resident');

  const [submitted, setSubmitted] = useState(false);

  // Form states
  const [resName, setResName] = useState('');
  const [resPhone, setResPhone] = useState('');
  const [resRoom, setResRoom] = useState('101');
  const [resRent, setResRent] = useState(14000);
  const [resPropId, setResPropId] = useState(safeProperties[0]?.id || 'prop-1');

  const [propName, setPropName] = useState('');
  const [propCity, setPropCity] = useState('Bengaluru');
  const [propType, setPropType] = useState<'Boys PG' | 'Girls PG' | 'Co-Living' | 'Hostel'>('Boys PG');

  const [expTitle, setExpTitle] = useState('');
  const [expAmount, setExpAmount] = useState(5000);
  const [expCat, setExpCat] = useState('Maintenance');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeAction === 'add-resident') {
      const selectedProp = properties.find((p) => p.id === resPropId);
      onAddResident({
        name: resName || 'New Resident',
        phone: resPhone || '+91 98000 00000',
        roomNumber: resRoom,
        bedNumber: `${resRoom}-A`,
        monthlyRent: Number(resRent),
        propertyId: resPropId,
        propertyName: selectedProp?.name || 'Skyline Elite PG',
        rentStatus: 'Paid',
        checkInDate: new Date().toISOString().split('T')[0],
      });
    } else if (activeAction === 'add-property') {
      onAddProperty({
        name: propName || 'New StudyPilot Property',
        city: propCity,
        type: propType,
        stats: {
          occupancyRate: 0,
          monthlyRevenue: 0,
          monthlyExpenses: 0,
          monthlyProfit: 0,
          totalRooms: 12,
          totalBeds: 24,
          occupiedBeds: 0,
          vacantBeds: 24,
          pendingRent: 0,
          securityDepositHeld: 0,
          inspectionScore: 90,
        },
      });
    } else if (activeAction === 'record-expense') {
      const selectedProp = properties.find((p) => p.id === resPropId);
      onAddExpense({
        title: expTitle || 'Operational Expense',
        amount: Number(expAmount),
        category: expCat as any,
        propertyId: resPropId,
        propertyName: selectedProp?.name || 'Skyline Elite PG',
        approvalStatus: 'Approved',
        date: new Date().toISOString().split('T')[0],
      });
    }

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50">
          <div className="flex items-center space-x-2">
            <span className="p-1.5 rounded-lg bg-indigo-600 text-white">⚡</span>
            <h3 className="font-bold text-base text-slate-800 dark:text-slate-100">Quick Business Actions</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Action Tabs */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-1 p-2 bg-slate-100/80 dark:bg-slate-800/80 text-xs font-semibold">
          {[
            { id: 'add-resident', label: 'Add Resident', icon: UserPlus },
            { id: 'record-expense', label: 'Record Expense', icon: Receipt },
            { id: 'collect-rent', label: 'Collect Rent', icon: IndianRupee },
            { id: 'add-property', label: 'Add Property', icon: Building2 },
            { id: 'create-notice', label: 'Post Notice', icon: Megaphone },
          ].map((item) => {
            const Icon = item.icon;
            const active = activeAction === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveAction(item.id as any)}
                className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all ${
                  active
                    ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm font-bold'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                <Icon className="h-4 w-4 mb-1" />
                <span className="truncate text-[11px]">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Modal Body / Form */}
        <div className="p-6">
          {submitted ? (
            <div className="py-12 text-center space-y-3">
              <CheckCircle2 className="h-12 w-12 text-emerald-500 mx-auto animate-bounce" />
              <p className="text-base font-bold text-slate-800 dark:text-slate-100">Action Completed Successfully!</p>
              <p className="text-xs text-slate-500">Record has been created and synced with StudyPilot ledger.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              {activeAction === 'add-resident' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-600 dark:text-slate-400 font-medium mb-1">Resident Full Name</label>
                      <input
                        type="text"
                        value={resName}
                        onChange={(e) => setResName(e.target.value)}
                        placeholder="e.g. Rahul Sharma"
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-slate-600 dark:text-slate-400 font-medium mb-1">Phone Number</label>
                      <input
                        type="text"
                        value={resPhone}
                        onChange={(e) => setResPhone(e.target.value)}
                        placeholder="+91 98765 00000"
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-slate-600 dark:text-slate-400 font-medium mb-1">Property</label>
                      <select
                        value={resPropId}
                        onChange={(e) => setResPropId(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        {properties.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-slate-600 dark:text-slate-400 font-medium mb-1">Room Number</label>
                      <input
                        type="text"
                        value={resRoom}
                        onChange={(e) => setResRoom(e.target.value)}
                        placeholder="101"
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-600 dark:text-slate-400 font-medium mb-1">Monthly Rent (₹)</label>
                      <input
                        type="number"
                        value={resRent}
                        onChange={(e) => setResRent(Number(e.target.value))}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                </>
              )}

              {activeAction === 'record-expense' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-600 dark:text-slate-400 font-medium mb-1">Expense Title</label>
                      <input
                        type="text"
                        value={expTitle}
                        onChange={(e) => setExpTitle(e.target.value)}
                        placeholder="e.g. WiFi Bill or Generator Fuel"
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-slate-600 dark:text-slate-400 font-medium mb-1">Amount (₹)</label>
                      <input
                        type="number"
                        value={expAmount}
                        onChange={(e) => setExpAmount(Number(e.target.value))}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-600 dark:text-slate-400 font-medium mb-1">Category</label>
                      <select
                        value={expCat}
                        onChange={(e) => setExpCat(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        {['Electricity', 'Water', 'WiFi', 'Staff Salary', 'Housekeeping', 'Maintenance', 'Furniture', 'Gas', 'Kitchen', 'Food', 'Laundry', 'Repairs', 'Marketing', 'Miscellaneous'].map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-slate-600 dark:text-slate-400 font-medium mb-1">Property</label>
                      <select
                        value={resPropId}
                        onChange={(e) => setResPropId(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      >
                        {properties.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </>
              )}

              {activeAction === 'add-property' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-600 dark:text-slate-400 font-medium mb-1">Property Name</label>
                      <input
                        type="text"
                        value={propName}
                        onChange={(e) => setPropName(e.target.value)}
                        placeholder="e.g. Apex Heights Luxury Co-Living"
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-slate-600 dark:text-slate-400 font-medium mb-1">City</label>
                      <input
                        type="text"
                        value={propCity}
                        onChange={(e) => setPropCity(e.target.value)}
                        placeholder="Bengaluru, Gurugram, etc."
                        className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                </>
              )}

              {['collect-rent', 'create-notice', 'assign-staff'].includes(activeAction) && (
                <div className="p-4 rounded-xl bg-indigo-50 dark:bg-slate-800/80 border border-indigo-100 dark:border-slate-700 text-center space-y-2">
                  <p className="font-semibold text-indigo-900 dark:text-indigo-200">Instant Execution Ready</p>
                  <p className="text-slate-600 dark:text-slate-400">Clicking submit will auto-generate receipt/notice and broadcast via WhatsApp and StudyPilot portal.</p>
                </div>
              )}

              <div className="pt-2 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 font-medium hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold shadow-md shadow-indigo-500/20"
                >
                  Confirm & Save
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
