/**
 * UAB Bank — Calculator Input Panel (Left Pane)
 * Design: Premium Banking Elegance
 * Features: Affordability calculator with product-specific fields
 */

import { useEffect, useState } from 'react';
import { Slider } from '@/components/ui/slider';
import {
  calculateMaxEMI,
  computeCreditCardResults,
  computeLoanResults,
  RENOVATION_MAX_LTV_ON_HOME,
  type LoanProduct,
  type CalculatorResults,
} from '../lib/loanCalculations';
import { formatFull } from '../lib/loanCalculations';
import { Calculator, User, Building2, Percent, Clock, Calendar, DollarSign } from 'lucide-react';

interface CalculatorPanelProps {
  product: LoanProduct;
  onResultsChange: (results: CalculatorResults, tenure: number) => void;
}

function InputField({
  label,
  value,
  onChange,
  prefix,
  suffix,
  icon,
  hint,
  type = 'text',
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  prefix?: string;
  suffix?: string;
  icon?: React.ReactNode;
  hint?: string;
  type?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        className="text-sm font-bold flex items-center gap-1.5"
        style={{ color: '#003366', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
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
          type={type}
          value={value}
          onChange={e => {
            if (type === 'date') {
              onChange(e.target.value);
            } else {
              onChange(e.target.value.replace(/[^0-9]/g, ''));
            }
          }}
          className="uab-input"
          style={{ paddingLeft: prefix ? '3.5rem' : '1rem', paddingRight: suffix ? '3.5rem' : '1rem' }}
          inputMode={type === 'date' ? 'none' : 'numeric'}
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

export function CalculatorPanel({ product, onResultsChange }: CalculatorPanelProps) {
  // Common fields
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [gmi, setGmi] = useState('');
  // Removed loanAmount state, as loan amount is now always calculated from property value and down payment
  const [tenureYears, setTenureYears] = useState(Math.min(10, product.maxTenureYears));

  // Home Financing fields
  const [propertyValue, setPropertyValue] = useState('');
  const [estimatedRenovationCost, setEstimatedRenovationCost] = useState('');
  const [currentHomeValue, setCurrentHomeValue] = useState('');
  const [downPaymentPct, setDownPaymentPct] = useState(product.downPaymentPct ?? 30);

  // Auto Financing fields
  const [vehicleValue, setVehicleValue] = useState('');
  const [purchasePrice, setPurchasePrice] = useState('');

  // Personal Financing fields
  const [monthlyObligations, setMonthlyObligations] = useState('');
  const [requestedLoanAmount, setRequestedLoanAmount] = useState('');
  const [mandatoryDeductions, setMandatoryDeductions] = useState('');
  const [investmentAmount, setInvestmentAmount] = useState('');
  const [consumerGoodsPurchaseAmount, setConsumerGoodsPurchaseAmount] = useState('');

  // Education Financing fields
  const [coApplicantIncome, setCoApplicantIncome] = useState('');
  const [tuitionFee, setTuitionFee] = useState('');

  // Credit Card fields
  const [annualGrossIncome, setAnnualGrossIncome] = useState(''); // legacy, keep for now to avoid losing user input when switching products

  const isHomeProduct = ['home', 'investment'].includes(product.category);
  const isAutoProduct = product.category === 'auto';
  const isPersonalProduct = product.category === 'personal';
  const isEducationProduct = product.category === 'education';
  const isCreditCardProduct = product.category === 'credit';

  // Reset when product changes
  useEffect(() => {
    setTenureYears(Math.min(10, product.maxTenureYears));
    setDownPaymentPct(product.downPaymentPct ?? 30);
  }, [product.id]);

  // Compute results whenever inputs change
  useEffect(() => {
    const parse = (v: string) => parseInt(v) || 0;

    const gmiNum = parse(gmi);
    const propNum = parse(propertyValue);
    const renovationNum = parse(estimatedRenovationCost);
    const currentHomeNum = parse(currentHomeValue);
    const requestedLoanNum = parse(requestedLoanAmount);
    const vehicleNum = parse(vehicleValue);
    const purchaseNum = parse(purchasePrice);
    const obligationsNum = parse(monthlyObligations);
    const deductionsNum = parse(mandatoryDeductions);
    const investmentNum = parse(investmentAmount);
    const consumerGoodsNum = parse(consumerGoodsPurchaseAmount);
    const coApplicantNum = parse(coApplicantIncome);
    const tuitionNum = parse(tuitionFee);
    const annualGrossNum = parse(annualGrossIncome);

    let monthlyIncome = 0;
    let principalBasis = 0;
    let hasRequiredInputs = false;
    const effectiveDownPayment = product.downPaymentPct !== undefined ? downPaymentPct : 0;
    let maxEmiReduction = 0;

    if (isCreditCardProduct) {
      // Credit card is handled separately from loans (no tenure / EMI amortization).
      monthlyIncome = gmiNum;
      hasRequiredInputs = !!dateOfBirth && monthlyIncome > 0;
      if (!hasRequiredInputs) {
        onResultsChange(
          {
            type: 'credit-card',
            monthlyIncome: 0,
            emiRatio: 0,
            maxEMI: 0,
            creditLimit: 0,
            minimumPayment: 0,
            availableCredit: 0,
            monthlyInterestRatePct: Math.round((11 / 12) * 1000) / 1000,
            annualInterestRatePct: 11,
            tenureMonths: 60,
            cappedByIncomeMultiple: false,
            scaledDownForAffordability: false,
          },
          tenureYears
        );
        return;
      }

      const results = computeCreditCardResults(monthlyIncome, 11, 60);
      onResultsChange(results, tenureYears);
      return;
    }

    if (isHomeProduct && product.id === 'renovation-home') {
      monthlyIncome = gmiNum;
      const capByHome = Math.round(currentHomeNum * RENOVATION_MAX_LTV_ON_HOME);
      principalBasis = Math.min(renovationNum, capByHome, product.maxLoanAmount);
      hasRequiredInputs =
        !!dateOfBirth && monthlyIncome > 0 && renovationNum > 0 && currentHomeNum > 0;
    } else if (isHomeProduct) {
      monthlyIncome = gmiNum;
      principalBasis = propNum;
      hasRequiredInputs = !!dateOfBirth && monthlyIncome > 0 && principalBasis > 0;
    } else if (isAutoProduct) {
      monthlyIncome = gmiNum;
      principalBasis = product.id === 'auto-loan' ? vehicleNum : purchaseNum;
      hasRequiredInputs = !!dateOfBirth && monthlyIncome > 0 && principalBasis > 0;
    } else if (isPersonalProduct) {
      monthlyIncome = gmiNum;
      if (product.id === 'personal-investment') {
        principalBasis = investmentNum;
        hasRequiredInputs = !!dateOfBirth && monthlyIncome > 0 && principalBasis > 0;
      } else if (product.id === 'personal-loan') {
        principalBasis = requestedLoanNum;
        maxEmiReduction = obligationsNum;
        hasRequiredInputs =
          !!dateOfBirth && monthlyIncome > 0 && principalBasis > 0;
      } else if (['corporate-salary-loan', 'salary-financing'].includes(product.id)) {
        principalBasis = requestedLoanNum;
        maxEmiReduction = deductionsNum;
        hasRequiredInputs =
          !!dateOfBirth && monthlyIncome > 0 && principalBasis > 0;
      } else if (product.id === 'consumer-goods') {
        principalBasis = consumerGoodsNum;
        hasRequiredInputs = !!dateOfBirth && monthlyIncome > 0 && principalBasis > 0;
      } else {
        principalBasis = 0;
        hasRequiredInputs = !!dateOfBirth && monthlyIncome > 0;
      }
    } else if (isEducationProduct) {
      monthlyIncome = coApplicantNum;
      principalBasis = tuitionNum;
      hasRequiredInputs = !!dateOfBirth && monthlyIncome > 0 && principalBasis > 0;
    }

    if (!hasRequiredInputs) {
      onResultsChange(
        {
          loanAmount: 0,
          monthlyEMI: 0,
          totalInterest: 0,
          totalRepayment: 0,
          minRequiredIncome: 0,
          maxPropertyValue: 0,
          downPaymentConsidered: effectiveDownPayment,
          principalPct: 70,
          interestPct: 30,
          maxEMI: 0,
          emiAllowed: true,
          minRequiredGMIForProperty: 0,
        },
        tenureYears
      );
      return;
    }

    const results = computeLoanResults(
      monthlyIncome,
      principalBasis,
      effectiveDownPayment,
      tenureYears,
      product.interestRate,
      product,
      maxEmiReduction
    );
    onResultsChange(results, tenureYears);
  }, [
    dateOfBirth,
    gmi,
    propertyValue,
    estimatedRenovationCost,
    currentHomeValue,
    requestedLoanAmount,
    consumerGoodsPurchaseAmount,
    downPaymentPct,
    tenureYears,
    product,
    vehicleValue,
    purchasePrice,
    monthlyObligations,
    mandatoryDeductions,
    investmentAmount,
    coApplicantIncome,
    tuitionFee,
    annualGrossIncome,
    isHomeProduct,
    isAutoProduct,
    isPersonalProduct,
    isEducationProduct,
    isCreditCardProduct,
    onResultsChange,
  ]);

  const displayMonthlyIncome = isCreditCardProduct
    ? parseInt(gmi) || 0
    : isEducationProduct
      ? parseInt(coApplicantIncome) || 0
      : parseInt(gmi) || 0;
  let maxEmiReductionDisplay = 0;
  if (isPersonalProduct && product.id === 'personal-loan')
    maxEmiReductionDisplay = parseInt(monthlyObligations) || 0;
  else if (isPersonalProduct && ['corporate-salary-loan', 'salary-financing'].includes(product.id))
    maxEmiReductionDisplay = parseInt(mandatoryDeductions) || 0;
  const displayMaxEMI = Math.max(
    0,
    calculateMaxEMI(displayMonthlyIncome) - maxEmiReductionDisplay
  );

  return (
    <div
      className="rounded-2xl p-6 flex flex-col gap-6"
      style={{
        background: 'white',
        border: '1px solid rgba(0, 51, 102, 0.1)',
        boxShadow: '0 2px 16px rgba(0, 51, 102, 0.06)',
      }}
    >
      {/* Panel Header */}
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: 'rgba(0, 51, 102, 0.08)' }}
        >
          <Calculator size={20} style={{ color: '#003366' }} />
        </div>
        <div>
          <p
            className="text-[10px] font-bold uppercase tracking-wide"
            style={{ color: '#E31E24', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Calculate Your Loan Eligibility
          </p>
          <h3
            className="font-bold text-base leading-tight mt-0.5"
            style={{ color: '#003366', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {product.type}
          </h3>
          <p className="text-xs mt-0.5" style={{ color: '#9ca3af', fontFamily: "'Inter', sans-serif" }}>
            {product.interestRate}% p.a.
          </p>
        </div>
      </div>

      <div style={{ height: 1, backgroundColor: 'rgba(0, 51, 102, 0.07)' }} />

      {/* Inputs */}
      <div className="flex flex-col gap-5">
        {/* Date of Birth - All Products */}
        <InputField
          label="Date of Birth"
          value={dateOfBirth}
          onChange={setDateOfBirth}
          type="date"
          icon={<Calendar size={14} />}
          hint="Required to calculate maximum eligible tenure"
        />

        {/* Home Financing */}
        {isHomeProduct && product.id === 'renovation-home' && (
          <>
            <InputField
              label="Gross Monthly Income"
              value={gmi}
              onChange={setGmi}
              prefix="MMK"
              icon={<User size={14} />}
              hint="Your total monthly income before deductions"
            />
            <InputField
              label="Estimated Renovation Cost"
              value={estimatedRenovationCost}
              onChange={setEstimatedRenovationCost}
              prefix="MMK"
              icon={<DollarSign size={14} />}
              hint="Total estimated cost of the renovation work"
            />
            <InputField
              label="Current Home Value"
              value={currentHomeValue}
              onChange={setCurrentHomeValue}
              prefix="MMK"
              icon={<Building2 size={14} />}
              hint={`Loan amount is capped at the lower of renovation cost, product limit, and ${Math.round(RENOVATION_MAX_LTV_ON_HOME * 100)}% of current home value`}
            />
          </>
        )}

        {isHomeProduct && product.id !== 'renovation-home' && (
          <>
            <InputField
              label="Gross Monthly Income"
              value={gmi}
              onChange={setGmi}
              prefix="MMK"
              icon={<User size={14} />}
              hint="Your total monthly income before deductions"
            />
            <InputField
              label="Property Value"
              value={propertyValue}
              onChange={setPropertyValue}
              prefix="MMK"
              icon={<Building2 size={14} />}
              hint="Estimated market value of the property"
            />
            {product.downPaymentPct !== undefined && (
              <SliderField
                label="Down Payment"
                value={downPaymentPct}
                min={10}
                max={50}
                step={5}
                displayValue={`${downPaymentPct}%`}
                onChange={setDownPaymentPct}
                icon={<Percent size={14} />}
              />
            )}
          </>
        )}

        {/* Auto Financing */}
        {isAutoProduct && (
          <>
            <InputField
              label="Gross Monthly Income"
              value={gmi}
              onChange={setGmi}
              prefix="MMK"
              icon={<User size={14} />}
              hint="Your total monthly income before deductions"
            />
            {product.id === 'auto-loan' && (
              <InputField
                label="Vehicle Value"
                value={vehicleValue}
                onChange={setVehicleValue}
                prefix="MMK"
                icon={<DollarSign size={14} />}
                hint="Estimated value of the vehicle"
              />
            )}
            {product.id === 'hire-purchase' && (
              <InputField
                label="Purchase Price"
                value={purchasePrice}
                onChange={setPurchasePrice}
                prefix="MMK"
                icon={<DollarSign size={14} />}
                hint="Total purchase price of the vehicle"
              />
            )}
            {product.downPaymentPct !== undefined && (
              <SliderField
                label="Down Payment"
                value={downPaymentPct}
                min={10}
                max={50}
                step={5}
                displayValue={`${downPaymentPct}%`}
                onChange={setDownPaymentPct}
                icon={<Percent size={14} />}
              />
            )}
          </>
        )}

        {/* Personal Financing */}
        {isPersonalProduct && (
          <>
            <InputField
              label="Gross Monthly Income"
              value={gmi}
              onChange={setGmi}
              prefix="MMK"
              icon={<User size={14} />}
              hint="Your total monthly income before deductions"
            />
            {product.id === 'personal-loan' && (
              <>
                <InputField
                  label="Loan Amount Requested"
                  value={requestedLoanAmount}
                  onChange={setRequestedLoanAmount}
                  prefix="MMK"
                  icon={<DollarSign size={14} />}
                  hint="Principal amount you wish to borrow"
                />
                <InputField
                  label="Total Monthly Obligations"
                  value={monthlyObligations}
                  onChange={setMonthlyObligations}
                  prefix="MMK"
                  icon={<DollarSign size={14} />}
                  hint="Other monthly loan payments; reduces available EMI capacity"
                />
              </>
            )}
            {product.id === 'corporate-salary-loan' && (
              <>
                <InputField
                  label="Loan Amount Requested"
                  value={requestedLoanAmount}
                  onChange={setRequestedLoanAmount}
                  prefix="MMK"
                  icon={<DollarSign size={14} />}
                  hint="Principal amount you wish to borrow"
                />
              <InputField
                label="Mandatory Monthly Deductions"
                value={mandatoryDeductions}
                onChange={setMandatoryDeductions}
                prefix="MMK"
                icon={<DollarSign size={14} />}
                hint="Fixed deductions from your salary; reduces available EMI capacity"
              />
              </>
            )}
            {product.id === 'personal-investment' && (
              <InputField
                label="Investment Amount"
                value={investmentAmount}
                onChange={setInvestmentAmount}
                prefix="MMK"
                icon={<DollarSign size={14} />}
                hint="Total investment amount"
              />
            )}
            {product.id === 'consumer-goods' && (
              <InputField
                label="Purchase Amount"
                value={consumerGoodsPurchaseAmount}
                onChange={setConsumerGoodsPurchaseAmount}
                prefix="MMK"
                icon={<DollarSign size={14} />}
                hint="Total purchase amount of goods to finance"
              />
            )}
            {product.id === 'salary-financing' && (
              <>
                <InputField
                  label="Loan Amount Requested"
                  value={requestedLoanAmount}
                  onChange={setRequestedLoanAmount}
                  prefix="MMK"
                  icon={<DollarSign size={14} />}
                  hint="Principal amount you wish to borrow"
                />
                <InputField
                  label="Mandatory Monthly Deductions"
                  value={mandatoryDeductions}
                  onChange={setMandatoryDeductions}
                  prefix="MMK"
                  icon={<DollarSign size={14} />}
                  hint="Fixed deductions from your salary; reduces available EMI capacity"
                />
              </>
            )}
          </>
        )}

        {/* Education Financing */}
        {isEducationProduct && (
          <>
            <InputField
              label="Co-Applicant's Monthly Income"
              value={coApplicantIncome}
              onChange={setCoApplicantIncome}
              prefix="MMK"
              icon={<User size={14} />}
              hint="Monthly income of the co-applicant (parent/guardian)"
            />
            <InputField
              label="Total Course / Tuition Fee"
              value={tuitionFee}
              onChange={setTuitionFee}
              prefix="MMK"
              icon={<DollarSign size={14} />}
              hint="Total cost of the course or tuition"
            />
          </>
        )}

        {/* Credit Card */}
        {isCreditCardProduct ? (
          <InputField
            label="Monthly Gross Income"
            value={gmi}
            onChange={setGmi}
            prefix="MMK"
            icon={<User size={14} />}
            hint="Used to calculate Maximum EMI via income tiers"
          />
        ) : (
          <SliderField
            label="Loan Tenure"
            value={tenureYears}
            min={1}
            max={product.maxTenureYears}
            step={1}
            displayValue={`${tenureYears} ${tenureYears === 1 ? 'Year' : 'Years'}`}
            onChange={setTenureYears}
            icon={<Clock size={14} />}
          />
        )}
      </div>

      {/* Rate info card */}
      <div
        className="rounded-xl p-4 flex items-center gap-3"
        style={{ backgroundColor: '#F0F7FF', border: '1px solid rgba(0, 51, 102, 0.1)' }}
      >
        <div className="flex flex-col gap-1 flex-1">
          <p className="text-xs font-medium" style={{ color: '#6b7280', fontFamily: "'Inter', sans-serif" }}>
            {isCreditCardProduct ? 'Interest Rate' : 'Interest Rate'}
          </p>
          <p className="text-sm font-bold" style={{ color: '#003366', fontFamily: "'JetBrains Mono', monospace" }}>
            {isCreditCardProduct
              ? `11% p.a. (${Math.round((11 / 12) * 1000) / 1000}% monthly)`
              : `${product.interestRate}% p.a.`}
          </p>
        </div>
        <div className="flex flex-col gap-1 flex-1">
          <p className="text-xs font-medium" style={{ color: '#6b7280', fontFamily: "'Inter', sans-serif" }}>
            {isCreditCardProduct ? 'Max Tenure' : 'Max Tenure'}
          </p>
          <p className="text-sm font-bold" style={{ color: '#003366', fontFamily: "'JetBrains Mono', monospace" }}>
            {isCreditCardProduct
              ? '5 Years (60 months)'
              : `${product.maxTenureYears} Years`}
          </p>
        </div>
        <div className="flex flex-col gap-1 flex-1">
          <p className="text-xs font-medium" style={{ color: '#6b7280', fontFamily: "'Inter', sans-serif" }}>
            {(isPersonalProduct && ['personal-loan', 'corporate-salary-loan', 'salary-financing'].includes(product.id))
              ? 'Available EMI (after obligations)'
              : 'Max EMI'}
          </p>
          <p className="text-sm font-bold" style={{ color: '#003366', fontFamily: "'JetBrains Mono', monospace" }}>
            MMK {formatFull(displayMaxEMI)}
          </p>
        </div>
      </div>
    </div>
  );
}
