import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { CreditScore } from '../../types';
import { Shield, TrendingUp, Sparkles, AlertCircle, ArrowUpRight, Award } from 'lucide-react';
import { Badge } from '../ui/badge';

interface ScoreGaugeProps {
  score: CreditScore;
  onRecalibrate?: () => void;
  isRecalibrating?: boolean;
}

export const ScoreGauge: React.FC<ScoreGaugeProps> = ({
  score,
  onRecalibrate,
  isRecalibrating = false,
}) => {
  const minScore = 300;
  const maxScore = 850;
  const clampedScore = Math.max(minScore, Math.min(maxScore, score.overallScore));
  const scorePercent = (clampedScore - minScore) / (maxScore - minScore);

  // Recharts Pie data representing the gauge meter arc (180 degrees gauge)
  const activeAngle = scorePercent * 180;
  const remainingAngle = 180 - activeAngle;

  const data = [
    { name: 'ActiveScore', value: activeAngle, color: '#10B981' },
    { name: 'Remaining', value: remainingAngle, color: 'rgba(30, 41, 59, 0.6)' },
  ];

  // Dynamic color and label based on score
  const getTierDetails = (val: number) => {
    if (val >= 750) {
      return {
        label: 'Prime Equivalent',
        sublabel: 'Low Default Risk (<1.3%)',
        color: '#10B981',
        badgeVariant: 'emerald' as const,
        description: 'Qualifies for top-tier fintech micro-loans & lowest available APRs.'
      };
    } else if (val >= 700) {
      return {
        label: 'Near-Prime Tier',
        sublabel: 'Above Average Stability',
        color: '#6366F1',
        badgeVariant: 'indigo' as const,
        description: 'Qualifies for instant pre-approvals with minimal documentation.'
      };
    } else if (val >= 630) {
      return {
        label: 'Moderate Credit',
        sublabel: 'Building Track Record',
        color: '#F59E0B',
        badgeVariant: 'amber' as const,
        description: 'Syncing utility and GPS data will boost this score into Prime.'
      };
    } else {
      return {
        label: 'Emerging Credit',
        sublabel: 'Thin File Recovery',
        color: '#F43F5E',
        badgeVariant: 'rose' as const,
        description: 'Connect more data streams to rapidly establish non-traditional credit.'
      };
    }
  };

  const tier = getTierDetails(score.overallScore);
  const delta = score.overallScore - score.previousScore;

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-slate-900/90 via-slate-900/70 to-[#080E1A] border border-slate-700/70 p-6 sm:p-8 shadow-2xl">
      {/* Background glow ambiance */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full blur-3xl opacity-20 pointer-events-none transition-all duration-700"
        style={{ backgroundColor: tier.color }}
      />

      <div className="relative flex flex-col items-center text-center">
        
        {/* Header Badges */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-4">
          <Badge variant={tier.badgeVariant} size="md" dot>
            {tier.label}
          </Badge>
          <Badge variant="indigo" size="md">
            <Sparkles className="w-3 h-3 text-indigo-300 mr-1" />
            Top {100 - score.percentile}% of Gig Workers
          </Badge>
          {delta > 0 && (
            <Badge variant="emerald" size="md">
              <TrendingUp className="w-3 h-3 mr-1" />
              +{delta} pts this month
            </Badge>
          )}
        </div>

        {/* Gauge Centerpiece with Recharts & Radial Meter */}
        <div className="relative w-64 h-36 sm:w-72 sm:h-40 flex items-center justify-center mt-2">
          
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <defs>
                <linearGradient id="scoreGradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#6366F1" />
                  <stop offset="50%" stopColor="#06B6D4" />
                  <stop offset="100%" stopColor="#10B981" />
                </linearGradient>
              </defs>
              <Pie
                data={data}
                cx="50%"
                cy="100%"
                startAngle={180}
                endAngle={0}
                innerRadius={80}
                outerRadius={105}
                paddingAngle={0}
                dataKey="value"
                stroke="none"
                animationDuration={1200}
              >
                <Cell fill="url(#scoreGradient)" />
                <Cell fill="rgba(30, 41, 59, 0.4)" />
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          {/* Central Score Display */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center justify-center pb-1">
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
              Alternative Trust Score
            </span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className={`text-4xl sm:text-5xl font-black text-white tracking-tight ${isRecalibrating ? 'animate-pulse' : ''}`}>
                {score.overallScore}
              </span>
              <span className="text-sm font-semibold text-slate-400">/ 850</span>
            </div>
            <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
              <Shield className="w-3 h-3" />
              {tier.sublabel}
            </span>
          </div>
        </div>

        {/* Score Range Scale Indicators */}
        <div className="w-full max-w-xs mt-3 flex items-center justify-between text-[11px] font-mono text-slate-500 px-2">
          <span>300 (Thin)</span>
          <span className="text-indigo-400 font-semibold">680+ Fair</span>
          <span className="text-emerald-400 font-bold">750+ Prime</span>
          <span>850 (Max)</span>
        </div>

        {/* Score Summary & Recalibrate Bar */}
        <div className="w-full mt-5 pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-left">
          <div>
            <p className="text-xs font-medium text-slate-300">
              {tier.description}
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              AI Confidence: <strong className="text-slate-300">{score.confidenceScore}%</strong> · Last calculated: {score.lastRecalibrated}
            </p>
          </div>

          {onRecalibrate && (
            <button
              onClick={onRecalibrate}
              disabled={isRecalibrating}
              className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 border border-slate-700 hover:border-emerald-500/50 transition-all flex items-center gap-1.5 shrink-0 shadow-sm"
            >
              <Sparkles className={`w-3.5 h-3.5 text-emerald-400 ${isRecalibrating ? 'animate-spin' : ''}`} />
              <span>{isRecalibrating ? 'Recalibrating...' : 'Recalibrate AI'}</span>
            </button>
          )}
        </div>

      </div>
    </div>
  );
};
