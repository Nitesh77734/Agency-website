import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, Star, X, Loader2 } from 'lucide-react';
import {
  fetchProjects,
  createProject,
  updateProject,
  deleteProject,
  slugify,
} from '../../lib/dataService';
import { MediaUploader } from '../../components/admin/MediaUploader';
import { useSiteData } from '../../context/SiteDataContext';

const CATEGORIES = ['Websites', 'E-Commerce', 'Apps', 'Automation'];

const EMPTY_PROJECT = {
  title: '',
  slug: '',
  category: 'Websites',
  client_name: '',
  year: String(new Date().getFullYear()),
  summary: '',
  problem: '',
  solution: '',
  outcome: '',
  tech_stack_text: '',
  cover_image: '',
  live_url: '',
  is_featured: false,
  sort_order: 1,
};

export function AdminProjectsPage() {
  const { refreshSiteData } = useSiteData();
  const [projects, setProjects] = useState([]);
  const [editing, setEditing] = useState(null); // null | 'new' | project.id
  const [form, setForm] = useState(EMPTY_PROJECT);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try {
      const data = await fetchProjects();
      setProjects(data);
    } catch (err) {
      toast.error(err.message || 'Could not load projects.');
    }
  };

  useEffect(() => {
    load();
  }, []);

  const openNew = () => {
    setForm({ ...EMPTY_PROJECT, sort_order: projects.length + 1 });
    setEditing('new');
  };

  const openEdit = (p) => {
    setForm({
      title: p.title || '',
      slug: p.slug || '',
      category: p.category || 'Websites',
      client_name: p.client_name || '',
      year: p.year || '2026',
      summary: p.summary || '',
      problem: p.problem || '',
      solution: p.solution || '',
      outcome: p.outcome || '',
      tech_stack_text: Array.isArray(p.tech_stack) ? p.tech_stack.join(', ') : '',
      cover_image: p.cover_image || '',
      live_url: p.live_url || '',
      is_featured: Boolean(p.is_featured),
      sort_order: Number(p.sort_order ?? 1),
    });
    setEditing(p.id);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      toast.error('Project title is required.');
      return;
    }

    const payload = {
      title: form.title.trim(),
      slug: form.slug.trim() || slugify(form.title),
      category: form.category,
      client_name: form.client_name.trim(),
      year: form.year.trim(),
      summary: form.summary.trim(),
      problem: form.problem.trim(),
      solution: form.solution.trim(),
      outcome: form.outcome.trim(),
      tech_stack: form.tech_stack_text
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      cover_image: form.cover_image.trim(),
      live_url: form.live_url.trim(),
      is_featured: Boolean(form.is_featured),
      sort_order: Number(form.sort_order || 0),
    };

    setSaving(true);
    try {
      if (editing === 'new') {
        await createProject(payload);
        toast.success('Project created.');
      } else {
        await updateProject(editing, payload);
        toast.success('Project updated.');
      }
      setEditing(null);
      await load();
      await refreshSiteData();
    } catch (err) {
      toast.error(err.message || 'Could not save project.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    try {
      await deleteProject(id);
      toast.success('Project deleted.');
      await load();
      await refreshSiteData();
    } catch (err) {
      toast.error(err.message || 'Failed to delete project.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E6E6E1] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F5A623]">
            Portfolio CMS
          </p>
          <h1 className="mt-1 font-heading font-semibold tracking-[-0.025em] text-4xl text-[#1A1A1A] md:text-5xl">
            Projects
          </h1>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex cursor-pointer items-center gap-2 bg-[#F5A623] px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#1A1A1A] hover:bg-[#E59615]"
        >
          <Plus className="h-4 w-4" />
          Add Project
        </button>
      </div>

      {/* Form Modal / Panel */}
      {editing !== null && (
        <form
          onSubmit={handleSave}
          className="space-y-5 border border-[#F5A623]/40 bg-[#FFFFFF] p-6 md:p-8"
        >
          <div className="flex items-center justify-between border-b border-[#E6E6E1] pb-4">
            <h2 className="font-heading font-semibold tracking-[-0.025em] text-3xl text-[#1A1A1A]">
              {editing === 'new' ? 'New Case Study' : 'Edit Case Study'}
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
            folder="projects"
            value={form.cover_image}
            onChange={(url) => setForm((f) => ({ ...f, cover_image: url }))}
            label="Cover Image (Upload or URL)"
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
                Title *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => {
                  const title = e.target.value;
                  setForm((f) => ({
                    ...f,
                    title,
                    slug: editing === 'new' ? slugify(title) : f.slug,
                  }));
                }}
                className="editorial-input"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
                URL Slug *
              </label>
              <input
                type="text"
                required
                value={form.slug}
                onChange={(e) =>
                  setForm((f) => ({ ...f, slug: slugify(e.target.value) }))
                }
                className="editorial-input font-mono text-[13px]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
                Category
              </label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm((f) => ({ ...f, category: e.target.value }))
                }
                className="editorial-input"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
                Client Name *
              </label>
              <input
                type="text"
                required
                value={form.client_name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, client_name: e.target.value }))
                }
                className="editorial-input"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
                Year
              </label>
              <input
                type="text"
                value={form.year}
                onChange={(e) => setForm((f) => ({ ...f, year: e.target.value }))}
                className="editorial-input font-mono"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
              Short Summary *
            </label>
            <input
              type="text"
              required
              value={form.summary}
              onChange={(e) => setForm((f) => ({ ...f, summary: e.target.value }))}
              className="editorial-input"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
                Problem
              </label>
              <textarea
                rows={4}
                value={form.problem}
                onChange={(e) =>
                  setForm((f) => ({ ...f, problem: e.target.value }))
                }
                className="editorial-input"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
                Solution
              </label>
              <textarea
                rows={4}
                value={form.solution}
                onChange={(e) =>
                  setForm((f) => ({ ...f, solution: e.target.value }))
                }
                className="editorial-input"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
                Outcome
              </label>
              <textarea
                rows={4}
                value={form.outcome}
                onChange={(e) =>
                  setForm((f) => ({ ...f, outcome: e.target.value }))
                }
                className="editorial-input"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
                Tech Stack (comma separated)
              </label>
              <input
                type="text"
                value={form.tech_stack_text}
                onChange={(e) =>
                  setForm((f) => ({ ...f, tech_stack_text: e.target.value }))
                }
                placeholder="React, Supabase, Tailwind CSS, GSAP"
                className="editorial-input font-mono text-[13px]"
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

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:items-center">
            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
                Live Project URL
              </label>
              <input
                type="url"
                value={form.live_url}
                onChange={(e) =>
                  setForm((f) => ({ ...f, live_url: e.target.value }))
                }
                placeholder="https://..."
                className="editorial-input"
              />
            </div>
            <label className="mt-4 flex cursor-pointer items-center gap-3 text-[14px] text-[#1A1A1A]">
              <input
                type="checkbox"
                checked={form.is_featured}
                onChange={(e) =>
                  setForm((f) => ({ ...f, is_featured: e.target.checked }))
                }
                className="h-4 w-4 accent-[#F5A623]"
              />
              <span>Feature on Home page (02 / Selected Work)</span>
            </label>
          </div>

          <div className="flex justify-end gap-3 border-t border-[#E6E6E1] pt-4">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="cursor-pointer border border-[#E6E6E1] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#1A1A1A]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex cursor-pointer items-center gap-2 bg-[#F5A623] px-6 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-[#1A1A1A] hover:bg-[#E59615] disabled:opacity-60"
            >
              {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {editing === 'new' ? 'Create Project' : 'Save Changes'}
            </button>
          </div>
        </form>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {projects.map((p) => (
          <div
            key={p.id}
            className="flex flex-col border border-[#E6E6E1] bg-[#FFFFFF] p-4"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#EAEAE4]">
              {p.cover_image && (
                <img
                  src={p.cover_image}
                  alt={p.title}
                  className="h-full w-full object-cover"
                />
              )}
            </div>
            <div className="mt-4 flex flex-1 flex-col justify-between">
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em]">
                  <span className="text-[#F5A623]">{p.category}</span>
                  <span className="inline-flex items-center gap-1.5 text-[#646863]">
                    {p.is_featured && (
                      <Star className="h-3.5 w-3.5 fill-[#F5A623] text-[#F5A623]" />
                    )}
                    #{p.sort_order} · {p.year}
                  </span>
                </div>
                <h3 className="mt-1.5 font-heading font-semibold tracking-[-0.025em] text-2xl text-[#1A1A1A]">
                  {p.title}
                </h3>
                <p className="mt-1 text-[13px] text-[#646863]">{p.summary}</p>
              </div>

              <div className="mt-5 flex items-center justify-end gap-2 border-t border-[#E6E6E1] pt-3">
                <button
                  type="button"
                  onClick={() => openEdit(p)}
                  className="inline-flex cursor-pointer items-center gap-1.5 border border-[#E6E6E1] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#1A1A1A] hover:border-[#F5A623]"
                >
                  <Pencil className="h-3 w-3" />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(p.id)}
                  className="inline-flex cursor-pointer items-center gap-1.5 border border-[#E6E6E1] px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-[#646863] hover:border-[#F5A623] hover:text-[#F5A623]"
                >
                  <Trash2 className="h-3 w-3" />
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
