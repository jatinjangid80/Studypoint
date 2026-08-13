import React, { useState, useRef } from 'react';
import {
  ClipboardCheck,
  Award,
  CheckCircle2,
  AlertTriangle,
  Camera,
  PenTool,
  RotateCcw,
  Building2,
  Plus,
  ShieldCheck,
} from 'lucide-react';
import { PropertyAssessment } from '../../types';

interface PropertyAssessmentViewProps {
  assessments: PropertyAssessment[];
  selectedPropertyId: string;
}

export const PropertyAssessmentView: React.FC<PropertyAssessmentViewProps> = ({
  assessments,
  selectedPropertyId,
}) => {
  const [activeAssessment, setActiveAssessment] = useState<PropertyAssessment>(assessments[0]);

  // Digital Signature canvas ref & state
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSigned, setHasSigned] = useState(false);

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ('touches' in e ? e.touches[0].clientX : e.clientX) - rect.left;
    const y = ('touches' in e ? e.touches[0].clientY : e.clientY) - rect.top;
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ('touches' in e ? e.touches[0].clientX : e.clientX) - rect.left;
    const y = ('touches' in e ? e.touches[0].clientY : e.clientY) - rect.top;
    ctx.lineTo(x, y);
    ctx.strokeStyle = '#4f46e5';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    setHasSigned(true);
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasSigned(false);
  };

  return (
    <div className="space-y-6 pb-8 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Property Quality Audits & Inspection</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Monthly property scoring out of 100, food hygiene certification, fire safety checks, and digital inspector signatures.
          </p>
        </div>

        <button className="px-4 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-xs font-semibold shadow-md flex items-center space-x-1.5 self-start sm:self-auto">
          <Plus className="h-4 w-4" />
          <span>Start New Inspection</span>
        </button>
      </div>

      {/* Main Audit View */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left List of Audits */}
        <div className="space-y-3">
          <h3 className="font-bold text-xs uppercase tracking-wider text-slate-400">Recent Inspection Reports</h3>
          {assessments.map((a) => (
            <div
              key={a.id}
              onClick={() => setActiveAssessment(a)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-2 ${
                activeAssessment.id === a.id
                  ? 'bg-indigo-50/80 dark:bg-slate-800 border-indigo-500 shadow-md'
                  : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-slate-800 dark:text-slate-100">{a.propertyName}</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                  {a.overallScore}/100 Grade A
                </span>
              </div>
              <p className="text-[11px] text-slate-500">Inspector: {a.inspectorName} • {a.date}</p>
            </div>
          ))}
        </div>

        {/* Right Audit Details & Signature */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">{activeAssessment.propertyName} Audit</h2>
              <p className="text-xs text-slate-400">Inspected by {activeAssessment.inspectorName} on {activeAssessment.date}</p>
            </div>
            <div className="text-center p-2.5 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-md">
              <span className="block text-[10px] uppercase font-bold text-indigo-200">Overall Score</span>
              <span className="text-xl font-bold">{activeAssessment.overallScore}/100</span>
            </div>
          </div>

          {/* Checklist Categories */}
          <div className="space-y-3">
            <h3 className="font-bold text-xs text-slate-800 dark:text-slate-200">Inspection Checklist Parameters</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeAssessment.checklist.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs"
                >
                  <div>
                    <p className="font-semibold text-slate-800 dark:text-slate-200">{item.category}</p>
                    <p className="text-[10px] text-slate-400">{item.remarks}</p>
                  </div>
                  <span className="font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950 px-2 py-0.5 rounded-md">
                    {item.score}/100
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Inspector Notes */}
          <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 space-y-1">
            <span className="font-bold block">Inspector Observations:</span>
            <p>{activeAssessment.notes}</p>
          </div>

          {/* Digital Signature Canvas */}
          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-1.5">
                <PenTool className="h-4 w-4 text-indigo-600" />
                <h3 className="font-bold text-xs text-slate-800 dark:text-slate-200">Inspector Digital Verification Signature</h3>
              </div>
              <button
                onClick={clearCanvas}
                className="text-[11px] font-semibold text-slate-500 hover:text-rose-600 flex items-center space-x-1"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Clear Signature</span>
              </button>
            </div>

            <div className="relative rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 overflow-hidden">
              <canvas
                ref={canvasRef}
                width={500}
                height={120}
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                onTouchStart={startDrawing}
                onTouchMove={draw}
                onTouchEnd={stopDrawing}
                className="w-full h-28 cursor-crosshair touch-none"
              />
              {!hasSigned && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none text-xs text-slate-400">
                  Draw signature here with mouse or touch
                </div>
              )}
            </div>

            <div className="flex justify-end pt-2">
              <button
                disabled={!hasSigned}
                onClick={() => alert('Signature attached! Audit report certified.')}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-semibold text-xs shadow-md"
              >
                Sign & Finalize Audit
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
