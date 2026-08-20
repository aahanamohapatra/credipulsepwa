import React from 'react';
import { FactorBreakdownItem } from '../../types';
import { ShieldCheck, AlertCircle, ArrowUpRight, TrendingUp, Sparkles, CheckCircle2, ChevronRight } from 'lucide-react';
import { Badge } from '../ui/badge';

interface FactorBreakdownProps {
  factors: FactorBreakdownItem[];
  onQuickAction?: () => void;
}

export const FactorBreakdown: React.FC<FactorBreakdownProps> = ({
  factors,
  onQuickAction,
}) => {
  return (
    <div className="rounded-3xl bg-slate-900/80 border border-slate-700/80 p-6 shadow-xl space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-white tracking-tight">
              Score Drivers & Explainable AI (XAI)
            </h3>
            <Badge variant="indigo" size="sm">
              <Sparkles className="w-3 h-3 text-indigo-300" />
              Machine Learning Audit
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Transparent breakdown of why your score was calculated at this level
          </p>
        </div>
      </div>

      {/* Factor Cards List */}
      <div className="space-y-3">
        {factors.map((factor) => {
          const isPositive = factor.impact === 'positive';
          const isNegative = factor.impact === 'negative';

          return (
            <div
              key={factor.id}
              className={`p-4 rounded-2xl border transition-all ${
                isPositive
                  ? 'bg-emerald-950/20 border-emerald-500/30'
                  : isNegative
                  ? 'bg-rose-950/20 border-rose-500/30'
                  : 'bg-slate-950/40 border-slate-800'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                      isPositive
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30'
                        : isNegative
                        ? 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                        : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/30'
                    }`}
                  >
                    {isPositive ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : isNegative ? (
                      <AlertCircle className="w-4 h-4" />
                    ) : (
                      <Sparkles className="w-4 h-4" />
                    )}
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="text-xs sm:text-sm font-bold text-white">{factor.title}</h4>
                      <Badge
                        variant={isPositive ? 'emerald' : isNegative ? 'rose' : 'indigo'}
                        size="sm"
                      >
                        {factor.category}
                      </Badge>
                    </div>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">{factor.details}</p>

                    {factor.actionableTip && (
                      <div className="mt-2 p-2 rounded-lg bg-indigo-950/40 border border-indigo-500/30 flex items-center justify-between text-xs text-indigo-300">
                        <span>💡 {factor.actionableTip}</span>
                        {onQuickAction && (
                          <button
                            onClick={onQuickAction}
                            className="font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-0.5 shrink-0 ml-2"
                          >
                            <span>Sync Now</span>
                            <ChevronRight className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  <span
                    className={`inline-block font-mono font-bold text-xs sm:text-sm px-2.5 py-1 rounded-lg ${
                      isPositive
                        ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                        : isNegative
                        ? 'bg-rose-500/15 text-rose-400 border border-rose-500/30'
                        : 'bg-slate-800 text-slate-400 border border-slate-700'
                    }`}
                  >
                    {factor.points > 0 ? `+${factor.points}` : `${factor.points}`} pts
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
