import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { MessageCircle, Trash2, Save, RefreshCw } from 'lucide-react';
import { fetchLeads, updateLead, deleteLead } from '../../lib/dataService';
import { buildWhatsAppUrl } from '../../config/siteConfig';
import { useSiteData } from '../../context/SiteDataContext';

const STATUSES = ['ALL', 'NEW', 'CONTACTED', 'QUALIFIED', 'CLOSED'];

export function AdminLeadsPage() {
  const { settings } = useSiteData();
  const [leads, setLeads] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);
  const [notesDraft, setNotesDraft] = useState({});

  const load = async () => {
    setLoading(true);
    try {
      const data = await fetchLeads();
      setLeads(data);
      const map = {};
      data.forEach((l) => {
        map[l.id] = l.notes || '';
      });
      setNotesDraft(map);
    } catch (err) {
      toast.error(err.message || 'Could not load leads.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleStatusChange = async (leadId, status) => {
    try {
      await updateLead(leadId, { status });
      setLeads((prev) =>
        prev.map((l) => (l.id === leadId ? { ...l, status } : l))
      );
      toast.success(`Lead marked ${status}.`);
    } catch (err) {
      toast.error(err.message || 'Failed to update status.');
    }
  };

  const handleSaveNotes = async (leadId) => {
    try {
      const notes = notesDraft[leadId] ?? '';
      await updateLead(leadId, { notes });
      setLeads((prev) =>
        prev.map((l) => (l.id === leadId ? { ...l, notes } : l))
      );
      toast.success('Internal note saved.');
    } catch (err) {
      toast.error(err.message || 'Failed to save note.');
    }
  };

  const handleDelete = async (leadId) => {
    if (!window.confirm('Delete this lead permanently?')) return;
    try {
      await deleteLead(leadId);
      setLeads((prev) => prev.filter((l) => l.id !== leadId));
      toast.success('Lead deleted.');
    } catch (err) {
      toast.error(err.message || 'Failed to delete lead.');
    }
  };

  const filtered =
    filter === 'ALL' ? leads : leads.filter((l) => l.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E6E6E1] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F5A623]">
            CRM Pipeline
          </p>
          <h1 className="mt-1 font-heading font-semibold tracking-[-0.025em] text-4xl text-[#1A1A1A] md:text-5xl">
            Leads &amp; Inquiries
          </h1>
        </div>
        <button
          type="button"
          onClick={load}
          className="inline-flex cursor-pointer items-center gap-2 border border-[#E6E6E1] bg-[#FFFFFF] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#1A1A1A] hover:border-[#F5A623]"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Refresh
        </button>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap gap-2">
        {STATUSES.map((status) => {
          const count =
            status === 'ALL'
              ? leads.length
              : leads.filter((l) => l.status === status).length;
          const active = filter === status;
          return (
            <button
              key={status}
              type="button"
              onClick={() => setFilter(status)}
              className={`cursor-pointer border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                active
                  ? 'border-[#F5A623] bg-[#F5A623] text-[#1A1A1A] font-medium'
                  : 'border-[#E6E6E1] bg-[#FFFFFF] text-[#1A1A1A] hover:border-[#F5A623]'
              }`}
            >
              {status} ({count})
            </button>
          );
        })}
      </div>

      {/* Leads List */}
      <div className="space-y-4">
        {!loading && filtered.length === 0 && (
          <div className="border border-[#E6E6E1] bg-[#FFFFFF] p-12 text-center text-[14px] text-[#646863]">
            No leads match the selected status.
          </div>
        )}

        {filtered.map((lead) => {
          const waHref = buildWhatsAppUrl(
            lead.phone,
            `Hi ${lead.name}, thanks for reaching out to ${settings.agency_name} regarding ${
              lead.service_interest || 'your project'
            }! When is a good time for a quick 10-minute chat?`
          );

          return (
            <article
              key={lead.id}
              className="border border-[#E6E6E1] bg-[#FFFFFF] p-6"
            >
              <div className="flex flex-col justify-between gap-4 border-b border-[#E6E6E1] pb-4 md:flex-row md:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="font-heading font-semibold tracking-[-0.025em] text-3xl text-[#1A1A1A]">
                      {lead.name}
                    </h2>
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#646863]">
                      {lead.created_at
                        ? new Date(lead.created_at).toLocaleString('en-IN', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                          })
                        : ''}
                    </span>
                  </div>
                  <p className="mt-1 text-[14px] text-[#646863]">
                    {lead.email} · <span className="font-mono">{lead.phone}</span>
                    {lead.business_type ? ` · ${lead.business_type}` : ''}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {lead.service_interest && (
                      <span className="border border-[#E6E6E1] bg-[#F5F5F2] px-2.5 py-1 font-mono text-[11px] text-[#1A1A1A]">
                        {lead.service_interest}
                      </span>
                    )}
                    {lead.budget && (
                      <span className="border border-[#F5A623]/30 bg-[#F5A623]/15 px-2.5 py-1 font-mono text-[11px] text-[#F5A623]">
                        {lead.budget}
                      </span>
                    )}
                  </div>
                </div>

                {/* Controls */}
                <div className="flex flex-wrap items-center gap-2.5">
                  <select
                    value={lead.status}
                    onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                    aria-label={`Status for ${lead.name}`}
                    className="border border-[#E6E6E1] bg-[#F5F5F2] px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#1A1A1A] outline-none focus:border-[#F5A623]"
                  >
                    {['NEW', 'CONTACTED', 'QUALIFIED', 'CLOSED'].map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#F5A623] px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#1A1A1A] hover:bg-[#E59615]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    Message on WhatsApp
                  </a>

                  <button
                    type="button"
                    onClick={() => handleDelete(lead.id)}
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center border border-[#E6E6E1] text-[#646863] hover:border-[#F5A623] hover:text-[#F5A623]"
                    title="Delete lead"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <p className="mt-4 text-[15px] leading-relaxed text-[#1A1A1A]">
                {lead.message}
              </p>

              {/* Inline Notes */}
              <div className="mt-5 flex flex-col gap-2.5 border-t border-[#E6E6E1] pt-4 sm:flex-row sm:items-end">
                <div className="flex-1">
                  <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.14em] text-[#646863]">
                    Internal Notes
                  </label>
                  <input
                    type="text"
                    value={notesDraft[lead.id] ?? ''}
                    onChange={(e) =>
                      setNotesDraft((prev) => ({
                        ...prev,
                        [lead.id]: e.target.value,
                      }))
                    }
                    placeholder="Add follow-up note, proposal date, or call summary..."
                    className="editorial-input py-2 text-[13px]"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => handleSaveNotes(lead.id)}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 border border-[#E6E6E1] bg-[#F5F5F2] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#1A1A1A] hover:border-[#F5A623] hover:bg-[#F5A623] hover:text-[#1A1A1A]"
                >
                  <Save className="h-3.5 w-3.5" />
                  Save Note
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
