import React, { useState } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Cell, LineChart, Line } from 'recharts';
import { Applicant } from '../../types';
import { Shield, Sparkles, CheckCircle2, AlertTriangle, X, TrendingUp, DollarSign, Calendar, MapPin, FileText, Check, ArrowRight, UserCheck } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

interface RiskAssessmentModalProps {
  applicant: Applicant | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdateStatus: (applicantId: string, newStatus: Applicant['applicationStatus']) => void;
}

export const RiskAssessmentModal: React.FC<RiskAssessmentModalProps> = ({
  applicant,
  isOpen,
  onClose,
  onUpdateStatus,
}) => {
  if (!isOpen || !applicant) return null;

  const [approvedAmount, setApprovedAmount] = useState<number>(applicant.requestedAmount);
  const [approvedApr, setApprovedApr] = useState<number>(applicant.xaiExplanation.suggestedApr);
  const [decisionStep, setDecisionStep] = useState<'review' | 'success'>('review');

  // Factor Attribution Data for Recharts Bar Chart
  // Visualizes exact point additions vs traditional penalty
  const factorBarData = [
    { factor: 'Gig Revenue Velocity', points: applicant.pillars[0]?.impactPoints || 84, fill: '#10B981', type: 'positive' },
    { factor: 'Utility & Telco Record', points: applicant.pillars[1]?.impactPoints || 68, fill: '#10B981', type: 'positive' },
    { factor: 'Wallet Cashflow Buffer', points: applicant.pillars[2]?.impactPoints || 72, fill: '#10B981', type: 'positive' },
    { factor: 'Geospatial Route Stability', points: applicant.pillars[3]?.impactPoints || 34, fill: '#6366F1', type: 'positive' },
    { factor: 'Peer Social Endorsements', points: applicant.pillars[4]?.impactPoints || 26, fill: '#6366F1', type: 'positive' },
    { factor: 'Lack of Traditional Bureau Credit', points: -35, fill: '#F43F5E', type: 'negative' },
  ];

  const handleApprove = () => {
    onUpdateStatus(applicant.id, 'Approved');
    setDecisionStep('success');
    setTimeout(() => {
      setDecisionStep('review');
      onClose();
    }, 2000);
  };

  const handleDecline = () => {
    onUpdateStatus(applicant.id, 'Declined');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden my-6 animate-in fade-in zoom-in-95 max-h-[92vh] flex flex-col">
        
        {/* Top Header */}
        <div className="p-5 sm:p-6 border-b border-slate-800 bg-slate-950/80 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <img
              src={applicant.avatar}
              alt={applicant.name}
              className="w-12 h-12 rounded-xl object-cover ring-2 ring-indigo-500/50"
            />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-white tracking-tight">{applicant.name}</h3>
                <Badge variant={applicant.alternativeScore >= 740 ? 'emerald' : 'indigo'} size="sm" dot>
                  {applicant.riskTier}
                </Badge>
              </div>
              <p className="text-xs text-slate-400">
                {applicant.role} · {applicant.platform} · {applicant.location}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block text-right">
              <span className="text-[10px] text-slate-400 font-mono">REQUESTED CAPITAL</span>
              <p className="text-lg font-black text-white">${applicant.requestedAmount.toLocaleString()}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Dossier Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Executive Score & Traditional Bureau Delta Comparison */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            
            <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-950/40 via-slate-900 to-slate-900 border border-emerald-500/40 shadow-glow-emerald">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                Alternative Trust Score
              </span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-3xl font-black text-white">{applicant.alternativeScore}</span>
                <span className="text-xs text-slate-400">/ 850</span>
              </div>
              <span className="text-xs font-semibold text-emerald-400 mt-1 block">
                {applicant.approvalProbability}% On-Time Repayment Likelihood
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Traditional Bureau Score (Thin File)
              </span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-3xl font-black text-slate-400 line-through">{applicant.traditionalScore}</span>
                <span className="text-xs text-rose-400 font-semibold ml-2">Unbanked / No FICO</span>
              </div>
              <span className="text-xs text-slate-400 mt-1 block">
                Bureau penalty bypassed via alternative telemetry
              </span>
            </div>

            <div className="p-4 rounded-2xl bg-indigo-950/30 border border-indigo-500/30">
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
                Monthly Inflow Velocity
              </span>
              <div className="flex items-baseline gap-1 mt-1">
                <span className="text-3xl font-black text-white">${applicant.monthlyInflow.toLocaleString()}</span>
                <span className="text-xs text-slate-400">/mo</span>
              </div>
              <span className="text-xs font-semibold text-indigo-300 mt-1 block">
                {applicant.netSavingsRate}% Net Savings Rate (Zero Overdrafts)
              </span>
            </div>

          </div>

          {/* Core Requirement: Risk Assessment Breakdown Bar Chart */}
          <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-700/80 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <h4 className="text-base font-bold text-white tracking-tight flex items-center gap-2">
                  <span>Risk Assessment Breakdown (Factor Attribution)</span>
                  <Badge variant="emerald" size="sm">Explainable AI Model</Badge>
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  Point contribution of non-traditional data streams offsetting traditional bureau absence
                </p>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="flex items-center gap-1 text-emerald-400 font-medium">
                  <span className="w-2.5 h-2.5 rounded-sm bg-emerald-500" /> Positive Lift
                </span>
                <span className="flex items-center gap-1 text-rose-400 font-medium">
                  <span className="w-2.5 h-2.5 rounded-sm bg-rose-500" /> Bureau Penalty
                </span>
              </div>
            </div>

            {/* Recharts Bar Chart */}
            <div className="w-full h-64 sm:h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={factorBarData}
                  layout="vertical"
                  margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" horizontal={false} />
                  <XAxis type="number" stroke="#64748B" fontSize={11} domain={[-50, 100]} />
                  <YAxis
                    type="category"
                    dataKey="factor"
                    stroke="#94A3B8"
                    fontSize={11}
                    width={150}
                    tickLine={false}
                  />
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        const data = payload[0].payload;
                        return (
                          <div className="bg-slate-900 border border-slate-700 p-3 rounded-xl shadow-2xl text-xs space-y-1">
                            <p className="font-bold text-white">{data.factor}</p>
                            <p className={data.points > 0 ? 'text-emerald-400' : 'text-rose-400'}>
                              Impact: {data.points > 0 ? `+${data.points}` : data.points} Points
                            </p>
                            <p className="text-slate-400 text-[11px]">
                              {data.points > 0
                                ? 'Verified non-traditional evidence offsets unbanked status.'
                                : 'Absence of traditional auto loans / mortgages.'}
                            </p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="points" radius={[0, 6, 6, 0]}>
                    {factorBarData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Explanatory Callout */}
            <div className="mt-4 p-3.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs leading-relaxed text-slate-300">
              <span className="font-bold text-emerald-400">💡 Underwriting Insight: </span>
              <strong>{applicant.xaiExplanation.keyStrengths[0]}</strong> This applicant demonstrates exemplary payment discipline with {applicant.utilityOnTimeRate}% utility on-time record over {applicant.gigTenureMonths} months of active gig platform income.
            </div>
          </div>

          {/* Cashflow Inflow vs Outflow Chart */}
          <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-700/80 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="text-base font-bold text-white tracking-tight">
                  6-Month Inflow vs Outflow Cashflow Velocity
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  Extracted via Open Banking & Gig Platform Direct Settlements
                </p>
              </div>
              <Badge variant="indigo" size="sm">
                Stable Cash Buffer
              </Badge>
            </div>

            <div className="w-full h-52">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={applicant.monthlyCashflow} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
                  <XAxis dataKey="month" stroke="#64748B" fontSize={11} />
                  <YAxis stroke="#64748B" fontSize={11} tickFormatter={(v) => `$${v}`} />
                  <Tooltip
                    content={({ active, payload, label }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-slate-900 border border-slate-700 p-2.5 rounded-xl text-xs space-y-1">
                            <p className="font-bold text-white">{label}</p>
                            <p className="text-emerald-400">Inflow: ${payload[0]?.value?.toLocaleString()}</p>
                            <p className="text-rose-400">Outflow: ${payload[1]?.value?.toLocaleString()}</p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Bar dataKey="inflow" fill="#10B981" radius={[4, 4, 0, 0]} name="Inflow" />
                  <Bar dataKey="outflow" fill="#F43F5E" radius={[4, 4, 0, 0]} name="Outflow" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Explainable AI Decision Factor List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                Verified Positive Drivers
              </span>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {applicant.xaiExplanation.keyStrengths.map((str, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">•</span>
                    <span>{str}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" />
                Mitigating & Risk Controls
              </span>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {applicant.xaiExplanation.mitigatingFactors.map((mit, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-400 font-bold">•</span>
                    <span>{mit}</span>
                  </li>
                ))}
                {applicant.xaiExplanation.riskFactors.map((risk, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-slate-400">
                    <span className="text-rose-400 font-bold">•</span>
                    <span>{risk}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Underwriter Decision & Term Customizer Terminal */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-900 to-indigo-950/50 border border-indigo-500/40 space-y-4 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-emerald-400" />
                  <span>Instant Underwriting Decision Terminal</span>
                </h4>
                <p className="text-xs text-slate-400">
                  Configure custom working capital terms with automated gig platform repayment split.
                </p>
              </div>
              <Badge variant="emerald" size="md">
                Algorithmic Recommendation: Approve
              </Badge>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400">Approved Facility Amount:</span>
                <p className="text-base font-bold text-white mt-1">${approvedAmount.toLocaleString()}</p>
                <span className="text-[10px] text-emerald-400">Max recommended: ${applicant.xaiExplanation.maxRecommendedLoan.toLocaleString()}</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400">Assigned Fixed APR:</span>
                <p className="text-base font-bold text-emerald-400 mt-1">{approvedApr}% APR</p>
                <span className="text-[10px] text-slate-500">Subprime competitor: 29.8%</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                <span className="text-slate-400">Repayment Mechanism:</span>
                <p className="text-xs font-semibold text-slate-200 mt-1">{applicant.xaiExplanation.dailyAutoDeductRate}</p>
                <span className="text-[10px] text-indigo-400">Direct API Auto-Split</span>
              </div>
            </div>

            {/* Decision Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <Button
                variant="emerald"
                className="w-full sm:flex-1 text-xs shadow-glow-emerald"
                onClick={handleApprove}
              >
                <CheckCircle2 className="w-4 h-4 mr-1.5" />
                <span>Issue Binding Approval (${approvedAmount.toLocaleString()} @ {approvedApr}% APR)</span>
              </Button>

              <Button
                variant="secondary"
                className="w-full sm:w-auto text-xs"
                onClick={() => alert('KYC Verification ping sent to applicant mobile number.')}
              >
                <span>Request Additional Data</span>
              </Button>

              <Button
                variant="danger"
                className="w-full sm:w-auto text-xs"
                onClick={handleDecline}
              >
                <span>Decline Application</span>
              </Button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
