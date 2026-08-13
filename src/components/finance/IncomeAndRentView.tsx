import React, { useState } from 'react';
import {
  IndianRupee,
  Search,
  Plus,
  Send,
  FileText,
  CheckCircle2,
  Clock,
  AlertCircle,
  MessageSquare,
  Sparkles,
  X,
} from 'lucide-react';
import { RentPaymentRecord, RentStatus } from '../../types';
import { generateSmartRentReminder } from '../../lib/aiClient';

interface IncomeAndRentViewProps {
  rentPayments: RentPaymentRecord[];
  selectedPropertyId: string;
  onRecordRentPayment: (recordId: string, paidAmount: number, method: string) => void;
}

export const IncomeAndRentView: React.FC<IncomeAndRentViewProps> = ({
  rentPayments,
  selectedPropertyId,
  onRecordRentPayment,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedReceipt, setSelectedReceipt] = useState<RentPaymentRecord | null>(null);
  const [whatsappModal, setWhatsappModal] = useState<{ record: RentPaymentRecord; text: string } | null>(null);
  const [loadingReminder, setLoadingReminder] = useState(false);
  const [showCollectRentModal, setShowCollectRentModal] = useState(false);

  const filteredPayments = rentPayments.filter((pmt) => {
    const matchesProperty = selectedPropertyId === 'all' || pmt.propertyId === selectedPropertyId;
    const matchesSearch =
      pmt.residentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pmt.roomNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || pmt.status === statusFilter;
    return matchesProperty && matchesSearch && matchesStatus;
  });

  const totalCollected = filteredPayments.filter((p) => p.status === 'Paid').reduce((acc, p) => acc + p.paidAmount, 0);
  const totalPending = filteredPayments.filter((p) => p.status !== 'Paid').reduce((acc, p) => acc + p.dueAmount, 0);

  const handleGenerateReminder = async (record: RentPaymentRecord) => {
    setLoadingReminder(true);
    const msg = await generateSmartRentReminder({
      residentName: record.residentName,
      amountDue: record.dueAmount || record.totalAmount,
      dueMonth: record.month,
      daysOverdue: 3,
    });
    setWhatsappModal({ record, text: msg });
    setLoadingReminder(false);
  };

  return (
    <div className="space-y-6 pb-8 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">Rent Collection & Income Hub</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Automated rent calculations, UPI receipts, late fee penalties, and AI WhatsApp rent reminders.
            </p>
          </div>
          <button 
            onClick={() => setShowCollectRentModal(true)}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold shadow-md shadow-indigo-500/20 flex items-center space-x-1.5 transition-all flex-shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Collect Rent</span>
          </button>
        </div>

        <div className="flex items-center space-x-2 text-xs font-semibold">
          <div className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
            Collected: <strong>₹{totalCollected.toLocaleString('en-IN')}</strong>
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-rose-50 text-rose-700 dark:bg-rose-950 dark:text-rose-300">
            Overdue: <strong>₹{totalPending.toLocaleString('en-IN')}</strong>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs text-xs">
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search resident name or room..."
            className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 focus:outline-none"
          />
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto overflow-x-auto">
          {['all', 'Paid', 'Pending', 'Overdue'].map((s) => (
            <button
              key={s}
              onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-xl font-semibold whitespace-nowrap transition-all ${
                statusFilter === s
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200'
              }`}
            >
              {s === 'all' ? 'All Status' : s}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/60 text-slate-500 font-semibold uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
              <tr>
                <th className="px-4 py-3">Resident & Room</th>
                <th className="px-4 py-3">Property</th>
                <th className="px-4 py-3">Month</th>
                <th className="px-4 py-3">Rent Breakdown</th>
                <th className="px-4 py-3">Total Due</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-300">
              {filteredPayments.map((pmt) => (
                <tr key={pmt.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors">
                  <td className="px-4 py-3">
                    <p className="font-bold text-slate-900 dark:text-white">{pmt.residentName}</p>
                    <p className="text-[10px] text-slate-400">Room {pmt.roomNumber}</p>
                  </td>
                  <td className="px-4 py-3">{pmt.propertyName}</td>
                  <td className="px-4 py-3 font-medium">{pmt.month}</td>
                  <td className="px-4 py-3 text-[11px]">
                    ₹{pmt.rentAmount} (Rent) {pmt.foodCharges > 0 && `+ ₹${pmt.foodCharges} (Food)`}
                    {pmt.lateFees > 0 && <span className="block text-rose-500 font-semibold">+ ₹{pmt.lateFees} Late Fee</span>}
                  </td>
                  <td className="px-4 py-3 font-bold text-slate-900 dark:text-white">
                    ₹{pmt.totalAmount.toLocaleString('en-IN')}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        pmt.status === 'Paid'
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300'
                          : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                      }`}
                    >
                      {pmt.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right space-x-1.5">
                    {pmt.status === 'Paid' ? (
                      <button
                        onClick={() => setSelectedReceipt(pmt)}
                        className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-slate-800 text-indigo-600 font-semibold text-[11px] hover:bg-indigo-100"
                      >
                        Receipt
                      </button>
                    ) : (
                      <>
                        <button
                          onClick={() => onRecordRentPayment(pmt.id, pmt.totalAmount, 'UPI')}
                          className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-semibold text-[11px] hover:bg-emerald-700"
                        >
                          Mark Paid
                        </button>
                        <button
                          onClick={() => handleGenerateReminder(pmt)}
                          className="px-2.5 py-1 rounded-lg bg-purple-600 text-white font-semibold text-[11px] hover:bg-purple-700 inline-flex items-center space-x-1"
                        >
                          <Sparkles className="h-3 w-3" />
                          <span>WhatsApp</span>
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* GST Receipt Modal */}
      {selectedReceipt && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <FileText className="h-5 w-5 text-indigo-600" />
                <h3 className="font-bold text-base text-slate-900 dark:text-white">Official Tax Invoice / Receipt</h3>
              </div>
              <button onClick={() => setSelectedReceipt(null)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2 text-xs">
              <div className="flex justify-between font-bold text-slate-900 dark:text-white">
                <span>Receipt No: REC-2026-9901</span>
                <span>Date: {selectedReceipt.paidDate || '2026-08-01'}</span>
              </div>
              <p className="text-slate-600 dark:text-slate-300">Property: <strong>{selectedReceipt.propertyName}</strong></p>
              <p className="text-slate-600 dark:text-slate-300">Resident: <strong>{selectedReceipt.residentName} (Room {selectedReceipt.roomNumber})</strong></p>
              <div className="border-t border-slate-200 dark:border-slate-700 my-2 pt-2 space-y-1">
                <div className="flex justify-between">
                  <span>Base Rent ({selectedReceipt.month})</span>
                  <span>₹{selectedReceipt.rentAmount}</span>
                </div>
                {selectedReceipt.foodCharges > 0 && (
                  <div className="flex justify-between">
                    <span>Food & Catering Charges</span>
                    <span>₹{selectedReceipt.foodCharges}</span>
                  </div>
                )}
                <div className="flex justify-between font-bold text-slate-900 dark:text-white text-sm pt-2 border-t border-slate-200">
                  <span>Total Amount Paid</span>
                  <span className="text-emerald-600">₹{selectedReceipt.paidAmount.toLocaleString('en-IN')}</span>
                </div>
              </div>
              <p className="text-[10px] text-slate-400">Payment Ref: {selectedReceipt.transactionId || 'UPI/88129031'}</p>
            </div>

            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setSelectedReceipt(null)}
                className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold text-xs"
              >
                Download / Print PDF
              </button>
            </div>
          </div>
        </div>
      )}

      {/* WhatsApp AI Reminder Modal */}
      {whatsappModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div className="flex items-center space-x-2">
                <MessageSquare className="h-5 w-5 text-emerald-500" />
                <h3 className="font-bold text-base text-slate-900 dark:text-white">AI WhatsApp Reminder Draft</h3>
              </div>
              <button onClick={() => setWhatsappModal(null)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-200 space-y-2">
              <p className="font-mono text-xs whitespace-pre-wrap">{whatsappModal.text}</p>
            </div>

            <div className="flex justify-end space-x-2 text-xs">
              <button
                onClick={() => setWhatsappModal(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-medium"
              >
                Close
              </button>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(whatsappModal.text)}`}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold flex items-center space-x-1"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Open in WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Collect Rent Modal */}
      {showCollectRentModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <h3 className="font-bold text-base text-slate-900 dark:text-white">Record Rent Collection</h3>
              <button onClick={() => setShowCollectRentModal(false)} className="p-1 text-slate-400 hover:text-slate-600">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); setShowCollectRentModal(false); }} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Resident Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Rahul Verma"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                    required
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Room / Bed No.</label>
                  <input
                    type="text"
                    placeholder="e.g. 102-Single"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Rent Month</label>
                  <select className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
                    <option value="August 2026">August 2026</option>
                    <option value="September 2026">September 2026</option>
                    <option value="October 2026">October 2026</option>
                  </select>
                </div>
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Total Amount (₹)</label>
                  <input
                    type="number"
                    placeholder="₹ 15000"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Late Fine (₹) [Optional]</label>
                  <input
                    type="number"
                    placeholder="₹ 0"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-600 dark:text-slate-400 mb-1">Payment Method</label>
                  <select className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100">
                    <option value="UPI">UPI</option>
                    <option value="Bank Transfer">Bank Transfer</option>
                    <option value="Cash">Cash</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowCollectRentModal(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 font-medium hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold flex items-center space-x-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Mark as Paid & Generate Receipt</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
