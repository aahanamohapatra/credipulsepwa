import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { RefreshCw, CheckCircle2, Shield, Sparkles, ArrowRight, Zap, TrendingUp, Lock } from 'lucide-react';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

interface SyncModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSyncComplete: (pointsGained: number) => void;
}

export const SyncModal: React.FC<SyncModalProps> = ({
  isOpen,
  onClose,
  onSyncComplete,
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [pointsBump] = useState(30);

  const syncSteps = [
    { title: 'Connecting to Driver & Banking Endpoints', desc: 'Authenticating OAuth 2.0 tokens for Uber, DoorDash & Stripe...' },
    { title: 'Ingesting 3,120+ Transaction & Invoice Records', desc: 'Parsing 18 months of utility statements and daily wallet inflows...' },
    { title: 'Executing Geospatial & Cashflow AI Risk Model', desc: 'Analyzing route consistency, dwell times, and 35% savings margin...' },
    { title: 'Recalibrating Alternative Trust Score Matrix', desc: 'Applying non-traditional credit weighting algorithms...' },
  ];

  useEffect(() => {
    if (!isOpen) {
      setCurrentStep(0);
      setProgress(0);
      setIsCompleted(false);
      return;
    }

    // Progress simulation
    let currentP = 0;
    const interval = setInterval(() => {
      currentP += 4;
      setProgress((prev) => {
        const next = Math.min(100, prev + 4);
        if (next >= 25 && next < 50) setCurrentStep(1);
        else if (next >= 50 && next < 80) setCurrentStep(2);
        else if (next >= 80 && next < 100) setCurrentStep(3);
        else if (next >= 100) {
          clearInterval(interval);
          setIsCompleted(true);
          // Trigger Confetti Celebration!
          confetti({
            particleCount: 80,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#10B981', '#6366F1', '#34D399', '#06B6D4'],
          });
        }
        return next;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleFinish = () => {
    onSyncComplete(pointsBump);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700/90 rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95">
        
        {/* Glow Accent */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none" />

        {/* Modal Header */}
        <div className="p-6 border-b border-slate-800 text-center relative">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 mb-3 shadow-glow-emerald">
            <RefreshCw className={`w-6 h-6 text-emerald-400 ${!isCompleted ? 'animate-spin' : ''}`} />
          </div>
          <h3 className="text-xl font-bold text-white tracking-tight">
            {isCompleted ? 'Data Sync & Score Recalibration Complete!' : 'Live Data Stream Ingestion'}
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            {isCompleted
              ? 'Your non-traditional credit profile has been updated in real-time.'
              : 'Verifying cryptographic evidence across gig apps, utility grids & digital wallets.'}
          </p>
        </div>

        {/* Modal Content */}
        <div className="p-6 space-y-5">
          
          {/* Progress Bar */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-slate-400">Ingestion Telemetry</span>
              <span className="text-emerald-400 font-mono">{progress}%</span>
            </div>
            <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-700">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400 rounded-full transition-all duration-150"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Stepper list */}
          <div className="space-y-3">
            {syncSteps.map((step, idx) => {
              const isDone = currentStep > idx || isCompleted;
              const isCurrent = currentStep === idx && !isCompleted;
              return (
                <div
                  key={idx}
                  className={`flex items-start gap-3 p-3 rounded-xl border transition-all ${
                    isDone
                      ? 'bg-emerald-950/20 border-emerald-500/30 text-slate-200'
                      : isCurrent
                      ? 'bg-indigo-950/30 border-indigo-500/40 text-white shadow-sm'
                      : 'bg-slate-950/40 border-slate-800/60 text-slate-500'
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {isDone ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : isCurrent ? (
                      <div className="w-4 h-4 rounded-full border-2 border-indigo-400 border-t-transparent animate-spin" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border border-slate-700 flex items-center justify-center text-[10px]">
                        {idx + 1}
                      </div>
                    )}
                  </div>
                  <div>
                    <h5 className="text-xs font-bold leading-tight">{step.title}</h5>
                    <p className="text-[11px] text-slate-400 mt-0.5">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Score Bump Result Box (when finished) */}
          {isCompleted && (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950/50 to-slate-900 border border-emerald-500/40 shadow-glow-emerald animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">Score Boost Awarded</span>
                  <h4 className="text-base font-extrabold text-white mt-0.5">
                    Alternative Score Bumped!
                  </h4>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Unlocked Prime status & lower interest rates.
                  </p>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center gap-1 text-2xl font-black text-emerald-400">
                    <TrendingUp className="w-5 h-5" />
                    +{pointsBump} pts
                  </span>
                  <p className="text-[10px] text-slate-400">Now 748 / 850</p>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-6 pt-0 flex items-center justify-end gap-3">
          {isCompleted ? (
            <Button
              variant="emerald"
              className="w-full shadow-glow-emerald"
              onClick={handleFinish}
            >
              <Sparkles className="w-4 h-4 mr-1.5" />
              <span>Apply Score Boost & Return to Dashboard</span>
            </Button>
          ) : (
            <Button
              variant="ghost"
              size="sm"
              className="text-xs text-slate-400"
              onClick={onClose}
            >
              Run in Background
            </Button>
          )}
        </div>

      </div>
    </div>
  );
};
