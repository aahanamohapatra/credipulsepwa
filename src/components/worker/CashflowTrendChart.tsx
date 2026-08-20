import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { CashflowPoint } from '../../types';
import { TrendingUp, DollarSign, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { Badge } from '../ui/badge';

interface CashflowTrendChartProps {
  data: CashflowPoint[];
}

export const CashflowTrendChart: React.FC<CashflowTrendChartProps> = ({ data }) => {
  return (
    <div className="rounded-3xl bg-slate-900/80 border border-slate-700/80 p-6 shadow-xl">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-white tracking-tight">
              Cashflow Stability & Inflow Velocity
            </h3>
            <Badge variant="emerald" size="sm">
              <ShieldCheck className="w-3 h-3" />
              Verified Inflows
            </Badge>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            12-month net liquidity trends extracted from Stripe, Uber & Apple Cash
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            <span className="text-slate-300">Total Inflow</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-indigo-400" />
            <span className="text-slate-300">Gig Earnings</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-rose-400" />
            <span className="text-slate-400">Living Expenses</span>
          </div>
        </div>
      </div>

      {/* Chart container */}
      <div className="w-full h-64 sm:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="inflowGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gigGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#6366F1" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="outflowGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F43F5E" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#F43F5E" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" vertical={false} />
            <XAxis
              dataKey="month"
              stroke="#64748B"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#64748B"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `$${v}`}
            />
            <Tooltip
              content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  return (
                    <div className="bg-slate-900 border border-slate-700 p-3 rounded-xl shadow-2xl text-xs space-y-1">
                      <p className="font-bold text-white border-b border-slate-800 pb-1">{label} Summary</p>
                      <p className="text-emerald-400 font-medium">Inflow: ${payload[0]?.value?.toLocaleString()}</p>
                      <p className="text-indigo-400 font-medium">Gig Share: ${payload[1]?.value?.toLocaleString()}</p>
                      <p className="text-rose-400 font-medium">Outflow: ${payload[2]?.value?.toLocaleString()}</p>
                      <p className="text-cyan-400 font-semibold pt-1 border-t border-slate-800">
                        Net Savings: +${((payload[0]?.value as number) - (payload[2]?.value as number))?.toLocaleString()}
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />

            <Area
              type="monotone"
              dataKey="inflow"
              stroke="#10B981"
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#inflowGrad)"
            />
            <Area
              type="monotone"
              dataKey="gigEarnings"
              stroke="#6366F1"
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#gigGrad)"
            />
            <Area
              type="monotone"
              dataKey="outflow"
              stroke="#F43F5E"
              strokeWidth={1.5}
              fillOpacity={1}
              fill="url(#outflowGrad)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Summary KPI footer */}
      <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-slate-800 text-center">
        <div>
          <span className="text-[10px] text-slate-400">Avg Monthly Inflow</span>
          <p className="text-sm sm:text-base font-extrabold text-white mt-0.5">$4,120</p>
        </div>
        <div>
          <span className="text-[10px] text-slate-400">Net Margin Retention</span>
          <p className="text-sm sm:text-base font-extrabold text-emerald-400 mt-0.5">36.2%</p>
        </div>
        <div>
          <span className="text-[10px] text-slate-400">Volatility Score</span>
          <p className="text-sm sm:text-base font-extrabold text-indigo-400 mt-0.5">Low (0.14)</p>
        </div>
      </div>
    </div>
  );
};
