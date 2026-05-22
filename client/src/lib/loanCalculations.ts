/**
 * UAB Bank Loan Calculator — Calculation Utilities
 * Design: Premium Banking Elegance
 */

export interface LoanProduct {
  id: string;
  category: string;
  type: string;
  interestRate: number;
  maxTenureYears: number;
  minLoanAmount: number;
  maxLoanAmount: number;
  downPaymentPct?: number;
  description: string;
  displayName?: string;
}

export const LOAN_PRODUCTS: LoanProduct[] = [
  // Home Financing
  { id: 'home-loan', category: 'home', type: 'Home Loan', interestRate: 13.5, maxTenureYears: 15, minLoanAmount: 5000000, maxLoanAmount: 500000000, downPaymentPct: 30, description: 'Finance your dream home with competitive rates' },
  { id: 'home-equity', category: 'home', type: 'Home Equity Loan', interestRate: 14.0, maxTenureYears: 10, minLoanAmount: 5000000, maxLoanAmount: 300000000, description: 'Leverage your home equity for financial needs' },
  { id: 'loan-against-property', category: 'home', type: 'Loan Against Property', interestRate: 14.5, maxTenureYears: 10, minLoanAmount: 10000000, maxLoanAmount: 400000000, description: 'Use your property as collateral for a loan' },
  { id: 'renovation-home', category: 'home', type: 'Renovation Financing', interestRate: 16.0, maxTenureYears: 16, minLoanAmount: 2000000, maxLoanAmount: 100000000, description: 'Transform your living space with our renovation loan' },
  { id: 'personal-investment-property', category: 'home', type: 'Personal Investment Property Financing', interestRate: 11.0, maxTenureYears: 15, minLoanAmount: 10000000, maxLoanAmount: 500000000, downPaymentPct: 30, description: 'Finance investment properties for rental income' },
  // Auto Financing
  { id: 'auto-loan', category: 'auto', type: 'Auto Loan', interestRate: 12.0, maxTenureYears: 7, minLoanAmount: 3000000, maxLoanAmount: 200000000, downPaymentPct: 20, description: 'Drive your new vehicle home today' },
  { id: 'hire-purchase', category: 'auto', type: 'Hire Purchase', interestRate: 12.0, maxTenureYears: 7, minLoanAmount: 2000000, maxLoanAmount: 100000000, downPaymentPct: 30, description: 'Affordable financing for vehicles' },

  // Personal Financing
  { id: 'personal-loan', category: 'personal', type: 'Personal Loan', interestRate: 15.0, maxTenureYears: 5, minLoanAmount: 1000000, maxLoanAmount: 50000000, description: 'Flexible financing for your personal needs' },
  { id: 'corporate-salary-loan', category: 'personal', type: 'Corporate Salary Loan', interestRate: 13.5, maxTenureYears: 5, minLoanAmount: 500000, maxLoanAmount: 30000000, description: 'Quick financing against your salary' },
  { id: 'personal-investment', category: 'personal', type: 'Personal Investment Financing', interestRate: 13.5, maxTenureYears: 12, minLoanAmount: 5000000, maxLoanAmount: 200000000, description: 'Grow your investment portfolio' },
  // Salary Financing (moved to personal category)
  { id: 'salary-financing', category: 'personal', type: 'Salary Financing', interestRate: 13.5, maxTenureYears: 5, minLoanAmount: 500000, maxLoanAmount: 30000000, description: 'Quick financing against your salary' },
  // Consumer Goods (moved to personal category)
  { id: 'consumer-goods', category: 'personal', type: 'Consumer Goods Financing', interestRate: 13.5, maxTenureYears: 5, minLoanAmount: 500000, maxLoanAmount: 20000000, description: 'Finance electronics, appliances and more' },
  // Education Financing
  { id: 'education-loan', category: 'education', type: 'Education Loan', interestRate: 8.0, maxTenureYears: 10, minLoanAmount: 1000000, maxLoanAmount: 100000000, description: 'Invest in your future with education financing' },

  // Credit Cards
  { id: 'credit-card', category: 'credit', type: 'Credit Card', interestRate: 11.0, maxTenureYears: 5, minLoanAmount: 0, maxLoanAmount: 5000000, description: 'Flexible credit card with rewards' },
];

export const LOAN_CATEGORIES = [
  { id: 'home', label: 'Home Financing', icon: '🏠', description: 'Purchase or refinance your home' },
  { id: 'auto', label: 'Auto Financing', icon: '🚗', description: 'New and used vehicle loans' },
  { id: 'personal', label: 'Personal Financing', icon: '💼', description: 'Flexible personal loans' },
  { id: 'education', label: 'Education Financing', icon: '🎓', description: 'Invest in your education' },
  { id: 'credit', label: 'Credit Cards', icon: '💳', description: 'Flexible credit card solutions' },
];

/**
 * Calculate Monthly EMI using standard formula
 * EMI = P × r × (1+r)^n / ((1+r)^n - 1)
 */
export function calculateEMI(principal: number, annualRate: number, tenureMonths: number): number {
  if (principal <= 0 || annualRate <= 0 || tenureMonths <= 0) return 0;
  const monthlyRate = annualRate / 100 / 12;
  const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths) / (Math.pow(1 + monthlyRate, tenureMonths) - 1);
  return Math.round(emi);
}

/**
 * Get EMI ratio based on monthly income (GMI)
 * ≤ 1,000,000: 35%
 * 1,000,001 – 2,000,000: 40%
 * 2,000,001 – 2,999,999: 50%
 * ≥ 3,000,000: 60%
 */
export function getEMIRatioByIncome(gmi: number): number {
  if (gmi <= 1000000) return 0.35;
  if (gmi <= 2000000) return 0.40;
  if (gmi < 3000000) return 0.50;
  return 0.60;
}

/**
 * Calculate maximum EMI based on monthly income and product rules
 */
export function calculateMaxEMI(grossMonthlyIncome: number): number {
  const emiRatio = getEMIRatioByIncome(grossMonthlyIncome);
  return Math.round(grossMonthlyIncome * emiRatio);
}

/** Max loan principal as share of current home value (renovation collateral cap) */
export const RENOVATION_MAX_LTV_ON_HOME = 0.85;

/**
 * Smallest monthly income (GMI) such that calculateMaxEMI(gmi) >= requiredMaxEmiHeadroom.
 * Used when existing obligations/deductions reduce available EMI capacity.
 */
export function calculateMinGmiForMaxEmiAllowance(requiredMaxEmiHeadroom: number): number {
  if (requiredMaxEmiHeadroom <= 0) return 0;

  let lo = 0;
  let hi = Math.max(1, Math.ceil(requiredMaxEmiHeadroom / 0.35));
  let guard = 0;
  while (calculateMaxEMI(hi) < requiredMaxEmiHeadroom && guard < 40) {
    hi = Math.min(hi * 2, 2_000_000_000);
    guard += 1;
  }

  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    const cap = calculateMaxEMI(mid);
    if (cap >= requiredMaxEmiHeadroom) {
      hi = mid;
    } else {
      lo = mid + 1;
    }
  }
  return lo;
}

/**
 * Calculate loan amount from property value and down payment
 * Loan Amount = Property Value × (1 - Down Payment %)
 */
export function calculateLoanAmountFromProperty(propertyValue: number, downPaymentPct: number): number {
  return Math.round(propertyValue * (1 - downPaymentPct / 100));
}

/**
 * Calculate minimum required income for a given loan amount
 */
export function calculateMinRequiredIncome(
  loanAmount: number,
  annualRate: number,
  tenureMonths: number
): number {
  const emi = calculateEMI(loanAmount, annualRate, tenureMonths);
  if (emi <= 0) return 0;

  const brackets = [
    { limit: 1000000, pct: 0.35 },
    { limit: 2000000, pct: 0.40 },
    { limit: 3000000, pct: 0.50 },
    { limit: Infinity, pct: 0.60 },
  ];

  for (const b of brackets) {
    const gmi = emi / b.pct;
    if (gmi <= b.limit) {
      return Math.round(gmi);
    }
  }

  return Math.round(emi / 0.60);
}

/**
 * Calculate maximum property value given loan amount and down payment %
 */
export function calculateMaxPropertyValue(loanAmount: number, downPaymentPct: number): number {
  const loanPct = (100 - downPaymentPct) / 100;
  return Math.round(loanAmount / loanPct);
}

/**
 * Format number as Myanmar Kyat with commas
 */
export function formatMMK(amount: number): string {
  if (amount >= 1000000000) {
    return (amount / 1000000000).toFixed(2) + 'B';
  }
  if (amount >= 1000000) {
    return (amount / 1000000).toFixed(2) + 'M';
  }
  return amount.toLocaleString('en-US');
}

/**
 * Format number with commas (full)
 */
export function formatFull(amount: number): string {
  return amount.toLocaleString('en-US');
}

export interface LoanResults {
  loanAmount: number;
  /** Requested amount before product max cap is applied (if user provided a value). */
  requestedLoanAmount: number;
  /** Product max cap applied to requested amount. */
  productMaxLoanAmount: number;
  /** True if requested amount exceeded product max cap. */
  wasCapped: boolean;
  monthlyEMI: number;
  totalInterest: number;
  totalRepayment: number;
  minRequiredIncome: number;
  /** Maximum eligible loan amount purely based on (GMI × tier%) affordability. */
  maxLoanAmountAsPerGMI: number;
  maxPropertyValue: number;
  downPaymentConsidered: number;
  principalPct: number;
  interestPct: number;
  maxEMI: number;
  emiAllowed: boolean;
  minRequiredGMIForProperty: number;
  /** Minimum required GMI to qualify for the requested loan amount (before product cap). */
  minRequiredGMIForLoan: number;
}

export interface CreditCardResults {
  type: 'credit-card';
  monthlyIncome: number;
  emiRatio: number;
  maxEMI: number;
  creditLimit: number;
  minimumPayment: number;
  availableCredit: number;
  monthlyInterestRatePct: number;
  annualInterestRatePct: number;
  tenureMonths: number;
  /** True if credit limit was reduced by a multiple-of-income cap. */
  cappedByIncomeMultiple: boolean;
  /** True if credit limit was reduced to satisfy min-payment affordability. */
  scaledDownForAffordability: boolean;
}

export type CalculatorResults = LoanResults | CreditCardResults;

/** International-style soft cap on credit limit as multiple of monthly income. */
export const CREDIT_CARD_LIMIT_MAX_MULTIPLE = 5; // can be changed to 3 if desired
export const CREDIT_CARD_MIN_PAYMENT_RATIO = 0.05;

export function calculatePrincipalFromEMI(targetEmi: number, annualRate: number, tenureMonths: number): number {
  const emi = Math.max(0, Math.round(targetEmi));
  if (emi <= 0 || annualRate <= 0 || tenureMonths <= 0) return 0;

  // Find the largest principal whose rounded EMI <= targetEmi
  let low = 0;
  let high = Math.max(1, Math.round(emi * tenureMonths)); // safe upper bound

  for (let i = 0; i < 36; i++) {
    const mid = Math.floor((low + high) / 2);
    const midEmi = calculateEMI(mid, annualRate, tenureMonths);
    if (midEmi <= emi) low = mid;
    else high = mid - 1;
  }
  return Math.max(0, low);
}

/**
 * Credit card affordability (banking-style)
 * - Input: Monthly Gross Income
 * - Max EMI = monthlyIncome × tier %
 * - Eligible Credit Limit = maximum principal whose EMI == Max EMI
 *   at fixed 11% p.a. for 60 months (5 years)
 * - Minimum Payment = Credit Limit × 5%
 */
export function computeCreditCardResults(monthlyIncome: number, annualInterestRatePct: number = 11, tenureMonths: number = 60): CreditCardResults {
  const income = Math.max(0, Math.round(monthlyIncome));
  const emiRatio = getEMIRatioByIncome(income);
  const maxEMI = calculateMaxEMI(income);
  const rawLimit = maxEMI > 0 ? calculatePrincipalFromEMI(maxEMI, annualInterestRatePct, tenureMonths) : 0;

  // Cap by multiple of monthly income (e.g., 3x or 5x depending on policy)
  const multipleCap = Math.round(income * CREDIT_CARD_LIMIT_MAX_MULTIPLE);
  let creditLimit = Math.min(rawLimit, multipleCap);
  const cappedByIncomeMultiple = rawLimit > 0 && creditLimit < rawLimit;

  // Affordability check: minimum payment (5% of limit) must not exceed Max EMI
  const affordableByMinPayment = maxEMI > 0 ? Math.floor(maxEMI / CREDIT_CARD_MIN_PAYMENT_RATIO) : 0;
  const beforeAffordability = creditLimit;
  creditLimit = Math.min(creditLimit, affordableByMinPayment);
  const scaledDownForAffordability = beforeAffordability > 0 && creditLimit < beforeAffordability;

  const minimumPayment = Math.round(creditLimit * CREDIT_CARD_MIN_PAYMENT_RATIO);
  const monthlyInterestRatePct = Math.round((annualInterestRatePct / 12) * 1000) / 1000;

  return {
    type: 'credit-card',
    monthlyIncome: income,
    emiRatio,
    maxEMI,
    creditLimit,
    minimumPayment,
    availableCredit: creditLimit,
    monthlyInterestRatePct,
    annualInterestRatePct,
    tenureMonths,
    cappedByIncomeMultiple,
    scaledDownForAffordability,
  };
}

export function computeLoanResults(
  grossMonthlyIncome: number,
  propertyValue: number,
  downPaymentPct: number,
  tenureYears: number,
  annualRate: number,
  loanProduct: LoanProduct,
  /** Reduces max EMI (e.g. existing loan obligations or fixed salary deductions). */
  maxEmiReduction: number = 0
): LoanResults {
  const tenureMonths = tenureYears * 12;
  const isHomeLoan = loanProduct.id === 'home-loan';
  const hasDownPayment = downPaymentPct > 0;
  const hasPropertyInput = propertyValue > 0;
  const reduction = Math.max(0, Math.round(maxEmiReduction));

  // 1. Max EMI from income tiers, minus existing monthly outflows that compete with EMI
  const maxEMI = Math.max(0, calculateMaxEMI(grossMonthlyIncome) - reduction);

  const maxLoanCap = isHomeLoan ? Math.min(loanProduct.maxLoanAmount, 500_000_000) : loanProduct.maxLoanAmount;
  const requestedLoanAmount = hasPropertyInput
    ? (hasDownPayment ? calculateLoanAmountFromProperty(propertyValue, downPaymentPct) : propertyValue)
    : 0;
  const wasCapped = requestedLoanAmount > 0 && requestedLoanAmount > maxLoanCap;

  // 2. Calculate loan amount:
  // - if asset/property value is provided: derive from value - down payment (if applicable)
  // - otherwise: derive from income affordability (max EMI)
  let loanAmount = 0;
  if (hasPropertyInput) {
    loanAmount = requestedLoanAmount;
    loanAmount = Math.max(0, Math.min(loanAmount, maxLoanCap));
  } else if (grossMonthlyIncome > 0 && maxEMI > 0) {
    let low = 0;
    let high = maxLoanCap;
    for (let i = 0; i < 28; i++) {
      const mid = (low + high) / 2;
      const emi = calculateEMI(mid, annualRate, tenureMonths);
      if (emi <= maxEMI) {
        low = mid;
      } else {
        high = mid;
      }
    }
    loanAmount = Math.round((low + high) / 2);
  }

  // 3. Calculate EMI for the resolved loan amount
  const monthlyEMI = loanAmount > 0 ? calculateEMI(loanAmount, annualRate, tenureMonths) : 0;

  // 4. Check affordability for requested amount (before product caps)
  const requestedEMI = requestedLoanAmount > 0 ? calculateEMI(requestedLoanAmount, annualRate, tenureMonths) : monthlyEMI;
  const emiAllowed = hasPropertyInput ? requestedEMI <= maxEMI : true;

  // 5. If not affordable, minimum GMI so that tiered max EMI covers this loan's EMI plus reductions
  let minRequiredGMIForProperty = 0;
  if (hasPropertyInput && !emiAllowed && requestedLoanAmount > 0) {
    const requiredHeadroom = requestedEMI + reduction;
    minRequiredGMIForProperty = calculateMinGmiForMaxEmiAllowance(requiredHeadroom);
  }
  const minRequiredGMIForLoan = minRequiredGMIForProperty;

  // Maximum eligible principal by GMI affordability (before any product cap)
  const maxLoanAmountAsPerGMI =
    grossMonthlyIncome > 0 && maxEMI > 0 ? calculatePrincipalFromEMI(maxEMI, annualRate, tenureMonths) : 0;

  // 6. If not affordable, also calculate max property value for this GMI
  let maxPropertyValue = 0;
  const shouldShowPropertyCapacity = hasPropertyInput || hasDownPayment;
  if (shouldShowPropertyCapacity && grossMonthlyIncome > 0 && maxEMI > 0) {
    // Find max loan amount that fits maxEMI
    // Use binary search
    let low = 0;
    let high = maxLoanCap;
    for (let i = 0; i < 28; i++) {
      const mid = (low + high) / 2;
      const emi = calculateEMI(mid, annualRate, tenureMonths);
      if (emi <= maxEMI) {
        low = mid;
      } else {
        high = mid;
      }
    }
    const maxLoanForGMI = Math.max(0, (low + high) / 2);
    maxPropertyValue = hasDownPayment
      ? Math.round(maxLoanForGMI / (1 - downPaymentPct / 100))
      : Math.round(maxLoanForGMI);
  }

  const totalRepayment = monthlyEMI * tenureMonths;
  const totalInterest = totalRepayment - loanAmount;
  const minRequiredIncome = calculateMinRequiredIncome(loanAmount, annualRate, tenureMonths);
  const principalPct = totalRepayment > 0 ? (loanAmount / totalRepayment) * 100 : 70;
  const interestPct = 100 - principalPct;

  return {
    loanAmount,
    requestedLoanAmount,
    productMaxLoanAmount: maxLoanCap,
    wasCapped,
    monthlyEMI,
    totalInterest,
    totalRepayment,
    minRequiredIncome,
    maxLoanAmountAsPerGMI,
    maxPropertyValue,
    downPaymentConsidered: downPaymentPct,
    principalPct,
    interestPct,
    maxEMI,
    emiAllowed,
    minRequiredGMIForProperty,
    minRequiredGMIForLoan,
  };
}
