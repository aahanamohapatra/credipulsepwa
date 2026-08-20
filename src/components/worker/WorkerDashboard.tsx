import React, { useState } from 'react';
import { UserProfile, CreditScore, DataSource, AlternativePillar, LoanOffer, CashflowPoint, FactorBreakdownItem } from '../../types';
import { ScoreGauge } from '../common/ScoreGauge';
import { DataSourceCard } from './DataSourceCard';
import { CashflowTrendChart } from './CashflowTrendChart';
import { FactorBreakdown } from './FactorBreakdown';
import { LoanMarketplace } from './LoanMarketplace';
import { Shield, Sparkles, RefreshCw, Smartphone, TrendingUp, CheckCircle2, QrCode, ArrowUpRight, Zap, PlusCircle, Upload, FileText } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs } from '../ui/tabs';

interface WorkerDashboardProps {
  user: UserProfile;
  score: CreditScore;
  sources: DataSource[];
  pillars: AlternativePillar[];
  cashflow: CashflowPoint[];
  offers: LoanOffer[];
  factors: FactorBreakdownItem[];
  onToggleConnect: (sourceId: string) => void;
  onSyncSingle: (sourceId: string) => void;
  onSyncAll: () => void;
  onOpenAddDataModal: () => void;
  onOpenPassport: () => void;
  onRecalibrateScore: () => void;
  isSyncingAny: boolean;
}

export const WorkerDashboard: React.FC<WorkerDashboardProps> = ({
  user,
  score,
  sources,
  pillars,
  cashflow,
  offers,
  factors,
  onToggleConnect,
  onSyncSingle,
  onSyncAll,
  onOpenAddDataModal,
  onOpenPassport,
  onRecalibrateScore,
  isSyncingAny,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'sources' | 'loans' | 'factors'>('overview');

  const connectedCount = sources.filter((s) => s.connected).length;

  const tabs = [
    { id: 'overview', label: 'Credit Dashboard', badge: `${score.overallScore} Pts` },
    { id: 'sources', label: 'Data Sources & Uploads', badge: `${connectedCount}/${sources.length}` },
    { id: 'loans', label: 'Fair Loan Marketplace', badge: '3 Offers' },
    { id: 'factors', label: 'Score Drivers (XAI)' },
  ];

  return (
    <div className="space-y-8 pb-16">
      
      {/* Top Welcome & Worker Hero Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-slate-700/80 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        
        {/* Glow backdrop */}
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          
          {/* User Bio and Verification */}
          <div className="flex items-start gap-4 sm:gap-5">
            <div className="relative">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-2 ring-emerald-500/60 shadow-lg"
              />
              <div className="absolute -bottom-1 -right-1 p-1 bg-emerald-500 rounded-full text-slate-950 shadow-md">
                <CheckCircle2 className="w-3.5 h-3.5" />
              </div>
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                  {user.name}
                </h1>
                <Badge variant="emerald" size="sm">
                  <CheckCircle2 className="w-3 h-3" />
                  Verified Alternative Identity
                </Badge>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 mt-1 font-medium">
                {user.gigTitle}
              </p>
              
              <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-slate-400">
                <span>📍 {user.location}</span>
                <span>•</span>
                <span>📅 Member since {user.memberSince}</span>
                <span>•</span>
                <span className="text-emerald-400 font-semibold">{connectedCount} Active Data Streams</span>
              </div>
            </div>
          </div>

          {/* Quick Action Badges */}
          <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto">
            <Button
              variant="outline"
              size="sm"
              className="flex-1 lg:flex-none text-xs border-emerald-500/40 text-emerald-300 hover:bg-emerald-950/30"
              onClick={onOpenAddDataModal}
            >
              <PlusCircle className="w-3.5 h-3.5 mr-1.5 text-emerald-400" />
              <span>Input / Upload Data</span>
            </Button>
            <Button
              variant="secondary"
              size="sm"
              className="flex-1 lg:flex-none text-xs"
              onClick={onOpenPassport}
            >
              <QrCode className="w-3.5 h-3.5 mr-1.5 text-indigo-400" />
              <span>Trust Passport QR</span>
            </Button>
            <Button
              variant="emerald"
              size="sm"
              className="flex-1 lg:flex-none text-xs shadow-glow-emerald"
              onClick={onSyncAll}
              isLoading={isSyncingAny}
            >
              <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${isSyncingAny ? 'animate-spin' : ''}`} />
              <span>Sync All Streams (+30 pts)</span>
            </Button>
          </div>

        </div>
      </div>

      {/* Tabs navigation for switching views */}
      <Tabs
        tabs={tabs}
        activeTab={activeTab}
        onChange={(id) => setActiveTab(id as any)}
      />

      {/* View: Overview Dashboard */}
      {activeTab === 'overview' && (
        <div className="space-y-8">
          
          {/* Main Grid: Gauge + Key Metric Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Circular Gauge Card (5 cols) */}
            <div className="lg:col-span-5">
              <ScoreGauge
                score={score}
                onRecalibrate={onRecalibrateScore}
                isRecalibrating={isSyncingAny}
              />
            </div>

            {/* Alternative Pillars & Quick Stats (7 cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-4">
              
              {/* Top 3 Metric Stat Highlights */}
              <div className="grid grid-cols-3 gap-3">
                <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-center">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Pre-Approved Cap</span>
                  <p className="text-base sm:text-xl font-black text-emerald-400 mt-1">$5,000</p>
                  <span className="text-[10px] text-slate-500">8.9% Fixed APR</span>
                </div>
                <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-center">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Repayment Track</span>
                  <p className="text-base sm:text-xl font-black text-indigo-400 mt-1">100%</p>
                  <span className="text-[10px] text-slate-500">18 Mos Flawless</span>
                </div>
                <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-center">
                  <span className="text-[10px] text-slate-400 uppercase font-semibold">Bureau Delta</span>
                  <p className="text-base sm:text-xl font-black text-cyan-400 mt-1">+236 pts</p>
                  <span className="text-[10px] text-slate-500">vs 512 Traditional</span>
                </div>
              </div>

              {/* Pillars progress list */}
              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-700/80 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <span className="text-xs font-bold text-white uppercase tracking-wider">
                    Alternative Scoring Pillars
                  </span>
                  <span className="text-[11px] text-emerald-400 font-semibold">
                    Weighted Multi-Stream Index
                  </span>
                </div>

                <div className="space-y-2.5">
                  {pillars.map((pillar) => (
                    <div key={pillar.id} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-slate-300">{pillar.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-emerald-400 font-bold">{pillar.score}/100</span>
                          <span className="text-[10px] text-slate-500">({pillar.weight}% weight)</span>
                        </div>
                      </div>
                      <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 rounded-full"
                          style={{ width: `${pillar.score}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

          {/* Connect Data Sources Section with prominent ADD DATA button */}
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-lg font-bold text-white tracking-tight flex items-center gap-2">
                  <span>Connected Non-Traditional Data Streams</span>
                  <Badge variant="emerald" size="sm">
                    {connectedCount} of {sources.length} Active
                  </Badge>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Link verified data streams or upload statements to build and verify your Alternative Trust Score.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="text-xs border-emerald-500/40 text-emerald-300 hover:bg-emerald-950/30"
                  onClick={onOpenAddDataModal}
                >
                  <PlusCircle className="w-3.5 h-3.5 mr-1 text-emerald-400" />
                  <span>+ Input / Upload Statement</span>
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  className="text-xs"
                  onClick={onSyncAll}
                  isLoading={isSyncingAny}
                >
                  <RefreshCw className={`w-3 h-3 mr-1 ${isSyncingAny ? 'animate-spin' : ''}`} />
                  <span>Sync All</span>
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {sources.map((source) => (
                <DataSourceCard
                  key={source.id}
                  source={source}
                  onToggleConnect={onToggleConnect}
                  onSyncSingle={onSyncSingle}
                  isSyncing={source.status === 'syncing'}
                />
              ))}
            </div>
          </div>

          {/* Cashflow Inflow / Outflow Recharts Trend */}
          <CashflowTrendChart data={cashflow} />

          {/* Score Factor Breakdown */}
          <FactorBreakdown
            factors={factors}
            onQuickAction={onSyncAll}
          />

          {/* Curated Loan Marketplace */}
          <LoanMarketplace
            score={score}
            offers={offers}
            onOpenPassport={onOpenPassport}
          />

        </div>
      )}

      {/* View: Data Sources Only */}
      {activeTab === 'sources' && (
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-white">Alternative Data Stream Hub</h3>
              <p className="text-xs text-slate-400">
                Manage your verified utility bills, gig platform webhooks, wallet velocity, and peer endorsements.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                className="text-xs border-emerald-500/40 text-emerald-300"
                onClick={onOpenAddDataModal}
              >
                <PlusCircle className="w-3.5 h-3.5 mr-1" />
                <span>+ Upload New Statement</span>
              </Button>
              <Button
                variant="emerald"
                size="sm"
                onClick={onSyncAll}
                isLoading={isSyncingAny}
              >
                <RefreshCw className="w-3.5 h-3.5 mr-1" />
                <span>Sync All Streams</span>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sources.map((source) => (
              <DataSourceCard
                key={source.id}
                source={source}
                onToggleConnect={onToggleConnect}
                onSyncSingle={onSyncSingle}
                isSyncing={source.status === 'syncing'}
              />
            ))}
          </div>
        </div>
      )}

      {/* View: Loans */}
      {activeTab === 'loans' && (
        <LoanMarketplace
          score={score}
          offers={offers}
          onOpenPassport={onOpenPassport}
        />
      )}

      {/* View: Factors */}
      {activeTab === 'factors' && (
        <FactorBreakdown
          factors={factors}
          onQuickAction={onSyncAll}
        />
      )}

    </div>
  );
};
