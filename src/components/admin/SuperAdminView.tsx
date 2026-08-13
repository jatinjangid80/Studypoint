import React, { useState } from 'react';
import {
  ShieldCheck,
  Building2,
  Users,
  CreditCard,
  Key,
  CheckCircle2,
  Sparkles,
  Lock,
} from 'lucide-react';

export const SuperAdminView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'tenants' | 'plans' | 'permissions' | 'audit'>('tenants');

  const tenants = [
    { name: 'Vikramaditya PG Holdings', properties: 4, residents: 112, plan: 'Enterprise SaaS', status: 'Active' },
    { name: 'Apex Stays Bangalore', properties: 2, residents: 48, plan: 'Pro Multi-PG', status: 'Active' },
    { name: 'Zenith Co-Living Network', properties: 6, residents: 180, plan: 'Enterprise SaaS', status: 'Active' },
  ];

  return (
    <div className="space-y-6 pb-8 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Super Admin & SaaS Governance</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Manage StudyPilot SaaS multi-tenancy, subscription tiers, role RBAC matrix, and audit compliance.
          </p>
        </div>

        <span className="px-3 py-1.5 rounded-xl bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300 font-bold text-xs flex items-center space-x-1 self-start sm:self-auto">
          <ShieldCheck className="h-4 w-4 text-purple-600" />
          <span>Root Privilege Level</span>
        </span>
      </div>

      {/* Admin Tabs */}
      <div className="flex rounded-2xl bg-slate-100 dark:bg-slate-800 p-1 text-xs font-semibold">
        {[
          { id: 'tenants', label: 'Tenants & Accounts' },
          { id: 'plans', label: 'SaaS Plans & Billing' },
          { id: 'permissions', label: 'RBAC Security Matrix' },
          { id: 'audit', label: 'System Audit Trail' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 py-2 rounded-xl transition-all ${
              activeTab === tab.id
                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 font-bold shadow-xs'
                : 'text-slate-500'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Body Content */}
      {activeTab === 'tenants' && (
        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-4">
          <h3 className="font-bold text-sm text-slate-900 dark:text-white">Active SaaS Tenant Organizations</h3>
          <div className="space-y-3">
            {tenants.map((t, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs"
              >
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white">{t.name}</h4>
                  <p className="text-[10px] text-slate-400">
                    {t.properties} Properties • {t.residents} Active Residents
                  </p>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300 font-bold">
                    {t.plan}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                    {t.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'plans' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { name: 'Starter PG', price: '₹1,999/mo', desc: 'Up to 2 Properties & 40 Beds', highlight: false },
            { name: 'Pro Multi-PG', price: '₹4,999/mo', desc: 'Up to 10 Properties & Unlimited Beds', highlight: true },
            { name: 'Enterprise SaaS', price: '₹9,999/mo', desc: 'Custom Multi-City PG Network + AI Copilot', highlight: false },
          ].map((plan, i) => (
            <div
              key={i}
              className={`p-6 rounded-2xl border flex flex-col justify-between ${
                plan.highlight
                  ? 'bg-gradient-to-b from-indigo-900 to-slate-900 text-white border-indigo-500 shadow-xl'
                  : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
              }`}
            >
              <div>
                <h3 className="font-bold text-lg">{plan.name}</h3>
                <p className="text-2xl font-bold mt-2">{plan.price}</p>
                <p className="text-xs opacity-80 mt-1">{plan.desc}</p>
              </div>
              <button
                className={`mt-6 py-2 rounded-xl text-xs font-bold ${
                  plan.highlight ? 'bg-white text-slate-900' : 'bg-indigo-600 text-white'
                }`}
              >
                Select Tier
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
