import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, X, Loader2, Check } from 'lucide-react';
import {
  fetchPricingPlans,
  createPricingPlan,
  updatePricingPlan,
  deletePricingPlan,
} from '../../lib/dataService';
import { useSiteData } from '../../context/SiteDataContext';

const EMPTY_PLAN = {
  name: '',
  tagline: '',
  price_label: '₹45,000',
  billing_note: 'One-time project fee',
  features_text: '',
  is_popular: false,
  sort_order: 1,
  is_active: true,
};

export function AdminPricingPage() {
  const { refreshSiteData } = useSiteData();
  const [plans, setPlans] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_PLAN);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try {
      const data = await fetchPricingPlans({ includeInactive: true });
      setPlans(data);
    } catch (err) {
      toast.error(err.message || 'Could not load pricing plans.');
    }
  };

  useEffect(() => {
    load();
  }, []);

  const openNew = () => {
    setForm({ ...EMPTY_PLAN, sort_order: plans.length + 1 });
    setEditing('new');
  };

  const openEdit = (p) => {
    setForm({
      name: p.name || '',
      tagline: p.tagline || '',
      price_label: p.price_label || '',
      billing_note: p.billing_note || '',
      features_text: Array.isArray(p.features) ? p.features.join('\n') : '',
      is_popular: Boolean(p.is_popular),
      sort_order: Number(p.sort_order ?? 1),
      is_active: Boolean(p.is_active),
    });
    setEditing(p.id);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const payload = {
      name: form.name.trim(),
      tagline: form.tagline.trim(),
      price_label: form.price_label.trim(),
      billing_note: form.billing_note.trim(),
      features: form.features_text
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      is_popular: Boolean(form.is_popular),
      sort_order: Number(form.sort_order || 0),
      is_active: Boolean(form.is_active),
    };

    setSaving(true);
    try {
      if (editing === 'new') {
        await createPricingPlan(payload);
        toast.success('Pricing plan created.');
      } else {
        await updatePricingPlan(editing, payload);
        toast.success('Pricing plan updated.');
      }
      setEditing(null);
      await load();
      await refreshSiteData();
    } catch (err) {
      toast.error(err.message || 'Could not save pricing plan.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this pricing plan?')) return;
    try {
      await deletePricingPlan(id);
      toast.success('Pricing plan deleted.');
      await load();
      await refreshSiteData();
    } catch (err) {
      toast.error(err.message || 'Failed to delete plan.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E6E6E1] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F5A623]">
            Pricing CMS
          </p>
          <h1 className="mt-1 font-heading font-semibold tracking-[-0.025em] text-4xl text-[#1A1A1A] md:text-5xl">
            Pricing Plans
          </h1>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex cursor-pointer items-center gap-2 bg-[#F5A623] px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#1A1A1A] hover:bg-[#E59615]"
        >
          <Plus className="h-4 w-4" />
          Add Tier
        </button>
      </div>

      {editing !== null && (
        <form
          onSubmit={handleSave}
          className="space-y-5 border border-[#F5A623]/40 bg-[#FFFFFF] p-6 md:p-8"
        >
          <div className="flex items-center justify-between border-b border-[#E6E6E1] pb-4">
            <h2 className="font-heading font-semibold tracking-[-0.025em] text-3xl">
              {editing === 'new' ? 'New Pricing Tier' : 'Edit Pricing Tier'}
            </h2>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="cursor-pointer text-[#646863]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
                Plan Name *
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="editorial-input"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
                Price Label *
              </label>
              <input
                type="text"
                required
                value={form.price_label}
                onChange={(e) =>
                  setForm((f) => ({ ...f, price_label: e.target.value }))
                }
                className="editorial-input font-mono"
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

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
                Tagline *
              </label>
              <input
                type="text"
                required
                value={form.tagline}
                onChange={(e) =>
                  setForm((f) => ({ ...f, tagline: e.target.value }))
                }
                className="editorial-input"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
                Billing Note
              </label>
              <input
                type="text"
                value={form.billing_note}
                onChange={(e) =>
                  setForm((f) => ({ ...f, billing_note: e.target.value }))
                }
                className="editorial-input"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
              Features (one per line)
            </label>
            <textarea
              rows={6}
              value={form.features_text}
              onChange={(e) =>
                setForm((f) => ({ ...f, features_text: e.target.value }))
              }
              className="editorial-input text-[13px]"
            />
          </div>

          <div className="flex flex-wrap gap-6">
            <label className="flex cursor-pointer items-center gap-2.5 text-[14px]">
              <input
                type="checkbox"
                checked={form.is_popular}
                onChange={(e) =>
                  setForm((f) => ({ ...f, is_popular: e.target.checked }))
                }
                className="h-4 w-4 accent-[#F5A623]"
              />
              <span>Highlight as Most Chosen</span>
            </label>
            <label className="flex cursor-pointer items-center gap-2.5 text-[14px]">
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
          </div>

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
              Save Tier
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {plans.map((p) => (
          <div
            key={p.id}
            className={`flex flex-col justify-between border p-6 ${
              p.is_popular
                ? 'border-[#F5A623] bg-[#F5A623] text-[#1A1A1A]'
                : 'border-[#E6E6E1] bg-[#FFFFFF] text-[#1A1A1A]'
            }`}
          >
            <div>
              <div className="flex items-center justify-between">
                <h3 className="font-heading font-semibold tracking-[-0.025em] text-3xl">{p.name}</h3>
                {p.is_popular && (
                  <span className="bg-[#F5A623] px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-[#1A1A1A]">
                    Popular
                  </span>
                )}
              </div>
              <p className="mt-3 font-mono text-3xl tabular-nums">{p.price_label}</p>
              <p
                className={`mt-1 font-mono text-[11px] uppercase tracking-[0.12em] ${
                  p.is_popular ? 'text-[#646863]' : 'text-[#646863]'
                }`}
              >
                {p.billing_note}
              </p>
              <ul className="mt-5 space-y-2 text-[13px]">
                {(Array.isArray(p.features) ? p.features : []).map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F5A623]" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-center justify-end gap-2 border-t border-current/15 pt-4">
              <button
                type="button"
                onClick={() => openEdit(p)}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-current/25 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em]"
              >
                <Pencil className="h-3 w-3" />
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(p.id)}
                className="inline-flex cursor-pointer items-center gap-1.5 border border-current/25 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] hover:border-[#F5A623] hover:text-[#F5A623]"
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
