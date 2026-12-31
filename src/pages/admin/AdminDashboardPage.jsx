import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Inbox, Sparkles, FolderKanban, Layers } from 'lucide-react';
import { fetchLeads, fetchProjects, fetchServices } from '../../lib/dataService';

const STATUS_BADGE = {
  NEW: 'bg-[#F5A623] text-[#1A1A1A] border-[#F5A623] font-semibold',
  CONTACTED: 'bg-[#F5F5F2] text-[#1A1A1A] border-[#E6E6E1]',
  QUALIFIED: 'bg-[#2A4B33] text-[#FFFFFF] border-[#2A4B33]',
  CLOSED: 'bg-[#FFFFFF] text-[#646863] border-[#E6E6E1]',
};

export function AdminDashboardPage() {
  const [leads, setLeads] = useState([]);
  const [projects, setProjects] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.all([
      fetchLeads().catch(() => []),
      fetchProjects().catch(() => []),
      fetchServices({ includeInactive: true }).catch(() => []),
    ]).then(([l, p, s]) => {
      if (!active) return;
      setLeads(l);
      setProjects(p);
      setServices(s);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const newLeadsCount = leads.filter((l) => l.status === 'NEW').length;
  const activeServicesCount = services.filter((s) => s.is_active).length;

  const kpis = [
    { label: 'Total Leads', value: leads.length, icon: Inbox, to: '/admin/leads' },
    { label: 'New Leads', value: newLeadsCount, icon: Sparkles, to: '/admin/leads', highlight: true },
    { label: 'Published Projects', value: projects.length, icon: FolderKanban, to: '/admin/projects' },
    { label: 'Active Services', value: activeServicesCount, icon: Layers, to: '/admin/services' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[#E6E6E1] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F5A623]">
            Overview
          </p>
          <h1 className="mt-1 font-heading font-semibold tracking-[-0.025em] text-4xl text-[#1A1A1A] md:text-5xl">
            Studio Dashboard
          </h1>
        </div>
        <Link
          to="/admin/leads"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#1A1A1A] hover:text-[#F5A623]"
        >
          Manage All Leads
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Link
              key={kpi.label}
              to={kpi.to}
              className="group border border-[#E6E6E1] bg-[#FFFFFF] p-6 transition-colors hover:border-[#F5A623]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
                  {kpi.label}
                </span>
                <Icon
                  className={`h-4 w-4 ${
                    kpi.highlight ? 'text-[#F5A623]' : 'text-[#646863]'
                  }`}
                />
              </div>
              <p className="mt-4 font-mono text-4xl font-medium tabular-nums text-[#1A1A1A]">
                {loading ? '—' : kpi.value}
              </p>
            </Link>
          );
        })}
      </div>

      {/* Recent Inquiries Table */}
      <div className="border border-[#E6E6E1] bg-[#FFFFFF]">
        <div className="flex items-center justify-between border-b border-[#E6E6E1] px-6 py-4">
          <h2 className="font-heading font-semibold tracking-[-0.025em] text-2xl text-[#1A1A1A]">Recent Inquiries</h2>
          <Link
            to="/admin/leads"
            className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5A623] hover:underline"
          >
            View All →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left">
            <thead>
              <tr className="border-b border-[#E6E6E1] bg-[#F5F5F2]/70">
                <th className="px-6 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#646863]">
                  Lead
                </th>
                <th className="px-6 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#646863]">
                  Service
                </th>
                <th className="px-6 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#646863]">
                  Budget
                </th>
                <th className="px-6 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#646863]">
                  Status
                </th>
                <th className="px-6 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#646863]">
                  Date
                </th>
              </tr>
            </thead>
            <tbody>
              {!loading && leads.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="px-6 py-10 text-center text-[14px] text-[#646863]"
                  >
                    No inquiries yet. Submissions from /contact appear here live.
                  </td>
                </tr>
              )}
              {leads.slice(0, 6).map((lead) => (
                <tr
                  key={lead.id}
                  className="border-b border-[#E6E6E1] last:border-b-0 hover:bg-[#F5F5F2]/50"
                >
                  <td className="px-6 py-4">
                    <p className="font-medium text-[#1A1A1A]">{lead.name}</p>
                    <p className="text-[12px] text-[#646863]">{lead.email}</p>
                  </td>
                  <td className="px-6 py-4 text-[14px] text-[#1A1A1A]">
                    {lead.service_interest || '—'}
                  </td>
                  <td className="px-6 py-4 font-mono text-[12px] text-[#646863]">
                    {lead.budget || '—'}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-block border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] ${
                        STATUS_BADGE[lead.status] || STATUS_BADGE.NEW
                      }`}
                    >
                      {lead.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-mono text-[12px] text-[#646863]">
                    {lead.created_at
                      ? new Date(lead.created_at).toLocaleDateString('en-IN', {
                          day: '2-digit',
                          month: 'short',
                        })
                      : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
