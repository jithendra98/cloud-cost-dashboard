import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const SERVICES = ['EC2', 'S3', 'LAMBDA', 'RDS', 'CLOUDFRONT'];
const STATUSES = ['ACTIVE', 'STOPPED', 'TERMINATED'];
const REGIONS = [
  'us-east-1', 'us-east-2', 'us-west-1', 'us-west-2',
  'eu-west-1', 'eu-central-1', 'ap-south-1', 'ap-southeast-1',
];

const initialForm = {
  service: 'EC2',
  name: '',
  region: 'us-east-1',
  usageHours: 0,
  storageGB: 0,
  requests: 0,
  costPerUnit: 0,
  status: 'ACTIVE',
};

export default function ResourceModal({ isOpen, onClose, onSave, resource }) {
  const [form, setForm] = useState(initialForm);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const isEditing = !!resource;

  useEffect(() => {
    if (resource) {
      setForm({
        service: resource.service,
        name: resource.name,
        region: resource.region,
        usageHours: resource.usageHours || 0,
        storageGB: resource.storageGB || 0,
        requests: resource.requests || 0,
        costPerUnit: resource.costPerUnit || 0,
        status: resource.status,
      });
    } else {
      setForm(initialForm);
    }
    setError('');
  }, [resource, isOpen]);

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.name.trim()) {
      setError('Resource name is required');
      return;
    }
    if (form.costPerUnit <= 0) {
      setError('Cost per unit must be greater than 0');
      return;
    }

    setSaving(true);
    try {
      await onSave(form);
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save resource');
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="glass-card w-full max-w-lg max-h-[90vh] overflow-y-auto animate-fade-in"
        style={{
          background: 'rgba(15, 23, 42, 0.95)',
          border: '1px solid rgba(99, 102, 241, 0.15)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/5">
          <h2 className="text-lg font-semibold text-white">
            {isEditing ? 'Edit Resource' : 'Add New Resource'}
          </h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/5 text-slate-400 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
              {error}
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Service</label>
              <select name="service" value={form.service} onChange={handleChange} className="select-field">
                {SERVICES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Status</label>
              <select name="status" value={form.status} onChange={handleChange} className="select-field">
                {STATUSES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Resource Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g., web-server-prod-01"
              className="input-field"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1.5">Region</label>
            <select name="region" value={form.region} onChange={handleChange} className="select-field">
              {REGIONS.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Usage Hours</label>
              <input
                type="number"
                name="usageHours"
                value={form.usageHours}
                onChange={handleChange}
                min="0"
                step="0.1"
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Storage (GB)</label>
              <input
                type="number"
                name="storageGB"
                value={form.storageGB}
                onChange={handleChange}
                min="0"
                step="0.1"
                className="input-field"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Requests</label>
              <input
                type="number"
                name="requests"
                value={form.requests}
                onChange={handleChange}
                min="0"
                className="input-field"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">Cost Per Unit ($)</label>
              <input
                type="number"
                name="costPerUnit"
                value={form.costPerUnit}
                onChange={handleChange}
                min="0"
                step="0.0001"
                className="input-field"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-4 border-t border-white/5">
            <button type="submit" disabled={saving} className="btn-primary flex-1 justify-center">
              {saving ? 'Saving...' : isEditing ? 'Update Resource' : 'Create Resource'}
            </button>
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
