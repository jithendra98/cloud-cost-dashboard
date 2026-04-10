import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;

  return (
    <div
      className="glass-card p-4 min-w-[200px]"
      style={{
        background: 'rgba(15, 23, 42, 0.95)',
        border: '1px solid rgba(99, 102, 241, 0.2)',
      }}
    >
      <p className="text-sm font-semibold text-white mb-2">{label}</p>
      {payload.map((entry, idx) => (
        <div key={idx} className="flex items-center justify-between gap-6 text-xs py-0.5">
          <div className="flex items-center gap-2">
            <div
              className="w-2.5 h-2.5 rounded-full"
              style={{ background: entry.color }}
            ></div>
            <span className="text-slate-400">{entry.name}</span>
          </div>
          <span className="text-white font-medium">${entry.value?.toLocaleString()}</span>
        </div>
      ))}
      <div className="border-t border-white/10 mt-2 pt-2 flex justify-between text-xs">
        <span className="text-slate-400">Total</span>
        <span className="text-white font-bold">
          ${payload.reduce((s, e) => s + (e.value || 0), 0).toLocaleString()}
        </span>
      </div>
    </div>
  );
};

const COLORS = {
  EC2: '#6366f1',
  S3: '#06b6d4',
  Lambda: '#8b5cf6',
  RDS: '#f59e0b',
  CloudFront: '#10b981',
};

export default function CostChart({ data }) {
  if (!data?.length) {
    return (
      <div className="glass-card p-6 flex items-center justify-center h-[400px]">
        <p className="text-slate-500">No trend data available</p>
      </div>
    );
  }

  return (
    <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: '300ms' }}>
      <h3 className="text-lg font-semibold text-white mb-1">Monthly Cost Trends</h3>
      <p className="text-sm text-slate-400 mb-6">Cost breakdown by service over time</p>
      <ResponsiveContainer width="100%" height={350}>
        <AreaChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
          <defs>
            {Object.entries(COLORS).map(([key, color]) => (
              <linearGradient key={key} id={`grad-${key}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.3} />
                <stop offset="100%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" />
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#64748b', fontSize: 12 }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#64748b', fontSize: 12 }}
            tickFormatter={(v) => `$${v}`}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: 12, color: '#94a3b8' }}
          />
          {Object.entries(COLORS).map(([key, color]) => (
            <Area
              key={key}
              type="monotone"
              dataKey={key}
              stroke={color}
              fill={`url(#grad-${key})`}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 5, stroke: color, strokeWidth: 2, fill: '#0f172a' }}
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
