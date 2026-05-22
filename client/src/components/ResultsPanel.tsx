/**
 * UAB Bank — Loan Eligibility Results Panel
 * Design: Premium Banking Elegance
 * 
 * Features:
 * - Hero numbers with count-up animation
 * - UAB Red currency symbol for EMI
 * - Secondary metrics grid
 * - SVG Donut Chart with draw-in animation
 * - "Apply for this Amount" CTA button
 * - Responsive: stacks below input on mobile
 */

import { useEffect, useRef, useState } from 'react';
import { DonutChart } from './DonutChart';
import { useCountUp } from '../hooks/useCountUp';
import { formatFull, formatMMK, type LoanResults } from '../lib/loanCalculations';
import { CheckCircle, TrendingUp, Wallet, Calendar, ArrowRight, Info } from 'lucide-react';

interface ResultsPanelProps {
  results: LoanResults;
  tenureYears: number;
  onApply: () => void;
  isVisible: boolean;
}

function AnimatedNumber({ value, className, style }: { value: number; className?: string; style?: React.CSSProperties }) {
  const { value: displayValue, isAnimating } = useCountUp(value, 900);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (isAnimating && ref.current) {
      ref.current.classList.remove('number-updated');
      void ref.current.offsetWidth; // reflow
      ref.current.classList.add('number-updated');
    }
  }, [isAnimating]);

  return (
      <span ref={ref} className={className} style={style}>
      {formatFull(displayValue)}
    </span>
  );
}

function MetricCard({
  label,
  value,
  icon,
  highlight = false,
}: {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  highlight?: boolean;
}) {
  return (
    <div className="metric-card flex items-start gap-3">
      <div
        className="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center"
        style={{ backgroundColor: highlight ? 'rgba(227, 30, 36, 0.08)' : 'rgba(0, 51, 102, 0.07)' }}
      >
        <span style={{ color: highlight ? '#E31E24' : '#003366' }}>{icon}</span>
      </div>
      <div className="min-w-0">
        <p
          className="text-xs font-medium mb-0.5 truncate"
          style={{ color: '#6b7280', fontFamily: "'Inter', sans-serif" }}
        >
          {label}
        </p>
        <p
          className="font-semibold text-sm leading-tight"
          style={{ color: '#111827', fontFamily: "'JetBrains Mono', monospace" }}
        >
          {typeof value === 'number' ? `MMK ${formatMMK(value)}` : value}
        </p>
      </div>
    </div>
  );
}

export function ResultsPanel({ results, tenureYears, onApply, isVisible }: ResultsPanelProps) {
  const [panelKey, setPanelKey] = useState(0);

  useEffect(() => {
    setPanelKey(k => k + 1);
  }, [results.loanAmount, results.monthlyEMI]);

  if (!isVisible) {
    return null;
  }

  return (
    <div className="results-panel flex flex-col gap-5 p-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2
            className="font-bold text-lg leading-tight"
            style={{ color: '#003366', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Your Eligibility Summary
          </h2>
          <p className="text-xs mt-0.5" style={{ color: '#9ca3af', fontFamily: "'Inter', sans-serif" }}>
            Real-time calculation based on your inputs
          </p>
        </div>
        <div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
          style={{ backgroundColor: 'rgba(34, 197, 94, 0.1)', color: '#22c55e', fontFamily: "'Inter', sans-serif" }}
        >
          <CheckCircle size={12} style={{ color: '#22c55e' }} />
          Live
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: 1, backgroundColor: 'rgba(0, 51, 102, 0.08)' }} />

      {/* Hero Numbers */}
      <div className="grid grid-cols-2 gap-4">
        {/* Loan Amount */}
        <div
          className="col-span-2 sm:col-span-1 rounded-2xl p-4"
          style={{ background: 'linear-gradient(135deg, #003366 0%, #004080 100%)', boxShadow: '0 4px 20px rgba(0,51,102,0.25)' }}
        >
          <p
            className="text-xs font-medium mb-2 opacity-75"
            style={{ color: 'rgba(255,255,255,0.8)', fontFamily: "'Inter', sans-serif" }}
          >
            Loan Amount
          </p>
          <div className="flex items-baseline gap-1 min-w-0">
            <span
              className="text-xs font-semibold flex-shrink-0"
              style={{ color: 'rgba(255,255,255,0.7)', fontFamily: "'JetBrains Mono', monospace" }}
            >
              MMK
            </span>
            <AnimatedNumber
              value={results.loanAmount}
              className="font-bold leading-none truncate"
              style={{ color: 'white', fontFamily: "'JetBrains Mono', monospace", fontSize: 'clamp(1.25rem, 3vw, 1.875rem)' } as React.CSSProperties}
            />
          </div>
          <p
            className="text-xs mt-1.5 opacity-60"
            style={{ color: 'rgba(255,255,255,0.7)', fontFamily: "'Inter', sans-serif" }}
          >
            ≈ {formatMMK(results.loanAmount)} MMK
          </p>
        </div>

        {/* Monthly EMI */}
        <div
          className="col-span-2 sm:col-span-1 rounded-2xl p-4"
          style={{ background: 'linear-gradient(135deg, #F0F7FF 0%, #E8F2FF 100%)', border: '1.5px solid rgba(0,51,102,0.12)' }}
        >
          <p
            className="text-xs font-medium mb-2"
            style={{ color: '#6b7280', fontFamily: "'Inter', sans-serif" }}
          >
            Monthly EMI
          </p>
          <div className="flex items-baseline gap-1">
            <span
              className="font-bold"
              style={{ color: '#E31E24', fontFamily: "'JetBrains Mono', monospace", fontSize: '1.25rem' }}
            >
              MMK
            </span>
            <AnimatedNumber
              value={results.monthlyEMI}
              className="font-bold leading-none"
              style={{ color: '#003366', fontFamily: "'JetBrains Mono', monospace", fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)' } as React.CSSProperties}
            />
          </div>
          <p
            className="text-xs mt-1.5"
            style={{ color: '#9ca3af', fontFamily: "'Inter', sans-serif" }}
          >
            per month
          </p>
        </div>
      </div>

      {/* Secondary Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <MetricCard
          label="Total Interest Payable"
          value={results.totalInterest}
          icon={<TrendingUp size={16} />}
          highlight
        />
        <MetricCard
          label="Total Repayment"
          value={results.totalRepayment}
          icon={<Wallet size={16} />}
        />
        <MetricCard
          label="Min. Required Income"
          value={results.minRequiredIncome}
          icon={<Calendar size={16} />}
        />
      </div>

      {/* Divider */}
      <div style={{ height: 1, backgroundColor: 'rgba(0, 51, 102, 0.08)' }} />

      {/* Donut Chart */}
      <div className="flex flex-col items-center">
        <p
          className="text-sm font-semibold mb-4"
          style={{ color: '#003366', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          Repayment Breakdown
        </p>
        <DonutChart
          principalPct={results.principalPct}
          interestPct={results.interestPct}
          tenureYears={tenureYears}
          size={180}
        />
      </div>

      {/* Additional info */}
      {results.maxLoanAmountAsPerGMI > 0 && (
        <div
          className="flex items-start gap-2.5 rounded-xl p-3"
          style={{ backgroundColor: 'rgba(124, 58, 237, 0.06)', border: '1px solid rgba(124,58,237,0.14)' }}
        >
          <Info size={14} className="flex-shrink-0 mt-0.5" style={{ color: '#7C3AED' }} />
          <div>
            <p className="text-xs font-medium" style={{ color: '#7C3AED', fontFamily: "'Inter', sans-serif" }}>
              Maximum Loan Amount as per GMI:{' '}
              <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>MMK {formatFull(results.maxLoanAmountAsPerGMI)}</span>
            </p>
            <p className="text-xs mt-0.5" style={{ color: '#9ca3af', fontFamily: "'Inter', sans-serif" }}>
              Based on your income tier and tenure/interest assumptions
            </p>
          </div>
        </div>
      )}
      {results.maxPropertyValue > 0 && (
        <div
          className="flex items-start gap-2.5 rounded-xl p-3"
          style={{ backgroundColor: 'rgba(0, 51, 102, 0.04)', border: '1px solid rgba(0,51,102,0.08)' }}
        >
          <Info size={14} className="flex-shrink-0 mt-0.5" style={{ color: '#003366' }} />
          <div>
            <p className="text-xs font-medium" style={{ color: '#003366', fontFamily: "'Inter', sans-serif" }}>
              Maximum Property Value as per GMI: <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>MMK {formatFull(results.maxPropertyValue)}</span>
            </p>
            <p className="text-xs mt-0.5" style={{ color: '#9ca3af', fontFamily: "'Inter', sans-serif" }}>
              Down payment of {results.downPaymentConsidered}% considered
            </p>
          </div>
        </div>
      )}

      {/* Affordability validation message */}
      {!results.emiAllowed && results.minRequiredGMIForLoan > 0 && (
        <div
          className="flex items-start gap-2.5 rounded-xl p-3"
          style={{ backgroundColor: 'rgba(227, 30, 36, 0.08)', border: '1px solid rgba(227, 30, 36, 0.2)' }}
        >
          <Info size={14} className="flex-shrink-0 mt-0.5" style={{ color: '#E31E24' }} />
          <div>
            <p className="text-xs font-medium" style={{ color: '#E31E24', fontFamily: "'Inter', sans-serif" }}>
              Minimum Required GMI for this Loan:{' '}
              <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>MMK {formatFull(results.minRequiredGMIForLoan)}</span>
            </p>
            <p className="text-xs mt-0.5" style={{ color: '#9ca3af', fontFamily: "'Inter', sans-serif" }}>
              Your current GMI is below the required amount for this loan value.
            </p>
          </div>
        </div>
      )}

      {/* Product cap notification */}
      {results.wasCapped && results.productMaxLoanAmount > 0 && results.emiAllowed && (
        <div
          className="flex items-start gap-2.5 rounded-xl p-3"
          style={{ backgroundColor: 'rgba(34, 197, 94, 0.08)', border: '1px solid rgba(34, 197, 94, 0.22)' }}
        >
          <Info size={14} className="flex-shrink-0 mt-0.5" style={{ color: '#16A34A' }} />
          <div>
            <p className="text-xs font-medium" style={{ color: '#16A34A', fontFamily: "'Inter', sans-serif" }}>
              Note: This product is capped at a maximum of{' '}
              <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>MMK {formatFull(results.productMaxLoanAmount)}</span>.
            </p>
            <p className="text-xs mt-0.5" style={{ color: '#9ca3af', fontFamily: "'Inter', sans-serif" }}>
              Your requested amount exceeds the product limit, so the eligible amount shown is capped.
            </p>
          </div>
        </div>
      )}

      {/* CTA Button */}
      <button
        onClick={onApply}
        className="apply-btn flex items-center justify-center gap-2 mt-1"
      >
        Apply for this Amount
        <ArrowRight size={18} />
      </button>

      {/* Disclaimer */}
      <p
        className="text-center text-xs"
        style={{ color: '#d1d5db', fontFamily: "'Inter', sans-serif", lineHeight: 1.5 }}
      >
        * Results are indicative. Final approval subject to UAB Bank credit assessment.
      </p>
    </div>
  );
}
