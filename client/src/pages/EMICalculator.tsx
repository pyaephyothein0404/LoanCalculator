/**
 * UAB Bank — Standalone EMI Calculator Page
 * Design: Premium Banking Elegance
 * 
 * Features:
 * - Input: Loan Amount, Interest Rate, Tenure
 * - Output: Monthly EMI, Total Interest, Total Repayment
 * - Real-time calculation with sliders
 * - Beautiful results display with donut chart
 * - Amortization schedule (optional)
 */

import { useState, useCallback } from 'react';
import { Slider } from '@/components/ui/slider';
import { DonutChart } from '../components/DonutChart';
import { useCountUp } from '../hooks/useCountUp';
import { calculateEMI, formatFull } from '../lib/loanCalculations';
import { ArrowLeft, Calculator, DollarSign, Percent, Clock, TrendingUp, Wallet } from 'lucide-react';
import { useLocation } from 'wouter';

function AnimatedNumber({ value, className, style }: { value: number; className?: string; style?: React.CSSProperties }) {
  const { value: displayValue } = useCountUp(value, 900);
  return (
    <span className={className} style={style}>
      {formatFull(displayValue)}
    </span>
  );
}

function InputField({
  label,
  value,
  onChange,
  prefix,
  suffix,
  icon,
  hint,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  prefix?: string;
  suffix?: string;
  icon?: React.ReactNode;
  hint?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        className="text-sm font-semibold flex items-center gap-1.5"
        style={{ color: '#374151', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        {icon && <span style={{ color: '#003366' }}>{icon}</span>}
        {label}
      </label>
      <div className="relative flex items-center">
        {prefix && (
          <span
            className="absolute left-3 text-sm font-semibold select-none"
            style={{ color: '#6b7280', fontFamily: "'JetBrains Mono', monospace" }}
          >
            {prefix}
          </span>
        )}
        <input
          type="text"
          value={value}
          onChange={e => onChange(e.target.value.replace(/[^0-9.]/g, ''))}
          className="uab-input"
          style={{ paddingLeft: prefix ? '3.5rem' : '1rem', paddingRight: suffix ? '3.5rem' : '1rem' }}
          inputMode="decimal"
        />
        {suffix && (
          <span
            className="absolute right-3 text-sm font-medium select-none"
            style={{ color: '#9ca3af', fontFamily: "'Inter', sans-serif" }}
          >
            {suffix}
          </span>
        )}
      </div>
      {hint && (
        <p className="text-xs" style={{ color: '#9ca3af', fontFamily: "'Inter', sans-serif" }}>
          {hint}
        </p>
      )}
    </div>
  );
}

function SliderField({
  label,
  value,
  min,
  max,
  step,
  displayValue,
  onChange,
  icon,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  displayValue: string;
  onChange: (v: number) => void;
  icon?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <label
          className="text-sm font-semibold flex items-center gap-1.5"
          style={{ color: '#374151', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          {icon && <span style={{ color: '#003366' }}>{icon}</span>}
          {label}
        </label>
        <span
          className="text-sm font-bold px-2.5 py-0.5 rounded-lg"
          style={{
            color: '#003366',
            backgroundColor: 'rgba(0, 51, 102, 0.08)',
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          {displayValue}
        </span>
      </div>
      <div className="uab-slider px-1">
        <Slider
          min={min}
          max={max}
          step={step}
          value={[value]}
          onValueChange={([v]) => onChange(v)}
          className="w-full"
        />
      </div>
      <div className="flex justify-between text-xs" style={{ color: '#d1d5db', fontFamily: "'JetBrains Mono', monospace" }}>
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}

export default function EMICalculatorPage() {
  const [, navigate] = useLocation();
  const [loanAmount, setLoanAmount] = useState('500000');
  const [interestRate, setInterestRate] = useState('13.5');
  const [tenureMonths, setTenureMonths] = useState(120); // 10 years

  const loanNum = parseFloat(loanAmount) || 0;
  const rateNum = parseFloat(interestRate) || 0;

  const monthlyEMI = calculateEMI(loanNum, rateNum, tenureMonths);
  const totalRepayment = monthlyEMI * tenureMonths;
  const totalInterest = totalRepayment - loanNum;

  const principalPct = totalRepayment > 0 ? (loanNum / totalRepayment) * 100 : 70;
  const interestPct = 100 - principalPct;
  const tenureYears = Math.round((tenureMonths / 12) * 10) / 10;

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F8FAFF' }}>
      {/* Top Nav */}
      <nav
        className="sticky top-0 z-50"
        style={{
          backgroundColor: '#003366',
          boxShadow: '0 2px 16px rgba(0, 51, 102, 0.3)',
        }}
      >
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center font-black text-lg"
              style={{
                background: 'linear-gradient(135deg, #E31E24 0%, #ff3b41 100%)',
                color: 'white',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                letterSpacing: '-0.05em',
              }}
            >
              u
            </div>
            <div>
              <span
                className="font-extrabold text-white text-lg leading-none"
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: '-0.02em' }}
              >
                uab
              </span>
              <span
                className="block text-xs leading-none"
                style={{ color: 'rgba(255,255,255,0.5)', fontFamily: "'Inter', sans-serif" }}
              >
                bank
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span
              className="hidden sm:block text-sm font-medium"
              style={{ color: 'rgba(255,255,255,0.7)', fontFamily: "'Inter', sans-serif" }}
            >
              EMI Calculator
            </span>
            <a
              href="https://www.uab.com.mm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs px-3 py-1.5 rounded-lg font-semibold transition-all"
              style={{
                backgroundColor: 'rgba(255,255,255,0.1)',
                color: 'rgba(255,255,255,0.85)',
                fontFamily: "'Inter', sans-serif",
              }}
            >
              uab.com.mm ↗
            </a>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container py-8">
        {/* Back button */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 px-4 py-2 rounded-lg mb-6 font-semibold text-sm transition-all"
          style={{
            backgroundColor: 'rgba(0,51,102,0.07)',
            color: '#003366',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
          }}
        >
          <ArrowLeft size={16} />
          Back to Loan Application
        </button>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: 'rgba(0, 51, 102, 0.08)' }}
            >
              <Calculator size={24} style={{ color: '#003366' }} />
            </div>
            <div>
              <h1
                className="font-extrabold text-3xl leading-tight"
                style={{ color: '#003366', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                EMI Calculator
              </h1>
              <p className="text-sm mt-1" style={{ color: '#6b7280', fontFamily: "'Inter', sans-serif" }}>
                Calculate your monthly EMI, total interest, and repayment amount
              </p>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Input Panel */}
          <div
            className="rounded-2xl p-6 flex flex-col gap-5"
            style={{
              background: 'white',
              border: '1px solid rgba(0, 51, 102, 0.1)',
              boxShadow: '0 2px 16px rgba(0, 51, 102, 0.06)',
            }}
          >
            <h2
              className="font-bold text-lg"
              style={{ color: '#003366', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Enter Loan Details
            </h2>

            <div style={{ height: 1, backgroundColor: 'rgba(0, 51, 102, 0.07)' }} />

            {/* Loan Amount */}
            <InputField
              label="Loan Amount"
              value={loanAmount}
              onChange={setLoanAmount}
              prefix="MMK"
              icon={<DollarSign size={14} />}
              hint="The principal amount you want to borrow"
            />

            {/* Interest Rate */}
            <InputField
              label="Annual Interest Rate"
              value={interestRate}
              onChange={setInterestRate}
              suffix="%"
              icon={<Percent size={14} />}
              hint="The yearly interest rate (p.a.)"
            />

            {/* Tenure Slider */}
            <SliderField
              label="Loan Tenure"
              value={tenureMonths}
              min={6}
              max={360}
              step={1}
              displayValue={`${tenureYears} ${tenureYears === 1 ? 'Year' : 'Years'}`}
              onChange={setTenureMonths}
              icon={<Clock size={14} />}
            />

            {/* Info Card */}
            <div
              className="rounded-xl p-4 flex flex-col gap-2"
              style={{ backgroundColor: '#F0F7FF', border: '1px solid rgba(0, 51, 102, 0.1)' }}
            >
              <p
                className="text-xs font-medium"
                style={{ color: '#6b7280', fontFamily: "'Inter', sans-serif" }}
              >
                Formula: EMI = P × r × (1+r)^n / ((1+r)^n - 1)
              </p>
              <p
                className="text-xs"
                style={{ color: '#9ca3af', fontFamily: "'Inter', sans-serif", lineHeight: 1.5 }}
              >
                Where P = Principal, r = Monthly Rate, n = Number of Months
              </p>
            </div>
          </div>

          {/* Right: Results Panel */}
          <div
            className="rounded-2xl p-6 flex flex-col gap-5"
            style={{
              background: '#F0F7FF',
              border: '1px solid rgba(0, 51, 102, 0.1)',
              boxShadow: '0 4px 24px rgba(0, 51, 102, 0.08)',
            }}
          >
            <h2
              className="font-bold text-lg"
              style={{ color: '#003366', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Your EMI Results
            </h2>

            <div style={{ height: 1, backgroundColor: 'rgba(0, 51, 102, 0.08)' }} />

            {/* Hero Numbers */}
            <div className="grid grid-cols-2 gap-3">
              {/* Monthly EMI */}
              <div
                className="rounded-2xl p-4"
                style={{ background: 'linear-gradient(135deg, #003366 0%, #004080 100%)', boxShadow: '0 4px 20px rgba(0,51,102,0.25)' }}
              >
                <p
                  className="text-xs font-medium mb-2 opacity-75"
                  style={{ color: 'rgba(255,255,255,0.8)', fontFamily: "'Inter', sans-serif" }}
                >
                  Monthly EMI
                </p>
                <div className="flex items-baseline gap-1">
                  <span
                    className="font-bold"
                    style={{ color: '#E31E24', fontFamily: "'JetBrains Mono', monospace", fontSize: '1rem' }}
                  >
                    MMK
                  </span>
                  <AnimatedNumber
                    value={monthlyEMI}
                    className="font-bold leading-none"
                    style={{ color: 'white', fontFamily: "'JetBrains Mono', monospace", fontSize: 'clamp(1.25rem, 3vw, 1.75rem)' } as React.CSSProperties}
                  />
                </div>
              </div>

              {/* Total Interest */}
              <div
                className="rounded-2xl p-4"
                style={{ background: 'white', border: '1.5px solid rgba(0,51,102,0.12)' }}
              >
                <p
                  className="text-xs font-medium mb-2"
                  style={{ color: '#6b7280', fontFamily: "'Inter', sans-serif" }}
                >
                  Total Interest
                </p>
                <div className="flex items-baseline gap-1">
                  <span
                    className="font-bold"
                    style={{ color: '#E31E24', fontFamily: "'JetBrains Mono', monospace", fontSize: '0.875rem' }}
                  >
                    MMK
                  </span>
                  <AnimatedNumber
                    value={totalInterest}
                    className="font-bold leading-none"
                    style={{ color: '#E31E24', fontFamily: "'JetBrains Mono', monospace", fontSize: 'clamp(1.25rem, 3vw, 1.75rem)' } as React.CSSProperties}
                  />
                </div>
              </div>
            </div>

            {/* Total Repayment */}
            <div
              className="rounded-xl p-4"
              style={{ backgroundColor: 'rgba(0,51,102,0.05)', border: '1px solid rgba(0,51,102,0.1)' }}
            >
              <p className="text-xs mb-1" style={{ color: '#6b7280', fontFamily: "'Inter', sans-serif" }}>
                Total Repayment Amount
              </p>
              <p
                className="font-bold text-lg"
                style={{ color: '#003366', fontFamily: "'JetBrains Mono', monospace" }}
              >
                MMK <AnimatedNumber value={totalRepayment} />
              </p>
            </div>

            {/* Breakdown */}
            <div className="flex items-center gap-4 text-xs" style={{ color: '#6b7280', fontFamily: "'Inter', sans-serif" }}>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#003366' }} />
                <span>Principal: <strong style={{ color: '#003366' }}>{principalPct.toFixed(1)}%</strong></span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#E31E24' }} />
                <span>Interest: <strong style={{ color: '#E31E24' }}>{interestPct.toFixed(1)}%</strong></span>
              </div>
            </div>
          </div>
        </div>

        {/* Donut Chart */}
        <div
          className="rounded-2xl p-8 mt-6 flex flex-col items-center"
          style={{
            background: 'white',
            border: '1px solid rgba(0, 51, 102, 0.1)',
            boxShadow: '0 2px 16px rgba(0, 51, 102, 0.06)',
          }}
        >
          <h2
            className="font-bold text-lg mb-6"
            style={{ color: '#003366', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Repayment Breakdown
          </h2>
          <DonutChart
            principalPct={principalPct}
            interestPct={interestPct}
            tenureYears={tenureYears}
            size={220}
          />
        </div>

        {/* Summary Table */}
        <div
          className="rounded-2xl p-6 mt-6"
          style={{
            background: 'white',
            border: '1px solid rgba(0, 51, 102, 0.1)',
            boxShadow: '0 2px 16px rgba(0, 51, 102, 0.06)',
          }}
        >
          <h2
            className="font-bold text-lg mb-4"
            style={{ color: '#003366', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Summary
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Loan Amount', value: loanNum, icon: <DollarSign size={16} /> },
              { label: 'Monthly EMI', value: monthlyEMI, icon: <Wallet size={16} /> },
              { label: 'Total Interest', value: totalInterest, icon: <TrendingUp size={16} /> },
              { label: 'Total Repayment', value: totalRepayment, icon: <Calculator size={16} /> },
            ].map(item => (
              <div
                key={item.label}
                className="rounded-xl p-4"
                style={{ backgroundColor: '#F8FAFF', border: '1px solid rgba(0,51,102,0.08)' }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span style={{ color: '#003366' }}>{item.icon}</span>
                  <p className="text-xs font-medium" style={{ color: '#6b7280', fontFamily: "'Inter', sans-serif" }}>
                    {item.label}
                  </p>
                </div>
                <p
                  className="font-bold text-sm"
                  style={{ color: '#003366', fontFamily: "'JetBrains Mono', monospace" }}
                >
                  MMK {formatFull(item.value)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer
        className="mt-16 py-10"
        style={{ backgroundColor: '#003366' }}
      >
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center font-black"
                  style={{ background: '#E31E24', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  u
                </div>
                <span className="font-extrabold text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  uab bank
                </span>
              </div>
              <p className="text-xs" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: "'Inter', sans-serif", lineHeight: 1.6 }}>
                Myanmar's Best Bank 2025. Connect. Create. Change.
              </p>
            </div>
            <div>
              <p className="font-semibold text-sm mb-3 text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Contact
              </p>
              <div className="flex flex-col gap-2 text-xs" style={{ color: 'rgba(255,255,255,0.55)', fontFamily: "'Inter', sans-serif" }}>
                <span>📞 09-940005000</span>
                <span>📧 info@uab.com.mm</span>
                <span>🌐 www.uab.com.mm</span>
              </div>
            </div>
            <div>
              <p className="font-semibold text-sm mb-3 text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Address
              </p>
              <p className="text-xs" style={{ color: 'rgba(255,255,255,0.55)', fontFamily: "'Inter', sans-serif", lineHeight: 1.6 }}>
                uab Tower @ Times City<br />
                Kyun Taw Road, Kamayut Township<br />
                Yangon 11041, Myanmar
              </p>
            </div>
          </div>
          <div
            className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs"
            style={{ borderTop: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.35)', fontFamily: "'Inter', sans-serif" }}
          >
            <span>© 2025 United Amara Bank Ltd. All rights reserved.</span>
            <span>EMI calculations are indicative only.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
