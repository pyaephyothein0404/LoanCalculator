/**
 * UAB Bank — Embedded EMI Calculator Component
 * Design: Premium Banking Elegance
 * Used in Step 3 as an alternative to Affordability Calculator
 */

import { useState } from 'react';
import { Slider } from '@/components/ui/slider';
import { DonutChart } from './DonutChart';
import { useCountUp } from '../hooks/useCountUp';
import { calculateEMI, formatFull } from '../lib/loanCalculations';
import { DollarSign, Percent, Clock } from 'lucide-react';

interface EmbeddedEMICalculatorProps {
  onClose?: () => void;
}

function AnimatedNumber({ value, className, style }: { value: number; className?: string; style?: React.CSSProperties }) {
  const { value: displayValue } = useCountUp(value, 900);
  return (
    <span className={className} style={style}>
      {formatFull(displayValue)}
    </span>
  );
}

export function EmbeddedEMICalculator({ onClose }: EmbeddedEMICalculatorProps) {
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
    <div className="flex flex-col gap-5">
      {/* Input Section */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Loan Amount */}
        <div className="flex flex-col gap-1.5">
          <label
            className="text-sm font-semibold flex items-center gap-1.5"
            style={{ color: '#374151', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            <DollarSign size={14} style={{ color: '#003366' }} />
            Loan Amount
          </label>
          <div className="relative flex items-center">
            <span
              className="absolute left-3 text-sm font-semibold select-none"
              style={{ color: '#6b7280', fontFamily: "'JetBrains Mono', monospace" }}
            >
              MMK
            </span>
            <input
              type="text"
              value={loanAmount}
              onChange={e => setLoanAmount(e.target.value.replace(/[^0-9.]/g, ''))}
              className="uab-input"
              style={{ paddingLeft: '3.5rem' }}
              inputMode="decimal"
            />
          </div>
        </div>

        {/* Interest Rate */}
        <div className="flex flex-col gap-1.5">
          <label
            className="text-sm font-semibold flex items-center gap-1.5"
            style={{ color: '#374151', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            <Percent size={14} style={{ color: '#003366' }} />
            Interest Rate
          </label>
          <div className="relative flex items-center">
            <input
              type="text"
              value={interestRate}
              onChange={e => setInterestRate(e.target.value.replace(/[^0-9.]/g, ''))}
              className="uab-input"
              style={{ paddingRight: '2rem' }}
              inputMode="decimal"
            />
            <span
              className="absolute right-3 text-sm font-medium select-none"
              style={{ color: '#9ca3af', fontFamily: "'Inter', sans-serif" }}
            >
              %
            </span>
          </div>
        </div>

        {/* Tenure */}
        <div className="flex flex-col gap-1.5">
          <label
            className="text-sm font-semibold flex items-center gap-1.5"
            style={{ color: '#374151', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            <Clock size={14} style={{ color: '#003366' }} />
            Tenure
          </label>
          <div
            className="px-3 py-2 rounded-lg text-sm font-bold"
            style={{
              backgroundColor: 'rgba(0, 51, 102, 0.08)',
              color: '#003366',
              fontFamily: "'JetBrains Mono', monospace",
              textAlign: 'center',
            }}
          >
            {tenureYears} {tenureYears === 1 ? 'Year' : 'Years'}
          </div>
        </div>
      </div>

      {/* Tenure Slider */}
      <div className="flex flex-col gap-2">
        <div className="uab-slider px-1">
          <Slider
            min={6}
            max={360}
            step={1}
            value={[tenureMonths]}
            onValueChange={([v]) => setTenureMonths(v)}
            className="w-full"
          />
        </div>
        <div className="flex justify-between text-xs" style={{ color: '#d1d5db', fontFamily: "'JetBrains Mono', monospace" }}>
          <span>6 months</span>
          <span>30 years</span>
        </div>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-2 gap-3">
        {/* Monthly EMI */}
        <div
          className="rounded-xl p-3"
          style={{ background: 'linear-gradient(135deg, #003366 0%, #004080 100%)', boxShadow: '0 4px 12px rgba(0,51,102,0.2)' }}
        >
          <p
            className="text-xs font-medium mb-1 opacity-75"
            style={{ color: 'rgba(255,255,255,0.8)', fontFamily: "'Inter', sans-serif" }}
          >
            Monthly EMI
          </p>
          <div className="flex items-baseline gap-0.5">
            <span
              className="font-bold text-xs"
              style={{ color: '#E31E24', fontFamily: "'JetBrains Mono', monospace" }}
            >
              MMK
            </span>
            <AnimatedNumber
              value={monthlyEMI}
              className="font-bold leading-none"
              style={{ color: 'white', fontFamily: "'JetBrains Mono', monospace", fontSize: '1rem' } as React.CSSProperties}
            />
          </div>
        </div>

        {/* Total Interest */}
        <div
          className="rounded-xl p-3"
          style={{ background: 'white', border: '1.5px solid rgba(0,51,102,0.12)' }}
        >
          <p
            className="text-xs font-medium mb-1"
            style={{ color: '#6b7280', fontFamily: "'Inter', sans-serif" }}
          >
            Total Interest
          </p>
          <div className="flex items-baseline gap-0.5">
            <span
              className="font-bold text-xs"
              style={{ color: '#E31E24', fontFamily: "'JetBrains Mono', monospace" }}
            >
              MMK
            </span>
            <AnimatedNumber
              value={totalInterest}
              className="font-bold leading-none"
              style={{ color: '#E31E24', fontFamily: "'JetBrains Mono', monospace", fontSize: '1rem' } as React.CSSProperties}
            />
          </div>
        </div>
      </div>

      {/* Total Repayment */}
      <div
        className="rounded-xl p-3"
        style={{ backgroundColor: 'rgba(0,51,102,0.05)', border: '1px solid rgba(0,51,102,0.1)' }}
      >
        <p className="text-xs mb-1" style={{ color: '#6b7280', fontFamily: "'Inter', sans-serif" }}>
          Total Repayment
        </p>
        <p
          className="font-bold text-sm"
          style={{ color: '#003366', fontFamily: "'JetBrains Mono', monospace" }}
        >
          MMK <AnimatedNumber value={totalRepayment} />
        </p>
      </div>

      {/* Donut Chart */}
      <div className="flex flex-col items-center gap-3">
        <DonutChart
          principalPct={principalPct}
          interestPct={interestPct}
          tenureYears={tenureYears}
          size={180}
        />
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
  );
}
