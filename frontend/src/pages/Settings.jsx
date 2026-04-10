import { useAuth } from '../context/AuthContext';
import { User, Mail, Shield, Calendar, Moon, Bell, Globe } from 'lucide-react';

export default function Settings() {
  const { user, isAdmin } = useAuth();

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Page Header */}
      <div className="animate-fade-in">
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-slate-400 mt-1">Manage your account and preferences</p>
      </div>

      {/* Profile Section */}
      <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: '100ms' }}>
        <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
          <User size={20} className="text-indigo-400" /> Profile Information
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm text-slate-400 mb-1">Full Name</label>
            <div className="input-field flex items-center gap-2" style={{ background: 'rgba(30, 41, 59, 0.5)' }}>
              <User size={16} className="text-slate-500" />
              <span>{user?.name || 'N/A'}</span>
            </div>
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1">Email</label>
            <div className="input-field flex items-center gap-2" style={{ background: 'rgba(30, 41, 59, 0.5)' }}>
              <Mail size={16} className="text-slate-500" />
              <span>{user?.email || 'N/A'}</span>
            </div>
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1">Role</label>
            <div className="input-field flex items-center gap-2" style={{ background: 'rgba(30, 41, 59, 0.5)' }}>
              <Shield size={16} className="text-slate-500" />
              <span className={`badge ${isAdmin ? 'badge-admin' : 'badge-user'}`}>{user?.role}</span>
            </div>
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-1">Member Since</label>
            <div className="input-field flex items-center gap-2" style={{ background: 'rgba(30, 41, 59, 0.5)' }}>
              <Calendar size={16} className="text-slate-500" />
              <span>2026</span>
            </div>
          </div>
        </div>
      </div>

      {/* Preferences */}
      <div className="glass-card p-6 animate-fade-in" style={{ animationDelay: '200ms' }}>
        <h2 className="text-lg font-semibold text-white mb-6">Preferences</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl" style={{ background: 'rgba(30, 41, 59, 0.3)' }}>
            <div className="flex items-center gap-3">
              <Moon size={20} className="text-indigo-400" />
              <div>
                <p className="text-sm font-medium text-slate-200">Dark Mode</p>
                <p className="text-xs text-slate-500">Use dark theme throughout the app</p>
              </div>
            </div>
            <div
              className="w-11 h-6 rounded-full relative cursor-pointer"
              style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)' }}
            >
              <div className="absolute right-0.5 top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform"></div>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 rounded-xl" style={{ background: 'rgba(30, 41, 59, 0.3)' }}>
            <div className="flex items-center gap-3">
              <Bell size={20} className="text-cyan-400" />
              <div>
                <p className="text-sm font-medium text-slate-200">Cost Alerts</p>
                <p className="text-xs text-slate-500">Receive alerts when costs exceed thresholds</p>
              </div>
            </div>
            <div
              className="w-11 h-6 rounded-full relative cursor-pointer"
              style={{ background: 'rgba(71, 85, 105, 0.5)' }}
            >
              <div className="absolute left-0.5 top-0.5 w-5 h-5 bg-slate-400 rounded-full shadow transition-transform"></div>
            </div>
          </div>

          <div className="flex items-center justify-between p-4 rounded-xl" style={{ background: 'rgba(30, 41, 59, 0.3)' }}>
            <div className="flex items-center gap-3">
              <Globe size={20} className="text-emerald-400" />
              <div>
                <p className="text-sm font-medium text-slate-200">Default Region</p>
                <p className="text-xs text-slate-500">Set your preferred AWS region</p>
              </div>
            </div>
            <select className="select-field w-40 py-1.5 text-sm">
              <option>us-east-1</option>
              <option>us-west-2</option>
              <option>eu-west-1</option>
              <option>ap-south-1</option>
            </select>
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div
        className="glass-card p-6 animate-fade-in"
        style={{
          animationDelay: '300ms',
          borderColor: 'rgba(239, 68, 68, 0.15)',
        }}
      >
        <h2 className="text-lg font-semibold text-red-400 mb-4">Danger Zone</h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-slate-200">Delete Account</p>
            <p className="text-xs text-slate-500">Permanently delete your account and all data</p>
          </div>
          <button className="btn-danger">Delete Account</button>
        </div>
      </div>
    </div>
  );
}
