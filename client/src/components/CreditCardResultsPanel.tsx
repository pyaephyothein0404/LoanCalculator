/**
 * UAB Bank — Credit Card Eligibility Results Panel
 * Credit-card-specific metrics (no loan tenure / EMI amortization visuals)
 */

import { useEffect, useRef, useState } from 'react';
import { useCountUp } from '../hooks/useCountUp';
import { formatFull, type CreditCardResults } from '../lib/loanCalculations';
import { CheckCircle, CreditCard, Wallet, Percent, ArrowRight, Info } from 'lucide-react';

interface CreditCardResultsPanelProps {
  results: CreditCardResults;
  onApply: () => void;
  isVisible: boolean;
}

function AnimatedNumber({ value, className, style }: { value: number; className?: string; style?: React.CSSProperties }) {
  const { value: displayValue, isAnimating } = useCountUp(value, 900);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (isAnimating && ref.current) {
      ref.current.classList.remove('number-updated');
      void ref.current.offsetWidth;
      ref.current.classList.add('number-updated');
    }
  }, [isAnimating]);

  return (
    <span ref={ref} className={className} style={style}>
      {formatFull(displayValue)}
    </span>
  );
}

export function CreditCardResultsPanel({ results, onApply, isVisible }: CreditCardResultsPanelProps) {
  const [panelKey, setPanelKey] = useState(0);

  useEffect(() => {
    setPanelKey(k => k + 1);
  }, [results.creditLimit, results.minimumPayment]);

  if (!isVisible) return null;

  return (
    <div key={panelKey} className="results-panel flex flex-col gap-5 p-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-bold text-lg leading-tight" style={{ color: '#7C3AED', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Credit Card Eligibility
          </h2>
          <p className="text-xs mt-0.5" style={{ color: '#9ca3af', fontFamily: "'Inter', sans-serif" }}>
            Credit limit and minimum payment based on income tiers
          </p>
        </div>
        <div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
          style={{ backgroundColor: 'rgba(34, 197, 94, 0.12)', color: '#16a34a', fontFamily: "'Inter', sans-serif" }}
        >
          <CheckCircle size={12} style={{ color: '#16a34a' }} />
          Live
        </div>
      </div>

      <div style={{ height: 1, backgroundColor: 'rgba(124, 58, 237, 0.14)' }} />

      <div className="grid grid-cols-2 gap-4">
        <div
          className="col-span-2 sm:col-span-1 rounded-2xl p-4"
          style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.95) 0%, rgba(59,130,246,0.9) 100%)' }}
        >
          <p className="text-xs font-medium mb-2 opacity-80" style={{ color: 'rgba(255,255,255,0.85)', fontFamily: "'Inter', sans-serif" }}>
            Credit Limit
          </p>
          <div className="flex items-baseline gap-1 min-w-0">
            <span className="text-xs font-semibold flex-shrink-0" style={{ color: 'rgba(255,255,255,0.75)', fontFamily: "'JetBrains Mono', monospace" }}>
              MMK
            </span>
            <AnimatedNumber
              value={results.creditLimit}
              className="font-bold leading-none truncate"
              style={{ color: 'white', fontFamily: "'JetBrains Mono', monospace", fontSize: 'clamp(1.25rem, 3vw, 1.875rem)' } as React.CSSProperties}
            />
          </div>
        </div>

        <div
          className="col-span-2 sm:col-span-1 rounded-2xl p-4"
          style={{ background: 'linear-gradient(135deg, rgba(231,246,255,1) 0%, rgba(241,236,255,1) 100%)', border: '1.5px solid rgba(124,58,237,0.14)' }}
        >
          <p className="text-xs font-medium mb-2" style={{ color: '#6b7280', fontFamily: "'Inter', sans-serif" }}>
            Minimum Payment (5%)
          </p>
          <div className="flex items-baseline gap-1">
            <span className="font-bold" style={{ color: '#22C55E', fontFamily: "'JetBrains Mono', monospace", fontSize: '1.25rem' }}>
              MMK
            </span>
            <AnimatedNumber
              value={results.minimumPayment}
              className="font-bold leading-none"
              style={{ color: '#7C3AED', fontFamily: "'JetBrains Mono', monospace", fontSize: 'clamp(1.5rem, 3.5vw, 2.25rem)' } as React.CSSProperties}
            />
          </div>
          <p className="text-xs mt-1.5" style={{ color: '#9ca3af', fontFamily: "'Inter', sans-serif" }}>
            typical monthly minimum payment
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="metric-card flex items-start gap-3">
          <div className="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(124,58,237,0.10)' }}>
            <span style={{ color: '#7C3AED' }}><CreditCard size={16} /></span>
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium mb-0.5 truncate" style={{ color: '#6b7280', fontFamily: "'Inter', sans-serif" }}>Available Credit</p>
            <p className="font-semibold text-sm leading-tight" style={{ color: '#111827', fontFamily: "'JetBrains Mono', monospace" }}>
              MMK {formatFull(results.availableCredit)}
            </p>
          </div>
        </div>

        <div className="metric-card flex items-start gap-3">
          <div className="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(34,197,94,0.10)' }}>
            <span style={{ color: '#16A34A' }}><Wallet size={16} /></span>
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium mb-0.5 truncate" style={{ color: '#6b7280', fontFamily: "'Inter', sans-serif" }}>Maximum EMI</p>
            <p className="font-semibold text-sm leading-tight" style={{ color: '#111827', fontFamily: "'JetBrains Mono', monospace" }}>
              MMK {formatFull(results.maxEMI)}
            </p>
          </div>
        </div>

        <div className="metric-card flex items-start gap-3">
          <div className="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(59,130,246,0.10)' }}>
            <span style={{ color: '#2563EB' }}><Percent size={16} /></span>
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium mb-0.5 truncate" style={{ color: '#6b7280', fontFamily: "'Inter', sans-serif" }}>Income Tier %</p>
            <p className="font-semibold text-sm leading-tight" style={{ color: '#111827', fontFamily: "'JetBrains Mono', monospace" }}>
              {Math.round(results.emiRatio * 1000) / 10}%
            </p>
          </div>
        </div>

        <div className="metric-card flex items-start gap-3">
          <div className="flex-shrink-0 w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'rgba(124,58,237,0.10)' }}>
            <span style={{ color: '#7C3AED' }}><Percent size={16} /></span>
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium mb-0.5 truncate" style={{ color: '#6b7280', fontFamily: "'Inter', sans-serif" }}>Interest / Tenure</p>
            <p className="font-semibold text-sm leading-tight" style={{ color: '#111827', fontFamily: "'JetBrains Mono', monospace" }}>
              {results.annualInterestRatePct}% p.a. · {results.tenureMonths} mo ({results.monthlyInterestRatePct}% monthly)
            </p>
          </div>
        </div>
      </div>

      {(results.cappedByIncomeMultiple || results.scaledDownForAffordability) && (
        <div
          className="flex items-start gap-2.5 rounded-xl p-3"
          style={{ backgroundColor: 'rgba(124, 58, 237, 0.06)', border: '1px solid rgba(124,58,237,0.14)' }}
        >
          <Info size={14} className="flex-shrink-0 mt-0.5" style={{ color: '#7C3AED' }} />
          <div>
            <p className="text-xs font-medium" style={{ color: '#7C3AED', fontFamily: "'Inter', sans-serif" }}>
              Credit limit adjusted for policy and affordability.
            </p>
            <p className="text-xs mt-0.5" style={{ color: '#9ca3af', fontFamily: "'Inter', sans-serif" }}>
              {results.cappedByIncomeMultiple ? 'Applied max limit cap based on monthly income. ' : ''}
              {results.scaledDownForAffordability ? 'Scaled down so 5% minimum payment does not exceed your Max EMI.' : ''}
            </p>
          </div>
        </div>
      )}

      <button onClick={onApply} className="apply-btn flex items-center justify-center gap-2 mt-1">
        Apply for this Amount
        <ArrowRight size={18} />
      </button>
    </div>
  );
}

