import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, X, Loader2 } from 'lucide-react';
import {
  fetchServices,
  createService,
  updateService,
  deleteService,
} from '../../lib/dataService';
import { MediaUploader } from '../../components/admin/MediaUploader';
import { useSiteData } from '../../context/SiteDataContext';

const EMPTY_SERVICE = {
  number_label: '01',
  title: '',
  short_description: '',
  full_description: '',
  image_url: '',
  deliverables_text: '',
  sort_order: 1,
  is_active: true,
};

export function AdminServicesPage() {
  const { refreshSiteData } = useSiteData();
  const [services, setServices] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_SERVICE);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try {
      const data = await fetchServices({ includeInactive: true });
      setServices(data);
    } catch (err) {
      toast.error(err.message || 'Could not load services.');
    }
  };

  useEffect(() => {
    load();
  }, []);

  const openNew = () => {
    const nextIdx = services.length + 1;
    setForm({
      ...EMPTY_SERVICE,
      number_label: String(nextIdx).padStart(2, '0'),
      sort_order: nextIdx,
    });
    setEditing('new');
  };

  const openEdit = (s) => {
    setForm({
      number_label: s.number_label || '01',
      title: s.title || '',
      short_description: s.short_description || '',
      full_description: s.full_description || '',
      image_url: s.image_url || '',
      deliverables_text: Array.isArray(s.deliverables)
        ? s.deliverables.join('\n')
        : '',
      sort_order: Number(s.sort_order ?? 0),
      is_active: Boolean(s.is_active),
    });
    setEditing(s.id);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const payload = {
      number_label: form.number_label.trim(),
      title: form.title.trim(),
      short_description: form.short_description.trim(),
      full_description: form.full_description.trim(),
      image_url: form.image_url.trim(),
      deliverables: form.deliverables_text
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      sort_order: Number(form.sort_order || 0),
      is_active: Boolean(form.is_active),
    };

    setSaving(true);
    try {
      if (editing === 'new') {
        await createService(payload);
        toast.success('Service created.');
      } else {
        await updateService(editing, payload);
        toast.success('Service updated.');
      }
      setEditing(null);
      await load();
      await refreshSiteData();
    } catch (err) {
      toast.error(err.message || 'Could not save service.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this service?')) return;
    try {
      await deleteService(id);
      toast.success('Service deleted.');
      await load();
      await refreshSiteData();
    } catch (err) {
      toast.error(err.message || 'Failed to delete service.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E6E6E1] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F5A623]">
            Capabilities CMS
          </p>
          <h1 className="mt-1 font-heading font-semibold tracking-[-0.025em] text-4xl text-[#1A1A1A] md:text-5xl">
            Services
          </h1>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex cursor-pointer items-center gap-2 bg-[#F5A623] px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#1A1A1A] hover:bg-[#E59615]"
        >
          <Plus className="h-4 w-4" />
          Add Service
        </button>
      </div>

      {editing !== null && (
        <form
          onSubmit={handleSave}
          className="space-y-5 border border-[#F5A623]/40 bg-[#FFFFFF] p-6 md:p-8"
        >
          <div className="flex items-center justify-between border-b border-[#E6E6E1] pb-4">
            <h2 className="font-heading font-semibold tracking-[-0.025em] text-3xl text-[#1A1A1A]">
              {editing === 'new' ? 'New Service' : 'Edit Service'}
            </h2>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="cursor-pointer text-[#646863] hover:text-[#1A1A1A]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <MediaUploader
            folder="services"
            value={form.image_url}
            onChange={(url) => setForm((f) => ({ ...f, image_url: url }))}
            label="Service Preview Image"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
                Number Label
              </label>
              <input
                type="text"
                value={form.number_label}
                onChange={(e) =>
                  setForm((f) => ({ ...f, number_label: e.target.value }))
                }
                className="editorial-input font-mono"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
                Title *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                className="editorial-input"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
                Sort Order
              </label>
              <input
                type="number"
                value={form.sort_order}
                onChange={(e) =>
                  setForm((f) => ({ ...f, sort_order: e.target.value }))
                }
                className="editorial-input font-mono"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
              Short Description *
            </label>
            <input
              type="text"
              required
              value={form.short_description}
              onChange={(e) =>
                setForm((f) => ({ ...f, short_description: e.target.value }))
              }
              className="editorial-input"
            />
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
              Full Description
            </label>
            <textarea
              rows={3}
              value={form.full_description}
              onChange={(e) =>
                setForm((f) => ({ ...f, full_description: e.target.value }))
              }
              className="editorial-input"
            />
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
              Deliverables (one per line)
            </label>
            <textarea
              rows={5}
              value={form.deliverables_text}
              onChange={(e) =>
                setForm((f) => ({ ...f, deliverables_text: e.target.value }))
              }
              className="editorial-input text-[13px]"
            />
          </div>

          <label className="flex cursor-pointer items-center gap-3 text-[14px]">
            <input
              type="checkbox"
              checked={form.is_active}
              onChange={(e) =>
                setForm((f) => ({ ...f, is_active: e.target.checked }))
              }
              className="h-4 w-4 accent-[#F5A623]"
            />
            <span>Active on public site</span>
          </label>

          <div className="flex justify-end gap-3 border-t border-[#E6E6E1] pt-4">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="cursor-pointer border border-[#E6E6E1] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex cursor-pointer items-center gap-2 bg-[#F5A623] px-6 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#1A1A1A] hover:bg-[#E59615] disabled:opacity-60"
            >
              {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              Save Service
            </button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {services.map((s) => (
          <div
            key={s.id}
            className="flex flex-col gap-5 border border-[#E6E6E1] bg-[#FFFFFF] p-5 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-5">
              <div className="hidden h-20 w-28 shrink-0 overflow-hidden border border-[#E6E6E1] bg-[#EAEAE4] sm:block">
                {s.image_url && (
                  <img
                    src={s.image_url}
                    alt={s.title}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
              <div>
                <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
                  <span className="text-[#F5A623]">{s.number_label}</span>
                  <span className="text-[#646863]">Order #{s.sort_order}</span>
                  <span
                    className={`border px-2 py-0.5 text-[10px] ${
                      s.is_active
                        ? 'border-[#F5A623]/40 text-[#F5A623]'
                        : 'border-[#E6E6E1] text-[#8B9089]'
                    }`}
                  >
                    {s.is_active ? 'Active' : 'Hidden'}
                  </span>
                </div>
                <h3 className="mt-1 font-heading font-semibold tracking-[-0.025em] text-3xl text-[#1A1A1A]">
                  {s.title}
                </h3>
                <p className="mt-1 max-w-xl text-[13px] text-[#646863]">
                  {s.short_description}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => openEdit(s)}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-[#E6E6E1] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] hover:border-[#F5A623]"
              >
                <Pencil className="h-3 w-3" />
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(s.id)}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-[#E6E6E1] px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#646863] hover:border-[#F5A623] hover:text-[#F5A623]"
              >
                <Trash2 className="h-3 w-3" />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
