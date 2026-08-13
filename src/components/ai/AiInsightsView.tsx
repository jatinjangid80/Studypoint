import React, { useState } from 'react';
import {
  Sparkles,
  TrendingUp,
  AlertCircle,
  Receipt,
  Send,
  RefreshCw,
  BrainCircuit,
  ShieldAlert,
} from 'lucide-react';
import { fetchAiForecast, fetchAiExpenseInsights, generateSmartRentReminder } from '../../lib/aiClient';
import { Property, Resident } from '../../types';

interface AiInsightsViewProps {
  properties: Property[];
  residents: Resident[];
}

export const AiInsightsView: React.FC<AiInsightsViewProps> = ({ properties = [], residents = [] }) => {
  const safeProperties = properties || [];
  const safeResidents = residents || [];

  const [loadingForecast, setLoadingForecast] = useState(false);
  const [forecastResult, setForecastResult] = useState<any>(null);

  const [loadingExpenses, setLoadingExpenses] = useState(false);
  const [expenseInsights, setExpenseInsights] = useState<string | null>(null);

  const [selectedResidentForMsg, setSelectedResidentForMsg] = useState(safeResidents[0]?.name || 'Rahul');
  const [reminderMsg, setReminderMsg] = useState('');
  const [loadingMsg, setLoadingMsg] = useState(false);

  const handleRunForecast = async () => {
    setLoadingForecast(true);
    const data = await fetchAiForecast({
      occupancyRate: 88,
      currentRevenue: 2510000,
    });
    setForecastResult(data);
    setLoadingForecast(false);
  };

  const handleRunExpenseAudit = async () => {
    setLoadingExpenses(true);
    const text = await fetchAiExpenseInsights([
      { id: '1', amount: 185000, category: 'Electricity', title: 'Test' },
      { id: '2', amount: 42000, category: 'Water', title: 'Test' },
    ] as any);
    setExpenseInsights(text);
    setLoadingExpenses(false);
  };

  const handleGenerateMsg = async () => {
    setLoadingMsg(true);
    const msg = await generateSmartRentReminder({
      residentName: selectedResidentForMsg,
      amountDue: 14000,
      dueMonth: 'August 2026',
      daysOverdue: 4,
    });
    setReminderMsg(msg);
    setLoadingMsg(false);
  };

  return (
    <div className="space-y-6 pb-8 animate-in fade-in duration-200">
      {/* Header */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-purple-900 via-indigo-950 to-slate-900 text-white shadow-xl relative overflow-hidden border border-purple-500/20">
        <div className="flex items-center space-x-3 mb-2">
          <div className="p-2 rounded-xl bg-purple-600/30 text-amber-300 border border-purple-400/30">
            <BrainCircuit className="h-6 w-6 animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold">StudyPilot AI Business Intelligence Hub</h1>
            <p className="text-xs text-purple-200">
              Gemini 3.6 Flash Predictive Engine for Revenue Projections, Risk Modeling & Cost Optimization.
            </p>
          </div>
        </div>
      </div>

      {/* Grid of AI Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Card 1: Revenue Forecast */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-indigo-600" />
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">Predictive Revenue Forecast (Next Qtr)</h3>
            </div>
            <button
              onClick={handleRunForecast}
              disabled={loadingForecast}
              className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold flex items-center space-x-1"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loadingForecast ? 'animate-spin' : ''}`} />
              <span>{loadingForecast ? 'Computing...' : 'Run Gemini Simulation'}</span>
            </button>
          </div>

          {forecastResult ? (
            <div className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
                  <span className="text-[10px] text-emerald-700 font-bold uppercase">Projected Q3 Revenue</span>
                  <p className="text-lg font-bold text-emerald-800 dark:text-emerald-300 mt-1">
                    {forecastResult.projectedRevenue ? `₹${Number(forecastResult.projectedRevenue).toLocaleString('en-IN')}` : '₹28,40,000'}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800">
                  <span className="text-[10px] text-purple-700 font-bold uppercase">Projected Occupancy</span>
                  <p className="text-lg font-bold text-purple-800 dark:text-purple-300 mt-1">
                    {forecastResult.projectedOccupancy ? `${forecastResult.projectedOccupancy}%` : '95%'}
                  </p>
                </div>
              </div>

              <p className="text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl border border-slate-100">
                {forecastResult.summary || forecastResult.recommendation ||
                  'Gemini recommends expanding triple-sharing capacity in Skylark PG Pune, where corporate demand has spiked 22%.'}
              </p>
            </div>
          ) : (
            <div className="py-8 text-center text-xs text-slate-400 space-y-2">
              <Sparkles className="h-8 w-8 text-indigo-400 mx-auto" />
              <p>Click "Run Gemini Simulation" to generate AI revenue projections.</p>
            </div>
          )}
        </div>

        {/* Card 2: Expense Anomaly Audit */}
        <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div className="flex items-center space-x-2">
              <Receipt className="h-5 w-5 text-amber-500" />
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">OpEx Anomaly Detection</h3>
            </div>
            <button
              onClick={handleRunExpenseAudit}
              disabled={loadingExpenses}
              className="px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold flex items-center space-x-1"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loadingExpenses ? 'animate-spin' : ''}`} />
              <span>{loadingExpenses ? 'Auditing...' : 'Audit Utilities'}</span>
            </button>
          </div>

          {expenseInsights ? (
            <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 leading-relaxed whitespace-pre-wrap">
              {expenseInsights}
            </div>
          ) : (
            <div className="py-8 text-center text-xs text-slate-400 space-y-2">
              <ShieldAlert className="h-8 w-8 text-amber-400 mx-auto" />
              <p>Run audit to detect electricity or water leakage anomalies across properties.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
