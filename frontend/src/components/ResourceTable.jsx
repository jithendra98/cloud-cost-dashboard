import { Pencil, Trash2, ExternalLink } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const SERVICE_ICONS = {
  EC2: '🖥️',
  S3: '🪣',
  LAMBDA: '⚡',
  RDS: '🗄️',
  CLOUDFRONT: '🌐',
};

export default function ResourceTable({ resources, onEdit, onDelete, loading }) {
  const { isAdmin } = useAuth();

  if (loading) {
    return (
      <div className="glass-card p-12 flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!resources?.length) {
    return (
      <div className="glass-card p-12 text-center">
        <p className="text-slate-400 text-lg">No resources found</p>
        <p className="text-slate-500 text-sm mt-1">Try adjusting your filters or add a new resource</p>
      </div>
    );
  }

  return (
    <div className="glass-card overflow-hidden animate-fade-in" style={{ animationDelay: '200ms' }}>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr
              className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider"
              style={{ background: 'rgba(15, 23, 42, 0.5)' }}
            >
              <th className="px-6 py-4">Resource</th>
              <th className="px-6 py-4">Service</th>
              <th className="px-6 py-4">Region</th>
              <th className="px-6 py-4">Usage</th>
              <th className="px-6 py-4">Cost</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {resources.map((resource, idx) => (
              <tr
                key={resource.id}
                className="hover:bg-white/[0.02] transition-colors"
                style={{ animationDelay: `${idx * 50}ms` }}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{SERVICE_ICONS[resource.service] || '☁️'}</span>
                    <div>
                      <p className="text-sm font-medium text-slate-200">{resource.name}</p>
                      <p className="text-xs text-slate-500">ID: {resource.id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-medium text-slate-300">{resource.service}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-slate-400">{resource.region}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-slate-300">
                    {resource.usageHours > 0 && <p>{resource.usageHours}h</p>}
                    {resource.storageGB > 0 && <p>{resource.storageGB} GB</p>}
                    {resource.requests > 0 && (
                      <p>{(resource.requests / 1000000).toFixed(1)}M req</p>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-semibold text-white">
                    ${resource.totalCost?.toLocaleString()}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`badge ${
                      resource.status === 'ACTIVE'
                        ? 'badge-active'
                        : resource.status === 'STOPPED'
                        ? 'badge-stopped'
                        : 'badge-terminated'
                    }`}
                  >
                    {resource.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => onEdit(resource)}
                      className="p-2 rounded-lg hover:bg-indigo-500/10 text-slate-400 hover:text-indigo-400 transition-colors"
                      title="Edit resource"
                    >
                      <Pencil size={16} />
                    </button>
                    {isAdmin && (
                      <button
                        onClick={() => onDelete(resource.id)}
                        className="p-2 rounded-lg hover:bg-red-500/10 text-slate-400 hover:text-red-400 transition-colors"
                        title="Delete resource"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
