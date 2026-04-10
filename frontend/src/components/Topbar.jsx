import { useAuth } from '../context/AuthContext';
import { Bell, Search } from 'lucide-react';

export default function Topbar() {
  const { user } = useAuth();

  return (
    <header
      className="h-16 flex items-center justify-between px-6 border-b"
      style={{
        background: 'rgba(15, 23, 42, 0.6)',
        backdropFilter: 'blur(12px)',
        borderColor: 'rgba(148, 163, 184, 0.08)',
      }}
    >
      {/* Search */}
      <div className="relative max-w-md flex-1">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          type="text"
          placeholder="Search resources..."
          className="input-field pl-10 py-2 text-sm"
          style={{ background: 'rgba(30, 41, 59, 0.5)' }}
        />
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded-xl hover:bg-white/5 transition-colors">
          <Bell size={20} className="text-slate-400" />
          <span
            className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
            style={{ background: '#6366f1' }}
          ></span>
        </button>
        <div className="text-right hidden sm:block">
          <p className="text-sm font-medium text-slate-200">{user?.name}</p>
          <p className="text-xs text-slate-500">{user?.email}</p>
        </div>
      </div>
    </header>
  );
}
