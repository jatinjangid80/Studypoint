import React from 'react';
import {
  Building2,
  Users,
  UserCheck,
  Percent,
  IndianRupee,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckCircle2,
  Clock,
  Plus,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { Property, Resident, Complaint } from '../../types';

interface DashboardViewProps {
  properties: Property[];
  residents: Resident[];
  complaints: Complaint[];
  selectedPropertyId: string;
  onOpenQuickActions: () => void;
  onOpenAiAssistant: () => void;
  onSelectTab: (tab: any) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  properties = [],
  residents = [],
  complaints = [],
  selectedPropertyId,
  onOpenQuickActions,
  onOpenAiAssistant,
  onSelectTab,
}) => {
  const safeProperties = properties || [];
  const safeResidents = residents || [];
  const safeComplaints = complaints || [];

  // Filter metrics based on selectedPropertyId
  const activeProperties =
    selectedPropertyId === 'all'
      ? safeProperties
      : safeProperties.filter((p) => p.id === selectedPropertyId);

  const totalPropsCount = activeProperties.length;
  const totalBeds = activeProperties.reduce((acc, p) => acc + p.stats.totalBeds, 0);
  const occupiedBeds = activeProperties.reduce((acc, p) => acc + p.stats.occupiedBeds, 0);
  const occupancyRate = totalBeds > 0 ? Math.round((occupiedBeds / totalBeds) * 100) : 0;
  const monthlyRevenue = activeProperties.reduce((acc, p) => acc + p.stats.monthlyRevenue, 0);
  const monthlyExpenses = activeProperties.reduce((acc, p) => acc + p.stats.monthlyExpenses, 0);
  const monthlyProfit = monthlyRevenue - monthlyExpenses;
  const pendingRent = activeProperties.reduce((acc, p) => acc + p.stats.pendingRent, 0);
  const securityDeposits = activeProperties.reduce((acc, p) => acc + p.stats.securityDepositHeld, 0);

  // Financial Chart Data
  const financialChartData = [
    { month: 'Mar', revenue: 2100000, expenses: 950000, profit: 1150000 },
    { month: 'Apr', revenue: 2250000, expenses: 980000, profit: 1270000 },
    { month: 'May', revenue: 2380000, expenses: 1020000, profit: 1360000 },
    { month: 'Jun', revenue: 2450000, expenses: 1050000, profit: 1400000 },
    { month: 'Jul', revenue: 2510000, expenses: 1060000, profit: 1450000 },
    { month: 'Aug', revenue: monthlyRevenue, expenses: monthlyExpenses, profit: monthlyProfit },
  ];

  // Property Performance Bar Data
  const propertyPerformanceData = safeProperties.map((p) => ({
    name: p.name.split(' ')[0],
    occupancy: p.stats.occupancyRate,
    revenue: Math.round(p.stats.monthlyRevenue / 1000), // in Thousands
  }));

  const overdueResidents = safeResidents.filter((r) => r.rentStatus === 'Overdue');
  const pendingComplaints = safeComplaints.filter((c) => c.status !== 'Completed');

  return (
    <div className="space-y-6 pb-8 animate-in fade-in duration-200">

      {/* Main KPI Metrics Grid - Geometric Balance Style */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-2">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-100 dark:border-slate-800 shadow-xs">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider mb-1">Total Properties</p>
          <div className="flex items-end justify-between">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{totalPropsCount}</h3>
            <span className="text-green-500 text-xs font-medium">+2 This Month</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-100 dark:border-slate-800 shadow-xs">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider mb-1">Total Residents</p>
          <div className="flex items-end justify-between">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">{occupiedBeds}</h3>
            <span className="text-indigo-500 text-xs font-medium">{occupancyRate}% Occupancy</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-100 dark:border-slate-800 shadow-xs">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider mb-1">Monthly Revenue</p>
          <div className="flex items-end justify-between">
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">₹{(monthlyRevenue / 100000).toFixed(2)}L</h3>
            <span className="text-green-500 text-xs font-medium">+12.4% MoM</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-xl border border-slate-100 dark:border-slate-800 shadow-xs">
          <p className="text-xs text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider mb-1">Pending Rent</p>
          <div className="flex items-end justify-between">
            <h3 className="text-2xl font-bold text-rose-500">₹{(pendingRent / 100000).toFixed(2)}L</h3>
            <span className="text-rose-400 text-xs font-medium">{overdueResidents.length} Late Payments</span>
          </div>
        </div>
      </div>

      {/* Analytics Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue vs Expense Trend Area Chart */}
        <div className="lg:col-span-2 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">Revenue vs Expense vs Profit</h3>
              <p className="text-xs text-slate-400">Monthly financial performance across all properties (in ₹ Lakhs)</p>
            </div>
            <button
              onClick={() => onSelectTab('accounting')}
              className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center space-x-1"
            >
              <span>View Ledger</span>
              <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={financialChartData}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis
                  stroke="#94a3b8"
                  fontSize={11}
                  tickLine={false}
                  tickFormatter={(v) => `₹${(v / 100000).toFixed(0)}L`}
                />
                <Tooltip
                  formatter={(value: any) => [`₹${(Number(value) / 100000).toFixed(2)} Lakhs`, '']}
                  contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff', fontSize: '12px', border: 'none' }}
                />
                <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#6366f1" strokeWidth={2} fillOpacity={1} fill="url(#colorRev)" />
                <Area type="monotone" dataKey="profit" name="Profit" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorProfit)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Property Performance Bar Chart */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">Property Occupancy Rate</h3>
              <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-full">
                Target: &gt;90%
              </span>
            </div>

            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={propertyPerformanceData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={10} tickLine={false} />
                  <YAxis stroke="#94a3b8" fontSize={10} domain={[0, 100]} tickLine={false} tickFormatter={(v) => `${v}%`} />
                  <Tooltip
                    formatter={(v: any) => [`${v}% Occupied`, '']}
                    contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', color: '#fff', fontSize: '12px' }}
                  />
                  <Bar dataKey="occupancy" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
            <span>Highest: Skyline Elite (94%)</span>
            <button onClick={() => onSelectTab('properties')} className="text-indigo-600 font-semibold hover:underline">
              View All Properties
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Section: Recent Activity, Overdue Payments & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Overdue Rent List */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <AlertCircle className="h-4 w-4 text-rose-500" />
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">Rent Overdue Alerts</h3>
            </div>
            <button onClick={() => onSelectTab('rent')} className="text-xs text-indigo-600 font-semibold hover:underline">
              View All ({overdueResidents.length})
            </button>
          </div>

          <div className="space-y-3">
            {overdueResidents.map((r) => (
              <div
                key={r.id}
                className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs"
              >
                <div className="flex items-center space-x-2.5">
                  <img src={r.photoUrl} alt={r.name} className="h-8 w-8 rounded-full object-cover" />
                  <div>
                    <p className="font-bold text-slate-800 dark:text-slate-100">{r.name}</p>
                    <p className="text-[10px] text-slate-400">{r.propertyName} • Room {r.roomNumber}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-rose-600">₹{r.monthlyRent.toLocaleString('en-IN')}</p>
                  <p className="text-[10px] text-amber-600 font-semibold">Overdue</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Maintenance / Complaint Status */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-amber-500" />
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">Pending Complaints & Tasks</h3>
            </div>
            <button onClick={() => onSelectTab('maintenance')} className="text-xs text-indigo-600 font-semibold hover:underline">
              Open Board
            </button>
          </div>

          <div className="space-y-3">
            {pendingComplaints.map((c) => (
              <div
                key={c.id}
                className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 text-xs space-y-1"
              >
                <div className="flex items-center justify-between font-bold text-slate-800 dark:text-slate-100">
                  <span>{c.title}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[9px] ${
                      c.priority === 'High' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'
                    }`}
                  >
                    {c.priority}
                  </span>
                </div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">
                  {c.propertyName} • Room {c.roomNumber} ({c.status})
                </p>
              </div>
            ))}
          </div>
        </div>


      </div>
    </div>
  );
};
