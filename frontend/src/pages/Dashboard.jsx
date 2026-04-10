import { useState, useEffect } from 'react';
import api from '../api/axios';
import StatCard from '../components/StatCard';
import CostChart from '../components/CostChart';
import ServiceBreakdown from '../components/ServiceBreakdown';
import {
  DollarSign,
  Server,
  Layers,
  TrendingUp,
  Activity,
} from 'lucide-react';

export default function Dashboard() {
  const [summary, setSummary] = useState(null);
  const [trends, setTrends] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [summaryRes, trendsRes] = await Promise.all([
        api.get('/dashboard/summary'),
        api.get('/dashboard/trends'),
      ]);
      setSummary(summaryRes.data.data);
      setTrends(trendsRes.data.data);
    } catch (err) {
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="spinner mx-auto mb-4"></div>
          <p className="text-slate-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <p className="text-red-400 text-lg mb-2">{error}</p>
          <button onClick={fetchDashboardData} className="btn-primary">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="animate-fade-in">
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-slate-400 mt-1">Monitor your cloud infrastructure costs</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 stagger-children">
        <StatCard
          title="Total Monthly Cost"
          value={`$${summary?.totalCost?.toLocaleString() || 0}`}
          icon={DollarSign}
          trend={summary?.monthlyChange >= 0 ? 'up' : 'down'}
          trendValue={summary?.monthlyChange}
          color="indigo"
          delay={0}
        />
        <StatCard
          title="Active Resources"
          value={summary?.activeResources || 0}
          icon={Server}
          trend="up"
          trendValue={12}
          color="cyan"
          delay={80}
        />
        <StatCard
          title="Cloud Services"
          value={summary?.uniqueServices || 0}
          icon={Layers}
          color="purple"
          delay={160}
        />
        <StatCard
          title="Total Resources"
          value={summary?.totalResources || 0}
          icon={Activity}
          trend="up"
          trendValue={8}
          color="emerald"
          delay={240}
        />
      </div>

      {/* Monthly Trends Chart */}
      <CostChart data={trends} />

      {/* Service Breakdown */}
      <ServiceBreakdown data={summary?.serviceCosts || []} />

      {/* Resource Status Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in" style={{ animationDelay: '600ms' }}>
        {/* Active */}
        <div className="glass-card glass-card-hover p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></div>
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wide">Active</h3>
          </div>
          <p className="text-4xl font-bold text-white">{summary?.statusCounts?.active || 0}</p>
          <p className="text-sm text-slate-500 mt-1">Running resources</p>
        </div>

        {/* Stopped */}
        <div className="glass-card glass-card-hover p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-3 h-3 rounded-full bg-amber-400"></div>
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wide">Stopped</h3>
          </div>
          <p className="text-4xl font-bold text-white">{summary?.statusCounts?.stopped || 0}</p>
          <p className="text-sm text-slate-500 mt-1">Paused resources</p>
        </div>

        {/* Terminated */}
        <div className="glass-card glass-card-hover p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-3 h-3 rounded-full bg-red-400"></div>
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wide">Terminated</h3>
          </div>
          <p className="text-4xl font-bold text-white">{summary?.statusCounts?.terminated || 0}</p>
          <p className="text-sm text-slate-500 mt-1">Decommissioned</p>
        </div>
      </div>
    </div>
  );
}
