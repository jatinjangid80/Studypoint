import React, { useState } from 'react';
import {
  FileSpreadsheet,
  Download,
  IndianRupee,
  TrendingUp,
  TrendingDown,
  Building2,
  CheckCircle2,
  PieChart as PieIcon,
} from 'lucide-react';
import { Property, Expense, RentPaymentRecord } from '../../types';

interface AccountingLedgerViewProps {
  properties: Property[];
  expenses: Expense[];
  rentPayments: RentPaymentRecord[];
  selectedPropertyId: string;
}

export const AccountingLedgerView: React.FC<AccountingLedgerViewProps> = ({
  properties = [],
  expenses = [],
  rentPayments = [],
  selectedPropertyId,
}) => {
  const [activeLedgerTab, setActiveLedgerTab] = useState<'pnl' | 'cashbook' | 'gst' | 'balance'>('pnl');

  const safeProperties = properties || [];
  const activeProperties =
    selectedPropertyId === 'all'
      ? safeProperties
      : safeProperties.filter((p) => p.id === selectedPropertyId);

  const totalRevenue = activeProperties.reduce((acc, p) => acc + p.stats.monthlyRevenue, 0);
  const totalExpenses = activeProperties.reduce((acc, p) => acc + p.stats.monthlyExpenses, 0);
  const netProfit = totalRevenue - totalExpenses;

  return (
    <div className="space-y-6 pb-8 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Accounting & Double-Entry Ledger</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Real-time Profit & Loss statement, cash book reconciliation, security deposit escrow, and GST filing ledger.
          </p>
        </div>

        <button
          onClick={() => alert('Generating StudyPilot Audit CSV Export...')}
          className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 text-xs font-semibold shadow-md flex items-center space-x-1.5 self-start sm:self-auto"
        >
          <Download className="h-4 w-4" />
          <span>Export Financials (CSV/PDF)</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex rounded-2xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-semibold">
        {[
          { id: 'pnl', label: 'Profit & Loss Statement' },
          { id: 'cashbook', label: 'Daily Cash Book' },
          { id: 'gst', label: 'GST Tax Filings' },
          { id: 'balance', label: 'Balance Sheet & Escrow' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveLedgerTab(tab.id as any)}
            className={`flex-1 py-2.5 rounded-xl transition-all ${
              activeLedgerTab === tab.id
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 font-bold shadow-xs'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Financial Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <span className="text-xs text-slate-400 font-medium">Gross Gross Revenue</span>
          <p className="text-xl font-bold text-slate-900 dark:text-white mt-1">₹{totalRevenue.toLocaleString('en-IN')}</p>
          <span className="text-[10px] text-emerald-600 font-semibold">+14.2% Growth YTD</span>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <span className="text-xs text-slate-400 font-medium">Total Operating Costs</span>
          <p className="text-xl font-bold text-amber-600 mt-1">₹{totalExpenses.toLocaleString('en-IN')}</p>
          <span className="text-[10px] text-slate-400">Fixed + Variable OpEx</span>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <span className="text-xs text-slate-400 font-medium">Net Profit Margin</span>
          <p className="text-xl font-bold text-emerald-600 mt-1">₹{netProfit.toLocaleString('en-IN')}</p>
          <span className="text-[10px] text-emerald-600 font-bold">61.2% Net Margin</span>
        </div>
      </div>

      {/* Ledger Body */}
      {activeLedgerTab === 'pnl' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4 text-xs">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
            Income & Expenditure Ledger (August 2026)
          </h3>

          <div className="space-y-2">
            <p className="font-bold text-indigo-600 uppercase text-[10px] tracking-wider">A. Revenue Credits</p>
            <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
              <span>Monthly Room Rent Collections</span>
              <span className="font-bold">₹{(totalRevenue * 0.85).toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
              <span>Food, Laundry & Electricity Surcharges</span>
              <span className="font-bold">₹{(totalRevenue * 0.15).toLocaleString('en-IN')}</span>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <p className="font-bold text-amber-600 uppercase text-[10px] tracking-wider">B. Operating Expenses (OpEx)</p>
            <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
              <span>Property Rent & Building Leases</span>
              <span className="font-bold">₹{(totalExpenses * 0.4).toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
              <span>Staff Salaries & Payroll</span>
              <span className="font-bold">₹{(totalExpenses * 0.25).toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
              <span>Electricity, Water & WiFi Utilities</span>
              <span className="font-bold">₹{(totalExpenses * 0.2).toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
              <span>Food Groceries & Kitchen Logistics</span>
              <span className="font-bold">₹{(totalExpenses * 0.15).toLocaleString('en-IN')}</span>
            </div>
          </div>

          <div className="flex justify-between pt-4 font-bold text-sm text-slate-900 dark:text-white border-t-2 border-slate-200 dark:border-slate-700">
            <span>Net Operating Profit (A - B)</span>
            <span className="text-emerald-600">₹{netProfit.toLocaleString('en-IN')}</span>
          </div>
        </div>
      )}

      {activeLedgerTab === 'cashbook' && (
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3 text-xs">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">Daily Cash & Bank Reconciliation</h3>
          <p className="text-slate-500">Live feeds from HDFC Business Account (9920XXXX88) and Razorpay UPI PG Gateway.</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
              <span className="font-bold text-slate-800 dark:text-slate-100">HDFC Business Current Account</span>
              <p className="text-base font-bold text-indigo-600">₹18,40,500.00</p>
              <p className="text-[10px] text-slate-400">Reconciled 10 mins ago • Auto-Synced</p>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
              <span className="font-bold text-slate-800 dark:text-slate-100">ICICI Escrow (Security Deposits)</span>
              <p className="text-base font-bold text-emerald-600">₹24,00,000.00</p>
              <p className="text-[10px] text-slate-400">Ring-fenced tenant deposit reserve</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
