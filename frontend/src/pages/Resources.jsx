import { useState, useEffect } from 'react';
import api from '../api/axios';
import ResourceTable from '../components/ResourceTable';
import ResourceModal from '../components/ResourceModal';
import { Plus, Filter, Search, RefreshCcw } from 'lucide-react';

const SERVICES = ['All', 'EC2', 'S3', 'LAMBDA', 'RDS', 'CLOUDFRONT'];
const STATUSES = ['All', 'ACTIVE', 'STOPPED', 'TERMINATED'];

export default function Resources() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingResource, setEditingResource] = useState(null);
  const [filters, setFilters] = useState({ service: 'All', status: 'All', search: '' });
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => {
    fetchResources();
  }, [filters.service, filters.status]);

  const fetchResources = async () => {
    try {
      setLoading(true);
      const params = {};
      if (filters.service !== 'All') params.service = filters.service;
      if (filters.status !== 'All') params.status = filters.status;
      if (filters.search) params.search = filters.search;

      const res = await api.get('/resources', { params });
      setResources(res.data.data);
    } catch (err) {
      console.error('Failed to fetch resources:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchResources();
  };

  const handleCreate = async (data) => {
    await api.post('/resources', data);
    fetchResources();
  };

  const handleUpdate = async (data) => {
    await api.put(`/resources/${editingResource.id}`, data);
    fetchResources();
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/resources/${id}`);
      setDeleteConfirm(null);
      fetchResources();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete resource');
    }
  };

  const openCreate = () => {
    setEditingResource(null);
    setModalOpen(true);
  };

  const openEdit = (resource) => {
    setEditingResource(resource);
    setModalOpen(true);
  };

  const totalCost = resources.reduce((sum, r) => sum + (r.totalCost || 0), 0);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold text-white">Cloud Resources</h1>
          <p className="text-slate-400 mt-1">
            Manage your cloud infrastructure — {resources.length} resources totaling{' '}
            <span className="text-indigo-400 font-semibold">${totalCost.toLocaleString()}</span>
          </p>
        </div>
        <button onClick={openCreate} className="btn-primary" id="add-resource-btn">
          <Plus size={18} /> Add Resource
        </button>
      </div>

      {/* Filters */}
      <div className="glass-card p-4 animate-fade-in" style={{ animationDelay: '100ms' }}>
        <div className="flex flex-col sm:flex-row gap-3">
          <form onSubmit={handleSearch} className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search by resource name..."
              value={filters.search}
              onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
              className="input-field pl-10 py-2.5"
              id="resource-search"
            />
          </form>
          <div className="flex gap-3">
            <select
              value={filters.service}
              onChange={(e) => setFilters((f) => ({ ...f, service: e.target.value }))}
              className="select-field py-2.5 w-36"
              id="filter-service"
            >
              {SERVICES.map((s) => (
                <option key={s} value={s}>
                  {s === 'All' ? 'All Services' : s}
                </option>
              ))}
            </select>
            <select
              value={filters.status}
              onChange={(e) => setFilters((f) => ({ ...f, status: e.target.value }))}
              className="select-field py-2.5 w-36"
              id="filter-status"
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s === 'All' ? 'All Status' : s}
                </option>
              ))}
            </select>
            <button
              onClick={fetchResources}
              className="btn-secondary p-2.5"
              title="Refresh"
            >
              <RefreshCcw size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Resource Table */}
      <ResourceTable
        resources={resources}
        onEdit={openEdit}
        onDelete={(id) => setDeleteConfirm(id)}
        loading={loading}
      />

      {/* Create/Edit Modal */}
      <ResourceModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingResource(null);
        }}
        onSave={editingResource ? handleUpdate : handleCreate}
        resource={editingResource}
      />

      {/* Delete Confirmation */}
      {deleteConfirm && (
        <div className="modal-overlay" onClick={() => setDeleteConfirm(null)}>
          <div
            className="glass-card p-6 max-w-sm animate-fade-in"
            style={{
              background: 'rgba(15, 23, 42, 0.95)',
              border: '1px solid rgba(239, 68, 68, 0.2)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold text-white mb-2">Delete Resource</h3>
            <p className="text-sm text-slate-400 mb-6">
              Are you sure you want to delete this resource? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button onClick={() => handleDelete(deleteConfirm)} className="btn-danger flex-1 justify-center">
                Delete
              </button>
              <button onClick={() => setDeleteConfirm(null)} className="btn-secondary flex-1 justify-center">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
