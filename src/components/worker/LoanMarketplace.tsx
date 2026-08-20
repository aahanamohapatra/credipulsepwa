import React, { useState } from 'react';
import { LoanOffer, CreditScore } from '../../types';
import { DollarSign, ShieldCheck, Zap, Sparkles, ArrowRight, CheckCircle2, Calculator, Percent, Clock, AlertTriangle } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

interface LoanMarketplaceProps {
  score: CreditScore;
  offers: LoanOffer[];
  onOpenPassport: () => void;
}

export const LoanMarketplace: React.FC<LoanMarketplaceProps> = ({
  score,
  offers,
  onOpenPassport,
}) => {
  const [loanAmount, setLoanAmount] = useState<number>(3500);
  const [selectedTerm, setSelectedTerm] = useState<number>(12);
  const [appliedLoanId, setAppliedLoanId] = useState<string | null>(null);

  // Math calculations: Alternative APR (8.9%) vs Predatory Subprime APR (29.9%)
  const altApr = score.overallScore >= 740 ? 0.089 : 0.119;
  const subprimeApr = 0.298;

  const calculateTotalRepayment = (principal: number, apr: number, months: number) => {
    const monthlyRate = apr / 12;
    const monthlyPayment = (principal * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -months));
    return {
      monthly: monthlyPayment,
      weekly: (monthlyPayment * 12) / 52,
      totalInterest: (monthlyPayment * months) - principal,
      totalPayment: monthlyPayment * months,
    };
  };

  const altCalc = calculateTotalRepayment(loanAmount, altApr, selectedTerm);
  const subprimeCalc = calculateTotalRepayment(loanAmount, subprimeApr, selectedTerm);
  const savings = Math.max(0, subprimeCalc.totalInterest - altCalc.totalInterest);

  const handleApply = (offerId: string) => {
    setAppliedLoanId(offerId);
    setTimeout(() => {
      alert(`🎉 Pre-Approved! Your application for $${loanAmount.toLocaleString()} has been submitted directly to the lender via your CrediPulse Verified Passport! Funds estimated within 2 hours.`);
      setAppliedLoanId(null);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      
      {/* Fair Lending Comparison & Interactive Calculator */}
      <div className="rounded-3xl bg-slate-900/90 border border-slate-700/80 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        
        {/* Glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-bold text-white tracking-tight">
                Fair Credit Loan Simulator
              </h3>
              <Badge variant="emerald" size="sm">
                <ShieldCheck className="w-3 h-3" />
                Zero Predatory APR
              </Badge>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Your <strong>{score.overallScore} Alternative Score</strong> unlocks institutional prime rates usually reserved for salaried W-2 workers.
            </p>
          </div>

          <Badge variant="indigo" size="md" className="self-start sm:self-auto">
            <Sparkles className="w-3 h-3 text-indigo-300 mr-1" />
            Pre-Approved Limit: $5,000
          </Badge>
        </div>

        {/* Sliders and Controls */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-5 rounded-2xl bg-slate-950/60 border border-slate-800">
          
          {/* Amount Slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-300">Requested Working Capital</span>
              <span className="font-mono text-base font-bold text-emerald-400">
                ${loanAmount.toLocaleString()}
              </span>
            </div>
            <input
              type="range"
              min={500}
              max={5000}
              step={100}
              value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>$500 Min</span>
              <span>$2,500</span>
              <span>$5,000 Max</span>
            </div>
          </div>

          {/* Term Selector */}
          <div className="space-y-2">
            <span className="block text-xs font-semibold text-slate-300">Repayment Duration</span>
            <div className="grid grid-cols-3 gap-2">
              {[6, 12, 18].map((term) => (
                <button
                  key={term}
                  onClick={() => setSelectedTerm(term)}
                  className={`py-2 px-3 rounded-xl text-xs font-semibold transition-all border ${
                    selectedTerm === term
                      ? 'bg-indigo-600 text-white border-indigo-400 shadow-md shadow-indigo-600/30'
                      : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {term} Months
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Head-to-Head Comparison Matrix */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
          
          {/* CrediPulse Alternative Loan */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-950/40 via-slate-900 to-slate-900 border border-emerald-500/50 shadow-glow-emerald relative">
            <div className="flex items-center justify-between pb-3 border-b border-emerald-500/20">
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                CrediPulse Partner Loan
              </span>
              <Badge variant="emerald" size="sm">{(altApr * 100).toFixed(1)}% APR</Badge>
            </div>

            <div className="mt-3 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Weekly Auto-Debit:</span>
                <span className="font-bold text-white">${altCalc.weekly.toFixed(2)} / wk</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Total Interest Paid:</span>
                <span className="font-semibold text-emerald-300">${altCalc.totalInterest.toFixed(0)}</span>
              </div>
              <div className="flex justify-between font-bold pt-2 border-t border-slate-800 text-sm">
                <span className="text-slate-200">Total Repayment:</span>
                <span className="text-emerald-400">${altCalc.totalPayment.toFixed(0)}</span>
              </div>
            </div>
          </div>

          {/* Predatory Subprime / Payday Comparison */}
          <div className="p-5 rounded-2xl bg-slate-950/80 border border-rose-500/30 opacity-75">
            <div className="flex items-center justify-between pb-3 border-b border-rose-500/20">
              <span className="text-xs font-bold text-rose-400 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" />
                Subprime Payday / Title Loan
              </span>
              <Badge variant="rose" size="sm">{(subprimeApr * 100).toFixed(1)}% APR</Badge>
            </div>

            <div className="mt-3 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Weekly Repayment:</span>
                <span className="font-bold text-slate-300">${subprimeCalc.weekly.toFixed(2)} / wk</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Total Interest Paid:</span>
                <span className="font-semibold text-rose-400">${subprimeCalc.totalInterest.toFixed(0)}</span>
              </div>
              <div className="flex justify-between font-bold pt-2 border-t border-slate-800 text-sm">
                <span className="text-slate-400">Total Repayment:</span>
                <span className="text-rose-400">${subprimeCalc.totalPayment.toFixed(0)}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Savings Callout */}
        <div className="mt-5 p-4 rounded-xl bg-gradient-to-r from-emerald-900/30 to-indigo-900/30 border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0">
              <DollarSign className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-bold text-white">
                You save <span className="text-emerald-400">${savings.toFixed(0)} in interest</span> with CrediPulse
              </p>
              <p className="text-[11px] text-slate-400">
                Direct gig platform auto-split ensures you never miss a payment.
              </p>
            </div>
          </div>

          <Button
            variant="emerald"
            size="sm"
            onClick={() => handleApply('custom_loan')}
            isLoading={appliedLoanId === 'custom_loan'}
            className="w-full sm:w-auto text-xs"
          >
            Apply for ${loanAmount.toLocaleString()}
          </Button>
        </div>

      </div>

      {/* Partner Loan Offers Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h4 className="text-base font-bold text-white tracking-tight">
            Curated Partner Micro-Capital Offers
          </h4>
          <button
            onClick={onOpenPassport}
            className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
          >
            <span>Export Verified Passport</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="rounded-2xl bg-slate-900/80 border border-slate-700/80 p-5 flex flex-col justify-between hover:border-emerald-500/40 transition-all shadow-lg card-hover"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={offer.lenderLogo}
                      alt={offer.lenderName}
                      className="w-8 h-8 rounded-lg object-cover ring-1 ring-slate-700"
                    />
                    <div>
                      <h5 className="text-xs font-bold text-white leading-tight">{offer.lenderName}</h5>
                      <span className="text-[10px] text-emerald-400 font-medium">{offer.approvalSpeed}</span>
                    </div>
                  </div>
                  <Badge variant="emerald" size="sm">Pre-Approved</Badge>
                </div>

                <h6 className="text-xs font-semibold text-slate-300 mb-2">{offer.loanType}</h6>

                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 space-y-1.5 text-xs mb-3">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Max Facility:</span>
                    <span className="font-bold text-white">${offer.maxAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Fixed Rate:</span>
                    <span className="font-bold text-emerald-400">{offer.apr}% APR</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Term:</span>
                    <span className="text-slate-300">{offer.termMonths} Months</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1 mb-4">
                  {offer.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-[9px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-400 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <Button
                variant="primary"
                size="sm"
                className="w-full text-xs"
                onClick={() => handleApply(offer.id)}
                isLoading={appliedLoanId === offer.id}
              >
                <span>Claim ${offer.maxAmount.toLocaleString()} Facility</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
