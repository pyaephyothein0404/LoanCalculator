/**
 * UAB Bank — Loan Application Home Page
 * Design: Premium Banking Elegance
 * 
 * Steps:
 * 1. Product Category Selection
 * 2. Loan Type Selection
 * 3. Calculator (Dual-pane: inputs + results panel)
 * 4. Applicant Information Form
 * 5. Review & Summary
 * 6. Confirmation
 */

import { useState, useCallback } from 'react';
import { StepProgress } from '../components/StepProgress';
import { CalculatorPanel } from '../components/CalculatorPanel';
import { ResultsPanel } from '../components/ResultsPanel';
import { CreditCardResultsPanel } from '../components/CreditCardResultsPanel';
import { EmbeddedEMICalculator } from '../components/EmbeddedEMICalculator';
import { ApplicationForm, validateApplicantData, type ApplicantData } from '../components/ApplicationForm';
import {
  LOAN_CATEGORIES,
  LOAN_PRODUCTS,
  type LoanProduct,
  type LoanResults,
  type CreditCardResults,
  type CalculatorResults,
  formatFull,
} from '../lib/loanCalculations';
import { ArrowRight, ArrowLeft, CheckCircle2, Phone, Mail, MapPin } from 'lucide-react';

const HERO_BG = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663625564444/BZ4wGCfJJGgPcix2fwREnB/uab-hero-banner-a4gDdBPUvXcJc8gFUSkeiz.webp';
const UAB_LOGO_PATH = '/assets/uab-logo.png';

const EMPTY_APPLICANT: ApplicantData = {
  title: 'Mr',
  fullName: '',
  phone: '',
  email: '',
  nationality: '',
  idType: 'nrc',
  idNumber: '',
};

export default function Home() {
  const [step, setStep] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [selectedProduct, setSelectedProduct] = useState<LoanProduct | null>(null);
  const [calculatorResults, setCalculatorResults] = useState<CalculatorResults | null>(null);
  const [tenureYears, setTenureYears] = useState(10);
  const [applicant, setApplicant] = useState<ApplicantData>(EMPTY_APPLICANT);
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof ApplicantData, string>>>({});
  const [calculatorMode, setCalculatorMode] = useState<'affordability' | 'emi'>('affordability');
  const [logoLoadError, setLogoLoadError] = useState(false);

  const categoryProducts = LOAN_PRODUCTS.filter(p => p.category === selectedCategory);

  const handleResultsChange = useCallback((results: CalculatorResults, tenure: number) => {
    setCalculatorResults(results);
    setTenureYears(tenure);
  }, []);

  const handleNext = () => {
    if (step === 4) {
      const errors = validateApplicantData(applicant);
      if (Object.keys(errors).length > 0) {
        setFormErrors(errors);
        return;
      }
      setFormErrors({});
    }
    setStep(s => s + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setStep(s => s - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleApplyFromPanel = () => {
    setStep(4);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const canProceed = () => {
    if (step === 1) return !!selectedCategory;
    if (step === 2) return !!selectedProduct;
    if (step === 3) {
      if (!selectedProduct || !calculatorResults) return false;
      if (selectedProduct.category === 'credit') {
        const r = calculatorResults as CreditCardResults;
        return r.type === 'credit-card' && r.creditLimit > 0;
      }
      return (calculatorResults as LoanResults).loanAmount > 0;
    }
    return true;
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F1F9FF' }}>
      {/* Top Nav */}
      <nav
        className="sticky top-0 z-50"
        style={{
          background: 'linear-gradient(90deg, #E7F6FF 0%, #EAFDE7 48%, #F1ECFF 100%)',
          boxShadow: '0 2px 16px rgba(67, 56, 202, 0.12)',
          borderBottom: '1px solid rgba(59, 130, 246, 0.15)',
        }}
      >
        <div className="container flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            {!logoLoadError ? (
              <img
                src={UAB_LOGO_PATH}
                alt="UAB Bank"
                className="h-9 w-auto object-contain"
                onError={() => setLogoLoadError(true)}
              />
            ) : (
              <div className="font-extrabold text-lg" style={{ color: '#1F3FA6', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                uab bank
              </div>
            )}
          </div>
          <div className="flex items-center gap-3">
            <span
              className="hidden sm:block text-sm font-medium"
              style={{ color: '#334155', fontFamily: "'Inter', sans-serif" }}
            >
              Loan Eligibility Calculator
            </span>
            <a
              href="https://www.uab.com.mm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs px-3 py-1.5 rounded-lg font-semibold transition-all"
              style={{
                backgroundColor: 'rgba(67, 56, 202, 0.08)',
                color: '#3730A3',
                fontFamily: "'Inter', sans-serif",
              }}
            >
              uab.com.mm ↗
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Banner */}
      {step === 1 && (
        <div
          className="relative h-80 bg-cover bg-center flex items-center justify-center"
          style={{ backgroundImage: `url(${HERO_BG})` }}
        >
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.55) 0%, rgba(34,197,94,0.35) 45%, rgba(124,58,237,0.38) 100%)' }}
          />
          <div className="relative text-center text-white px-4 max-w-2xl">
            <div
              className="inline-block px-4 py-1.5 rounded-full mb-4 font-bold text-sm"
              style={{ backgroundColor: '#7C3AED' }}
            >
              Myanmar's Best Bank 2025
            </div>
            <h1
              className="text-4xl sm:text-5xl font-black mb-4"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: '-0.02em' }}
            >
              Find Your Perfect <span style={{ color: '#22C55E' }}>Loan Solution</span>
            </h1>
            <p
              className="text-sm sm:text-base opacity-90"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Get instant eligibility results with our smart calculator. Competitive rates, flexible tenure, trusted by thousands.
            </p>
            <div className="flex flex-wrap justify-center gap-4 mt-6 text-xs sm:text-sm font-semibold">
              <span>🎯 From 12% p.a.</span>
              <span>⏱ Up to 15 Years</span>
              <span>⚡ Quick Approval</span>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="container py-8 sm:py-12">
        {/* Step Progress */}
        <div className="mb-8">
          <StepProgress currentStep={step} />
        </div>

        {/* ─── STEP 1: Category Selection ─── */}
        {step === 1 && (
          <div className="animate-slide-in">
            <div className="mb-6">
              <h2
                className="font-bold text-2xl mb-1"
                style={{ color: '#003366', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Select Financing Category
              </h2>
              <p className="text-sm" style={{ color: '#6b7280', fontFamily: "'Inter', sans-serif" }}>
                Choose the type of financing that best suits your needs
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {LOAN_CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setStep(2);
                  }}
                  className="group relative rounded-2xl p-6 text-left transition-all hover:shadow-lg"
                  style={{
                    background: selectedCategory === cat.id ? '#7C3AED' : 'white',
                    border: selectedCategory === cat.id ? 'none' : '1px solid rgba(124,58,237,0.15)',
                    color: selectedCategory === cat.id ? 'white' : '#7C3AED',
                  }}
                >
                  <div className="text-3xl mb-3">{cat.icon}</div>
                  <h3 className="font-bold text-sm mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                    {cat.label}
                  </h3>
                  <p
                    className="text-xs"
                    style={{
                      color: selectedCategory === cat.id ? 'rgba(255,255,255,0.7)' : '#6B7280',
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    {cat.description}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ─── STEP 2: Loan Type Selection ─── */}
        {step === 2 && selectedCategory && (
          <div className="animate-slide-in">
            <div className="mb-6">
              <h2
                className="font-bold text-2xl mb-1"
                style={{ color: '#003366', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Select Loan Type
              </h2>
              <p className="text-sm" style={{ color: '#6b7280', fontFamily: "'Inter', sans-serif" }}>
                Choose the specific loan product that matches your requirement
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {categoryProducts.map(product => (
                <button
                  key={product.id}
                  onClick={() => {
                    setSelectedProduct(product);
                    setStep(3);
                  }}
                  className="rounded-2xl p-5 text-left transition-all hover:shadow-lg"
                  style={{
                    background: 'white',
                    border: '1px solid rgba(0,51,102,0.1)',
                  }}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3
                        className="font-bold text-base"
                        style={{ color: '#003366', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                      >
                        {product.type}
                      </h3>
                      <p className="text-xs mt-1" style={{ color: '#6b7280', fontFamily: "'Inter', sans-serif" }}>
                        {product.description}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <p style={{ color: '#9ca3af', fontFamily: "'Inter', sans-serif" }}>Interest Rate</p>
                      <p className="font-bold" style={{ color: '#E31E24', fontFamily: "'JetBrains Mono', monospace" }}>
                        {product.interestRate}%
                      </p>
                    </div>
                    <div>
                      <p style={{ color: '#9ca3af', fontFamily: "'Inter', sans-serif" }}>Max Tenure</p>
                      <p className="font-bold" style={{ color: '#003366', fontFamily: "'JetBrains Mono', monospace" }}>
                        {product.maxTenureYears} Yrs
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ─── STEP 3: Calculator ─── */}
        {step === 3 && selectedProduct && (
          <div className="animate-slide-in">
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <p
                  className="text-[11px] font-bold uppercase tracking-wide mb-1"
                  style={{ color: '#E31E24', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {calculatorMode === 'affordability' ? 'Calculate Your Loan Eligibility' : 'EMI Calculator'}
                </p>
                <h2
                  className="font-bold text-2xl mb-1 leading-tight"
                  style={{ color: '#003366', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {selectedProduct.type}
                </h2>
                <p className="text-sm" style={{ color: '#6b7280', fontFamily: "'Inter', sans-serif" }}>
                  {calculatorMode === 'affordability'
                    ? 'Enter your details to see affordability, loan amount, and monthly EMI.'
                    : 'Calculate your monthly EMI, total interest, and repayment amount'}
                </p>
              </div>

              {/* Toggle Button */}
              <div className="flex items-center gap-2 bg-white rounded-lg p-1" style={{ border: '1px solid rgba(0,51,102,0.2)' }}>
                <button
                  onClick={() => setCalculatorMode('affordability')}
                  className="px-4 py-2 rounded-md font-semibold text-sm transition-all"
                  style={{
                    backgroundColor: calculatorMode === 'affordability' ? '#003366' : 'transparent',
                    color: calculatorMode === 'affordability' ? 'white' : '#6b7280',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                  }}
                >
                  Affordability
                </button>
                <button
                  onClick={() => setCalculatorMode('emi')}
                  className="px-4 py-2 rounded-md font-semibold text-sm transition-all"
                  style={{
                    backgroundColor: calculatorMode === 'emi' ? '#003366' : 'transparent',
                    color: calculatorMode === 'emi' ? 'white' : '#6b7280',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                  }}
                >
                  EMI Calculator
                </button>
              </div>
            </div>

            {/* Affordability Calculator Mode */}
            {calculatorMode === 'affordability' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left: Calculator Inputs */}
                <div>
                  <CalculatorPanel product={selectedProduct} onResultsChange={handleResultsChange} />
                </div>

                {/* Right: Results Panel */}
                <div className="lg:sticky lg:top-24 lg:self-start">
                  <ResultsPanel
                    results={
                      (calculatorResults as LoanResults) ?? {
                        loanAmount: 0,
                        requestedLoanAmount: 0,
                        productMaxLoanAmount: 0,
                        wasCapped: false,
                        monthlyEMI: 0,
                        totalInterest: 0,
                        totalRepayment: 0,
                        minRequiredIncome: 0,
                        maxLoanAmountAsPerGMI: 0,
                        maxPropertyValue: 0,
                        downPaymentConsidered: 0,
                        principalPct: 70,
                        interestPct: 30,
                        maxEMI: 0,
                        emiAllowed: true,
                        minRequiredGMIForProperty: 0,
                        minRequiredGMIForLoan: 0,
                      }
                    }
                    tenureYears={tenureYears}
                    onApply={handleApplyFromPanel}
                    isVisible={
                      selectedProduct.category !== 'credit' &&
                      !!calculatorResults &&
                      (calculatorResults as LoanResults).loanAmount > 0
                    }
                  />
                  <CreditCardResultsPanel
                    results={
                      ((calculatorResults as CreditCardResults) ?? {
                        type: 'credit-card',
                        monthlyIncome: 0,
                        emiRatio: 0,
                        maxEMI: 0,
                        creditLimit: 0,
                        minimumPayment: 0,
                        availableCredit: 0,
                        monthlyInterestRatePct: 0,
                        annualInterestRatePct: 0,
                        tenureMonths: 0,
                        cappedByIncomeMultiple: false,
                        scaledDownForAffordability: false,
                      }) as CreditCardResults
                    }
                    onApply={handleApplyFromPanel}
                    isVisible={
                      selectedProduct.category === 'credit' &&
                      !!calculatorResults &&
                      (calculatorResults as CreditCardResults).type === 'credit-card' &&
                      (calculatorResults as CreditCardResults).creditLimit > 0
                    }
                  />
                </div>
              </div>
            )}

            {/* EMI Calculator Mode */}
            {calculatorMode === 'emi' && (
              <div
                className="rounded-2xl p-6"
                style={{
                  background: 'white',
                  border: '1px solid rgba(0, 51, 102, 0.1)',
                  boxShadow: '0 2px 16px rgba(0, 51, 102, 0.06)',
                }}
              >
                <EmbeddedEMICalculator />
              </div>
            )}
          </div>
        )}

        {/* ─── STEP 4: Applicant Information ─── */}
        {step === 4 && (
          <div className="animate-slide-in max-w-2xl mx-auto">
            <div className="mb-6">
              <h2
                className="font-bold text-2xl mb-1"
                style={{ color: '#003366', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Applicant Information
              </h2>
              <p className="text-sm" style={{ color: '#6b7280', fontFamily: "'Inter', sans-serif" }}>
                Please provide your details to proceed with the application
              </p>
            </div>
            <div
              className="rounded-2xl p-6"
              style={{
                background: 'white',
                border: '1px solid rgba(0, 51, 102, 0.1)',
                boxShadow: '0 2px 16px rgba(0, 51, 102, 0.06)',
              }}
            >
              <ApplicationForm data={applicant} onChange={setApplicant} errors={formErrors} />
            </div>
          </div>
        )}

        {/* ─── STEP 5: Review ─── */}
        {step === 5 && selectedProduct && calculatorResults && selectedProduct.category !== 'credit' && (
          <div className="animate-slide-in max-w-2xl mx-auto">
            <div className="mb-6">
              <h2
                className="font-bold text-2xl mb-1"
                style={{ color: '#003366', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Review Your Loan Summary
              </h2>
              <p className="text-sm" style={{ color: '#6b7280', fontFamily: "'Inter', sans-serif" }}>
                Please review all details before submitting your application
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {/* Loan Details */}
              <div
                className="rounded-2xl p-6"
                style={{ background: 'white', border: '1px solid rgba(0,51,102,0.1)', boxShadow: '0 2px 12px rgba(0,51,102,0.05)' }}
              >
                <h3 className="font-bold mb-4" style={{ color: '#003366', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Loan Details
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p style={{ color: '#9ca3af', fontFamily: "'Inter', sans-serif" }}>Product</p>
                    <p className="font-bold" style={{ color: '#003366' }}>
                      {selectedProduct.type}
                    </p>
                  </div>
                  <div>
                    <p style={{ color: '#9ca3af', fontFamily: "'Inter', sans-serif" }}>Loan Amount</p>
                    <p className="font-bold" style={{ color: '#003366' }}>
                      MMK {formatFull((calculatorResults as LoanResults).loanAmount)}
                    </p>
                  </div>
                  <div>
                    <p style={{ color: '#9ca3af', fontFamily: "'Inter', sans-serif" }}>Monthly EMI</p>
                    <p className="font-bold" style={{ color: '#E31E24' }}>
                      MMK {formatFull((calculatorResults as LoanResults).monthlyEMI)}
                    </p>
                  </div>
                  <div>
                    <p style={{ color: '#9ca3af', fontFamily: "'Inter', sans-serif" }}>Tenure</p>
                    <p className="font-bold" style={{ color: '#003366' }}>
                      {tenureYears} Years
                    </p>
                  </div>
                </div>
              </div>

              {/* Applicant Details */}
              <div
                className="rounded-2xl p-6"
                style={{ background: 'white', border: '1px solid rgba(0,51,102,0.1)', boxShadow: '0 2px 12px rgba(0,51,102,0.05)' }}
              >
                <h3 className="font-bold mb-4" style={{ color: '#003366', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Applicant Details
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p style={{ color: '#9ca3af', fontFamily: "'Inter', sans-serif" }}>Name</p>
                    <p className="font-bold" style={{ color: '#003366' }}>
                      {applicant.title} {applicant.fullName}
                    </p>
                  </div>
                  <div>
                    <p style={{ color: '#9ca3af', fontFamily: "'Inter', sans-serif" }}>Email</p>
                    <p className="font-bold" style={{ color: '#003366' }}>
                      {applicant.email}
                    </p>
                  </div>
                  <div>
                    <p style={{ color: '#9ca3af', fontFamily: "'Inter', sans-serif" }}>Phone</p>
                    <p className="font-bold" style={{ color: '#003366' }}>
                      {applicant.phone}
                    </p>
                  </div>
                  <div>
                    <p style={{ color: '#9ca3af', fontFamily: "'Inter', sans-serif" }}>{applicant.idType.toUpperCase()}</p>
                    <p className="font-bold" style={{ color: '#003366' }}>
                      {applicant.idNumber}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ─── STEP 6: Confirmation ─── */}
        {step === 6 && (
          <div className="animate-slide-in max-w-2xl mx-auto">
            <div className="text-center">
              <div className="mb-6 flex justify-center">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: 'rgba(227, 30, 36, 0.1)' }}
                >
                  <CheckCircle2 size={32} style={{ color: '#E31E24' }} />
                </div>
              </div>
              <h2
                className="font-bold text-3xl mb-2"
                style={{ color: '#003366', fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                Application Submitted!
              </h2>
              <p className="text-sm mb-6" style={{ color: '#6b7280', fontFamily: "'Inter', sans-serif" }}>
                Your loan application has been successfully submitted. Our team will review your details and contact you shortly.
              </p>

              <div
                className="rounded-2xl p-6 mb-6 text-left"
                style={{ background: 'white', border: '1px solid rgba(0,51,102,0.1)' }}
              >
                <p className="text-xs mb-2" style={{ color: '#9ca3af', fontFamily: "'Inter', sans-serif" }}>
                  Reference Number
                </p>
                <p
                  className="font-bold text-lg"
                  style={{ color: '#003366', fontFamily: "'JetBrains Mono', monospace" }}
                >
                  UAB-{Date.now().toString().slice(-8).toUpperCase()}
                </p>
              </div>

              <div
                className="rounded-2xl p-6 mb-6"
                style={{ backgroundColor: 'rgba(0,51,102,0.05)', border: '1px solid rgba(0,51,102,0.1)' }}
              >
                <h3 className="font-bold mb-4" style={{ color: '#003366', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  What's Next?
                </h3>
                <div className="space-y-3 text-sm text-left">
                  <div className="flex gap-3">
                    <Phone size={16} style={{ color: '#E31E24', flexShrink: 0 }} />
                    <div>
                      <p className="font-semibold" style={{ color: '#003366' }}>
                        We'll Call You
                      </p>
                      <p style={{ color: '#6b7280', fontFamily: "'Inter', sans-serif" }}>
                        Our loan officer will contact you within 24 hours
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Mail size={16} style={{ color: '#E31E24', flexShrink: 0 }} />
                    <div>
                      <p className="font-semibold" style={{ color: '#003366' }}>
                        Confirmation Email
                      </p>
                      <p style={{ color: '#6b7280', fontFamily: "'Inter', sans-serif" }}>
                        Check your email for application details and next steps
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <MapPin size={16} style={{ color: '#E31E24', flexShrink: 0 }} />
                    <div>
                      <p className="font-semibold" style={{ color: '#003366' }}>
                        Visit Our Branch
                      </p>
                      <p style={{ color: '#6b7280', fontFamily: "'Inter', sans-serif" }}>
                        Bring your documents to finalize the loan process
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  setStep(1);
                  setSelectedCategory('');
                  setSelectedProduct(null);
                  setCalculatorResults(null);
                  setApplicant(EMPTY_APPLICANT);
                }}
                className="w-full py-3 rounded-lg font-bold transition-all"
                style={{
                  backgroundColor: '#003366',
                  color: 'white',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                }}
              >
                Start New Application
              </button>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        {step < 6 && (
          <div className="mt-8 flex justify-between gap-4">
            <button
              onClick={handleBack}
              disabled={step === 1}
              className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              style={{
                backgroundColor: step === 1 ? 'transparent' : 'white',
                color: '#003366',
                border: '1px solid rgba(0,51,102,0.2)',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
            >
              <ArrowLeft size={16} />
              Back
            </button>
            <button
              onClick={handleNext}
              disabled={!canProceed()}
              className="flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed ml-auto"
              style={{
                backgroundColor: canProceed() ? '#7C3AED' : '#d1d5db',
                color: 'white',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
            >
              {step === 5 ? 'Submit Application' : 'Continue'}
              <ArrowRight size={16} />
            </button>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer
        className="mt-12"
        style={{
          background: 'linear-gradient(90deg, #E7F6FF 0%, #EAFDE7 48%, #F1ECFF 100%)',
          color: '#334155',
          fontFamily: "'Inter', sans-serif",
        }}
      >
        <div className="container py-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                {!logoLoadError ? (
                  <img
                    src={UAB_LOGO_PATH}
                    alt="UAB Bank"
                    className="h-8 w-auto object-contain"
                    onError={() => setLogoLoadError(true)}
                  />
                ) : (
                  <span className="font-bold text-base" style={{ color: '#1F3FA6' }}>uab bank</span>
                )}
              </div>
              <p className="text-xs opacity-75">Myanmar's Best Bank 2025. Connect, Create, Change.</p>
            </div>
            <div>
              <h4 className="font-bold mb-3 text-sm">Contact</h4>
              <p className="text-xs opacity-75 mb-1">📞 09-840005000</p>
              <p className="text-xs opacity-75 mb-1">📧 info@uab.com.mm</p>
              <p className="text-xs opacity-75">🌐 www.uab.com.mm</p>
            </div>
            <div>
              <h4 className="font-bold mb-3 text-sm">Address</h4>
              <p className="text-xs opacity-75">uab Tower @ Times City</p>
              <p className="text-xs opacity-75">Kyun Taw Road, Kamaryut Township</p>
              <p className="text-xs opacity-75">Yangon 11041, Myanmar</p>
            </div>
          </div>
          <div
            className="border-t mt-8 pt-6 text-center text-xs opacity-60"
            style={{ borderColor: 'rgba(59, 130, 246, 0.25)' }}
          >
            <p>© 2025 United Amara Bank Ltd. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
