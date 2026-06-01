"use client";

import { useState } from "react";
import { Calculator, TrendingUp, AlertTriangle, Award } from "lucide-react";
import { calculateEstimatedBonus } from "@/lib/helpers/compensationHelpers";
import type { BonusSimulatorInput, BonusSimulatorResult } from "@/lib/types";

const ROLE_TYPES = [
  "Doctor", "Branch Manager", "Sales", "Operations Manager",
  "Marketing", "Patient Care", "Finance", "HR", "Technology", "Legal",
] as const;

const BRANCH_CODES = ["HO", "CS1", "CS2"] as const;

const TIER_COLORS: Record<BonusSimulatorResult["bonusTier"], string> = {
  none: "text-red-600 bg-red-50 border-red-200",
  partial: "text-yellow-700 bg-yellow-50 border-yellow-200",
  standard: "text-blue-700 bg-blue-50 border-blue-200",
  accelerator: "text-green-700 bg-green-50 border-green-200",
};

const PERF_COLORS: Record<BonusSimulatorResult["performanceStatus"], string> = {
  "at-risk":    "text-red-600",
  "developing": "text-orange-600",
  "meets":      "text-blue-600",
  "exceeds":    "text-emerald-600",
  "outstanding":"text-green-700",
};

const DEFAULT_INPUT: BonusSimulatorInput = {
  roleType: "Doctor",
  branchCode: "CS1",
  revenueTarget: 2000,
  revenueActual: 1800,
  conversionRate: 70,
  kpiCompletionPct: 85,
  patientSatisfactionScore: 8,
  bonusRatePct: 0,
};

export default function BonusSimulator() {
  const [input, setInput] = useState<BonusSimulatorInput>(DEFAULT_INPUT);
  const [result, setResult] = useState<BonusSimulatorResult | null>(null);

  function handleChange<K extends keyof BonusSimulatorInput>(key: K, value: BonusSimulatorInput[K]) {
    setInput(prev => ({ ...prev, [key]: value }));
    setResult(null);
  }

  function handleCalculate() {
    setResult(calculateEstimatedBonus(input));
  }

  function handleReset() {
    setInput(DEFAULT_INPUT);
    setResult(null);
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
      <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Calculator size={18} className="text-blue-600" />
          <h2 className="font-semibold text-slate-900">Incentive Bonus Simulator</h2>
        </div>
        <button
          onClick={handleReset}
          className="text-xs text-slate-500 hover:text-slate-700 underline"
        >
          Reset
        </button>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Left: Inputs */}
        <div className="space-y-4">
          {/* Role & Branch */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Role Type</label>
              <select
                value={input.roleType}
                onChange={e => handleChange("roleType", e.target.value as BonusSimulatorInput["roleType"])}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {ROLE_TYPES.map(r => <option key={r}>{r}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Branch</label>
              <select
                value={input.branchCode}
                onChange={e => handleChange("branchCode", e.target.value as BonusSimulatorInput["branchCode"])}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {BRANCH_CODES.map(b => <option key={b}>{b}</option>)}
              </select>
            </div>
          </div>

          {/* Revenue */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Revenue Target (M VND)</label>
              <input
                type="number"
                value={input.revenueTarget}
                onChange={e => handleChange("revenueTarget", +e.target.value)}
                min={0}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">Revenue Actual (M VND)</label>
              <input
                type="number"
                value={input.revenueActual}
                onChange={e => handleChange("revenueActual", +e.target.value)}
                min={0}
                className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Sliders */}
          <SliderField
            label="KPI Completion"
            value={input.kpiCompletionPct}
            onChange={v => handleChange("kpiCompletionPct", v)}
            unit="%" max={120}
          />
          <SliderField
            label="Conversion Rate"
            value={input.conversionRate}
            onChange={v => handleChange("conversionRate", v)}
            unit="%" max={100}
          />
          <SliderField
            label="Patient Satisfaction"
            value={input.patientSatisfactionScore}
            onChange={v => handleChange("patientSatisfactionScore", v)}
            unit="/10" max={10} step={0.1}
          />

          {/* Custom bonus rate override */}
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Custom Bonus Rate Override (0 = auto)
            </label>
            <input
              type="number"
              value={input.bonusRatePct}
              onChange={e => handleChange("bonusRatePct", +e.target.value)}
              min={0} max={200}
              className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Leave 0 for automatic tier calculation"
            />
          </div>

          <button
            onClick={handleCalculate}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-2.5 text-sm font-semibold transition-colors"
          >
            Calculate Bonus
          </button>
        </div>

        {/* Right: Results */}
        <div>
          {!result ? (
            <div className="h-full flex items-center justify-center rounded-xl border-2 border-dashed border-slate-200">
              <div className="text-center text-slate-400">
                <Calculator size={32} className="mx-auto mb-2 opacity-40" />
                <p className="text-sm">Fill in the form and click Calculate</p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Primary result */}
              <div className={`rounded-xl border-2 p-5 ${TIER_COLORS[result.bonusTier]}`}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <Award size={16} />
                    <span className="text-xs font-semibold uppercase tracking-wide">
                      {result.bonusTier} tier
                    </span>
                  </div>
                  <span className={`text-xs font-semibold uppercase ${PERF_COLORS[result.performanceStatus]}`}>
                    {result.performanceStatus}
                  </span>
                </div>
                <div className="mt-2">
                  <div className="text-3xl font-bold">
                    {result.estimatedBonus.toFixed(1)} M VND
                  </div>
                  <div className="text-xs opacity-70 mt-0.5">estimated monthly bonus</div>
                </div>
              </div>

              {/* Score breakdown */}
              <div className="bg-slate-50 rounded-xl p-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-600">Composite Score</span>
                  <span className="font-semibold text-slate-900">{result.targetCompletionPct}%</span>
                </div>
                <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      result.targetCompletionPct >= 100 ? "bg-green-500" :
                      result.targetCompletionPct >= 90  ? "bg-blue-500" :
                      result.targetCompletionPct >= 70  ? "bg-yellow-500" : "bg-red-500"
                    }`}
                    style={{ width: `${Math.min(result.targetCompletionPct, 100)}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-slate-400 mt-1">
                  <span>0%</span>
                  <span>70% Threshold</span>
                  <span>100%</span>
                </div>
              </div>

              {/* Risk warning */}
              {result.riskWarning && (
                <div className="flex items-start gap-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg text-xs text-yellow-800">
                  <AlertTriangle size={14} className="flex-shrink-0 mt-0.5" />
                  <span>{result.riskWarning}</span>
                </div>
              )}

              {/* Recommendation */}
              <div className="flex items-start gap-2 p-3 bg-blue-50 border border-blue-200 rounded-lg text-xs text-blue-800">
                <TrendingUp size={14} className="flex-shrink-0 mt-0.5" />
                <span>{result.recommendation}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SliderField({
  label, value, onChange, unit, max, step = 1,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  unit: string;
  max: number;
  step?: number;
}) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <label className="font-medium text-slate-600">{label}</label>
        <span className="font-semibold text-slate-900">{value}{unit}</span>
      </div>
      <input
        type="range"
        min={0} max={max} step={step}
        value={value}
        onChange={e => onChange(+e.target.value)}
        className="w-full accent-blue-600"
      />
    </div>
  );
}
