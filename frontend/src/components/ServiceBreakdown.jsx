import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';

const COLORS = ['#6366f1', '#06b6d4', '#8b5cf6', '#f59e0b', '#10b981'];

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div
      className="glass-card p-3"
      style={{
        background: 'rgba(15, 23, 42, 0.95)',
        border: '1px solid rgba(99, 102, 241, 0.2)',
      }}
    >
      <p className="text-sm font-semibold text-white">{d.service}</p>
      <p className="text-xs text-slate-400 mt-1">
        Cost: <span className="text-white font-medium">${d.cost?.toLocaleString()}</span>
      </p>
      <p className="text-xs text-slate-400">
        Share: <span className="text-cyan-400 font-medium">{d.percentage}%</span>
      </p>
    </div>
  );
};

const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percentage }) => {
  if (percentage < 5) return null;
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={600}>
      {percentage}%
    </text>
  );
};

export default function ServiceBreakdown({ data }) {
  if (!data?.length) {
    return (
      <div className="glass-card p-6 flex items-center justify-center h-[350px]">
        <p className="text-slate-500">No service data available</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Bar Chart */}
      <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: '400ms' }}>
        <h3 className="text-lg font-semibold text-white mb-1">Cost by Service</h3>
        <p className="text-sm text-slate-400 mb-6">Monthly cost breakdown</p>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={data} margin={{ top: 5, right: 10, left: 10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.08)" />
            <XAxis
              dataKey="service"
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
            <Bar dataKey="cost" radius={[8, 8, 0, 0]} maxBarSize={50}>
              {data.map((_, idx) => (
                <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Chart */}
      <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: '500ms' }}>
        <h3 className="text-lg font-semibold text-white mb-1">Cost Distribution</h3>
        <p className="text-sm text-slate-400 mb-6">Percentage by service</p>
        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              dataKey="cost"
              nameKey="service"
              label={renderCustomLabel}
              labelLine={false}
              stroke="rgba(15,23,42,0.8)"
              strokeWidth={3}
            >
              {data.map((_, idx) => (
                <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
              ))}
            </Pie>
            <Legend
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: 12, color: '#94a3b8' }}
            />
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
