import React, { useState } from 'react';
import { DataSource } from '../../types';
import { Car, Zap, Wallet, MapPin, Users, CheckCircle2, RefreshCw, Lock, Sparkles, AlertCircle, ChevronRight } from 'lucide-react';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';

interface DataSourceCardProps {
  source: DataSource;
  onToggleConnect: (sourceId: string) => void;
  onSyncSingle: (sourceId: string) => void;
  isSyncing: boolean;
}

export const DataSourceCard: React.FC<DataSourceCardProps> = ({
  source,
  onToggleConnect,
  onSyncSingle,
  isSyncing,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  // Dynamic Icon mapping
  const renderIcon = (name: string) => {
    switch (name) {
      case 'Car':
        return <Car className="w-5 h-5 text-emerald-400" />;
      case 'Zap':
        return <Zap className="w-5 h-5 text-amber-400" />;
      case 'Wallet':
        return <Wallet className="w-5 h-5 text-cyan-400" />;
      case 'MapPin':
        return <MapPin className="w-5 h-5 text-rose-400" />;
      case 'Users':
        return <Users className="w-5 h-5 text-purple-400" />;
      default:
        return <Sparkles className="w-5 h-5 text-indigo-400" />;
    }
  };

  const getBorderColor = () => {
    if (isSyncing) return 'border-indigo-500 ring-2 ring-indigo-500/30';
    if (source.connected) return 'border-slate-700/80 hover:border-emerald-500/40';
    return 'border-slate-800/80 hover:border-slate-700';
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative rounded-2xl bg-slate-900/80 border ${getBorderColor()} p-5 transition-all duration-200 shadow-lg hover:shadow-xl ${
        source.connected ? 'bg-gradient-to-b from-slate-900/90 to-slate-950/90' : 'opacity-80 bg-slate-950/60'
      }`}
    >
      {/* Syncing indicator scanning beam */}
      {isSyncing && <div className="scanner-beam" />}

      {/* Top Card Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-slate-800/90 border border-slate-700 flex items-center justify-center shrink-0 shadow-inner">
            {renderIcon(source.iconName)}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="text-sm font-bold text-white tracking-tight">{source.title}</h4>
              {source.connected && (
                <Badge variant="emerald" size="sm">
                  <CheckCircle2 className="w-2.5 h-2.5" />
                  <span>Synced</span>
                </Badge>
              )}
            </div>
            <p className="text-xs text-slate-400 mt-0.5">{source.provider}</p>
          </div>
        </div>

        {/* Toggle Switch */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onToggleConnect(source.id)}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              source.connected ? 'bg-emerald-600' : 'bg-slate-700'
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                source.connected ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-2 gap-2 my-3 p-3 rounded-xl bg-slate-950/60 border border-slate-800/60 text-xs">
        {source.metrics.map((metric, idx) => (
          <div key={idx} className="flex flex-col">
            <span className="text-[10px] text-slate-400 truncate">{metric.label}</span>
            <span
              className={`font-semibold text-xs mt-0.5 ${
                metric.positive ? 'text-white' : 'text-slate-500'
              }`}
            >
              {metric.value}
            </span>
          </div>
        ))}
      </div>

      {/* Score contribution & Footer actions */}
      <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5">
          <span className="text-[11px] text-slate-400">Score Impact:</span>
          {source.connected ? (
            <span className="font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">
              +{source.scoreContribution} pts
            </span>
          ) : (
            <span className="text-[11px] text-slate-500 italic">0 pts (Unlinked)</span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {source.connected ? (
            <button
              onClick={() => onSyncSingle(source.id)}
              disabled={isSyncing}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-3 h-3 text-emerald-400 ${isSyncing ? 'animate-spin' : ''}`} />
              <span>{isSyncing ? 'Syncing...' : 'Sync'}</span>
            </button>
          ) : (
            <Button
              size="sm"
              variant="outline"
              className="text-xs py-1 px-2.5 h-7"
              onClick={() => onToggleConnect(source.id)}
            >
              Link Stream
            </Button>
          )}
        </div>
      </div>

      {/* Trust & encryption footer */}
      <div className="mt-2.5 flex items-center justify-between text-[10px] text-slate-500">
        <span className="flex items-center gap-1 truncate max-w-[200px]">
          <Lock className="w-2.5 h-2.5 text-indigo-400" />
          {source.confidenceRating}
        </span>
        <span className="truncate">{source.lastSync}</span>
      </div>
    </div>
  );
};
