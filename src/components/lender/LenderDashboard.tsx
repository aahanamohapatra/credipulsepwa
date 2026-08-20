import React, { useState } from 'react';
import { Applicant, PortfolioStats } from '../../types';
import { ApplicantTable } from './ApplicantTable';
import { RiskAssessmentModal } from './RiskAssessmentModal';
import { Building2, Shield, TrendingUp, AlertCircle, CheckCircle2, DollarSign, Clock, Users, ArrowUpRight, Filter, Download, Zap, RefreshCw } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';

interface LenderDashboardProps {
  portfolioStats: PortfolioStats;
  applicants: Applicant[];
  onUpdateApplicantStatus: (id: string, status: Applicant['applicationStatus']) => void;
}

export const LenderDashboard: React.FC<LenderDashboardProps> = ({
  portfolioStats,
  applicants,
  onUpdateApplicantStatus,
}) => {
  const [selectedApplicant, setSelectedApplicant] = useState<Applicant | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSelectApplicant = (app: Applicant) => {
    setSelectedApplicant(app);
    setIsModalOpen(true);
  };

  // Risk Distribution data for mini pie
  const riskPieData = [
    { name: 'Prime (Low Risk)', value: 68, color: '#10B981' },
    { name: 'Near-Prime', value: 24, color: '#6366F1' },
    { name: 'Moderate Review', value: 8, color: '#F59E0B' },
  ];

  return (
    <div className="space-y-8 pb-16">
      
      {/* Lender Executive Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/50 to-slate-900 border border-slate-700/80 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        
        {/* Glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2">
              <Badge variant="indigo" size="sm" dot>
                Institutional Underwriting Desk
              </Badge>
              <Badge variant="emerald" size="sm">
                Live AI Risk Engine
              </Badge>
            </div>
            <h1 className="text-xl sm:text-3xl font-extrabold text-white tracking-tight mt-2">
              Alternative Credit Underwriting Desk
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
              Underwrite unbanked & gig workers with explainable AI models. Non-traditional telemetry drives <strong>85% lower defaults</strong> compared to traditional bureau models.
            </p>
          </div>

          <div className="flex items-center gap-3 w-full lg:w-auto">
            <Button
              variant="outline"
              size="sm"
              className="text-xs"
              onClick={() => alert('Exporting audited underwriting portfolio CSV...')}
            >
              <Download className="w-3.5 h-3.5 mr-1" />
              <span>Export Portfolio Data</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Top 4 Executive KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Volume */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-700/80 shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Total Capital Underwritten</span>
            <DollarSign className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-black text-white mt-2">
            ${(portfolioStats.totalUnderwritten / 1000000).toFixed(2)}M
          </p>
          <div className="mt-2 flex items-center gap-1 text-[11px] text-emerald-400">
            <TrendingUp className="w-3 h-3" />
            <span>+24.8% volume this quarter</span>
          </div>
        </div>

        {/* Default Rate Alt vs Traditional */}
        <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-950/30 to-slate-900/90 border border-emerald-500/40 shadow-glow-emerald">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Alt-Scored Default Rate</span>
            <Shield className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="flex items-baseline gap-2 mt-2">
            <p className="text-2xl font-black text-emerald-400">
              {portfolioStats.defaultRateAlt}%
            </p>
            <span className="text-xs text-slate-400 line-through">
              {portfolioStats.defaultRateTraditional}% Subprime
            </span>
          </div>
          <div className="mt-2 text-[11px] text-slate-300">
            <strong className="text-emerald-400">6.6x safer</strong> than traditional FICO models
          </div>
        </div>

        {/* Auto-Approval Rate */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-700/80 shadow-lg">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Instant Auto-Approval Rate</span>
            <Zap className="w-4 h-4 text-indigo-400" />
          </div>
          <p className="text-2xl font-black text-white mt-2">
            {portfolioStats.autoApprovalRate}%
          </p>
          <div className="mt-2 text-[11px] text-slate-400">
            Across {portfolioStats.totalApplicants.toLocaleString()} evaluated applicants
          </div>
        </div>

        {/* Turnaround Time */}
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-700/80 shadow-lg">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Avg Underwriting Speed</span>
            <Clock className="w-4 h-4 text-cyan-400" />
          </div>
          <p className="text-2xl font-black text-cyan-400 mt-2">
            {portfolioStats.avgTurnaroundSeconds}s
          </p>
          <div className="mt-2 text-[11px] text-slate-400">
            Automated API telemetry verification
          </div>
        </div>

      </div>

      {/* Portfolio Risk Distribution & Benchmarks Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Distribution Summary (8 cols) */}
        <div className="lg:col-span-8 p-6 rounded-3xl bg-slate-900/80 border border-slate-700/80 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-white tracking-tight">
                Alternative Underwriting Model Performance
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Breakdown of thin-file applicants successfully rescued from high-interest predatory debt
              </p>
            </div>
            <Badge variant="emerald" size="sm">Portfolio Health: Optimal</Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] uppercase text-slate-400 font-semibold">Tier 1 Prime Rescued</span>
              <p className="text-lg font-bold text-emerald-400 mt-1">68.4% (1,014)</p>
              <span className="text-[10px] text-slate-500">Average APR: 8.2%</span>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] uppercase text-slate-400 font-semibold">Near-Prime Accelerated</span>
              <p className="text-lg font-bold text-indigo-400 mt-1">23.6% (350)</p>
              <span className="text-[10px] text-slate-500">Average APR: 11.4%</span>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800">
              <span className="text-[10px] uppercase text-slate-400 font-semibold">Conditional / Staked</span>
              <p className="text-lg font-bold text-amber-400 mt-1">8.0% (118)</p>
              <span className="text-[10px] text-slate-500">Micro-limits with daily split</span>
            </div>
          </div>
        </div>

        {/* Mini Pie Breakdown (4 cols) */}
        <div className="lg:col-span-4 p-6 rounded-3xl bg-slate-900/80 border border-slate-700/80 shadow-xl flex flex-col justify-between">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            Risk Tier Concentration
          </h4>
          <div className="w-full h-32 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={riskPieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={35}
                  outerRadius={55}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {riskPieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-slate-900 border border-slate-700 p-2 rounded-lg text-xs">
                          <p className="font-bold text-white">{payload[0].name}: {payload[0].value}%</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-between text-[10px] text-slate-400 pt-2 border-t border-slate-800">
            <span className="text-emerald-400 font-semibold">68% Prime</span>
            <span className="text-indigo-400 font-semibold">24% Near-Prime</span>
            <span className="text-amber-400 font-semibold">8% Review</span>
          </div>
        </div>

      </div>

      {/* Main Applicant Database Table */}
      <ApplicantTable
        applicants={applicants}
        onSelectApplicant={handleSelectApplicant}
        selectedApplicantId={selectedApplicant?.id}
      />

      {/* Deep-Dive Risk Assessment Breakdown Modal */}
      <RiskAssessmentModal
        applicant={selectedApplicant}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onUpdateStatus={onUpdateApplicantStatus}
      />

    </div>
  );
};
