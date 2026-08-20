import React, { useState } from 'react';
import { Applicant } from '../../types';
import { Search, Filter, ArrowUpDown, ChevronRight, CheckCircle2, AlertTriangle, Clock, Shield, Sparkles } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';

interface ApplicantTableProps {
  applicants: Applicant[];
  onSelectApplicant: (applicant: Applicant) => void;
  selectedApplicantId?: string;
}

export const ApplicantTable: React.FC<ApplicantTableProps> = ({
  applicants,
  onSelectApplicant,
  selectedApplicantId,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [tierFilter, setTierFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredApplicants = applicants.filter((app) => {
    const matchesSearch =
      app.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.platform.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.location.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesTier =
      tierFilter === 'all' ||
      (tierFilter === 'prime' && app.alternativeScore >= 740) ||
      (tierFilter === 'near-prime' && app.alternativeScore >= 680 && app.alternativeScore < 740) ||
      (tierFilter === 'moderate' && app.alternativeScore < 680);

    const matchesStatus =
      statusFilter === 'all' || app.applicationStatus.toLowerCase() === statusFilter.toLowerCase();

    return matchesSearch && matchesTier && matchesStatus;
  });

  const getStatusBadge = (status: Applicant['applicationStatus']) => {
    switch (status) {
      case 'Pre-Approved':
        return <Badge variant="emerald" size="sm" dot>Pre-Approved</Badge>;
      case 'Approved':
        return <Badge variant="emerald" size="sm">Approved</Badge>;
      case 'Pending Review':
        return <Badge variant="amber" size="sm" dot>Pending Review</Badge>;
      case 'Need Info':
        return <Badge variant="purple" size="sm">Need Info</Badge>;
      case 'Declined':
        return <Badge variant="rose" size="sm">Declined</Badge>;
      default:
        return <Badge variant="slate" size="sm">{status}</Badge>;
    }
  };

  return (
    <div className="rounded-3xl bg-slate-900/90 border border-slate-700/80 shadow-2xl overflow-hidden">
      
      {/* Table Header Controls */}
      <div className="p-5 sm:p-6 border-b border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base sm:text-lg font-bold text-white tracking-tight">
              Underwriting Pipeline & Credit Requests
            </h3>
            <Badge variant="indigo" size="sm">
              {filteredApplicants.length} Applicants
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time pipeline of informal and gig workers scored via alternative non-traditional telemetry
          </p>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-wrap items-center gap-2.5">
          
          {/* Search */}
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, gig, location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-slate-800 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Tier Filter */}
          <select
            value={tierFilter}
            onChange={(e) => setTierFilter(e.target.value)}
            className="px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
          >
            <option value="all">All Risk Tiers</option>
            <option value="prime">Prime (740+)</option>
            <option value="near-prime">Near-Prime (680–739)</option>
            <option value="moderate">Moderate (&lt;680)</option>
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
          >
            <option value="all">All Statuses</option>
            <option value="pre-approved">Pre-Approved</option>
            <option value="approved">Approved</option>
            <option value="pending review">Pending Review</option>
            <option value="need info">Need Info</option>
          </select>

        </div>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-800/80 bg-slate-950/60 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              <th className="py-3 px-4 sm:px-6">Applicant</th>
              <th className="py-3 px-4">Alt. Score vs Bureau</th>
              <th className="py-3 px-4">Inflow Velocity</th>
              <th className="py-3 px-4">Requested Loan</th>
              <th className="py-3 px-4">AI Risk Tier</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Underwrite Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-xs">
            {filteredApplicants.map((app) => {
              const isSelected = selectedApplicantId === app.id;
              const isPrime = app.alternativeScore >= 740;

              return (
                <tr
                  key={app.id}
                  onClick={() => onSelectApplicant(app)}
                  className={`cursor-pointer transition-colors group ${
                    isSelected
                      ? 'bg-indigo-950/40 border-l-4 border-l-indigo-500'
                      : 'hover:bg-slate-800/40'
                  }`}
                >
                  {/* Applicant Bio */}
                  <td className="py-3.5 px-4 sm:px-6">
                    <div className="flex items-center gap-3">
                      <img
                        src={app.avatar}
                        alt={app.name}
                        className="w-10 h-10 rounded-xl object-cover ring-1 ring-slate-700 shrink-0"
                      />
                      <div>
                        <span className="font-bold text-white group-hover:text-indigo-300 transition-colors block">
                          {app.name}
                        </span>
                        <span className="text-[11px] text-slate-400 truncate max-w-[160px] block">
                          {app.role}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono">
                          {app.platform} · {app.location}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Alt Score vs Bureau */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-baseline gap-1.5">
                      <span
                        className={`text-sm font-black ${
                          isPrime ? 'text-emerald-400' : 'text-indigo-400'
                        }`}
                      >
                        {app.alternativeScore}
                      </span>
                      <span className="text-[10px] text-slate-500 line-through">
                        {app.traditionalScore}
                      </span>
                      <span className="text-[10px] text-emerald-400 font-semibold">
                        (+{app.alternativeScore - app.traditionalScore})
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-400">
                      {app.approvalProbability}% On-Time Prob.
                    </span>
                  </td>

                  {/* Inflow */}
                  <td className="py-3.5 px-4">
                    <span className="font-bold text-slate-200">
                      ${app.monthlyInflow.toLocaleString()}/mo
                    </span>
                    <p className="text-[10px] text-emerald-400">
                      {app.netSavingsRate}% Net Savings Margin
                    </p>
                  </td>

                  {/* Requested Loan */}
                  <td className="py-3.5 px-4">
                    <span className="font-bold text-white">
                      ${app.requestedAmount.toLocaleString()}
                    </span>
                    <p className="text-[10px] text-slate-400 truncate max-w-[120px]">
                      {app.purpose}
                    </p>
                  </td>

                  {/* Risk Tier */}
                  <td className="py-3.5 px-4">
                    <Badge variant={isPrime ? 'emerald' : 'indigo'} size="sm">
                      {app.riskTier.split(' ')[0]}
                    </Badge>
                  </td>

                  {/* Status */}
                  <td className="py-3.5 px-4">
                    {getStatusBadge(app.applicationStatus)}
                  </td>

                  {/* Underwrite Button */}
                  <td className="py-3.5 px-4 text-right">
                    <Button
                      size="sm"
                      variant={isSelected ? 'emerald' : 'outline'}
                      className="text-xs py-1 px-3 h-8 group-hover:border-indigo-500"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectApplicant(app);
                      }}
                    >
                      <span>Risk Breakdown</span>
                      <ChevronRight className="w-3 h-3 ml-0.5 group-hover:translate-x-0.5 transition-transform" />
                    </Button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

    </div>
  );
};
