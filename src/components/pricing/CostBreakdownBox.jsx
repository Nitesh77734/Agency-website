import { Globe, Server, Wrench, Code2 } from 'lucide-react';

/**
 * Transparent itemized cost breakdown supporting 3 surfaces:
 * - 'light': crisp white/soft surface (Service cards)
 * - 'green': #2A4B33 / #1F3826 Deep Forest card (side Pricing tiers)
 * - 'amber': #F5A623 solid Amber Gold card (featured middle Pricing tier!)
 */
export function CostBreakdownBox({
  breakdown,
  tone = 'light', // 'light' | 'green' | 'amber'
  compact = false,
}) {
  const rows = [
    {
      icon: Code2,
      label: 'Development Charge',
      value: breakdown.developmentCharge,
      note: breakdown.developmentNote,
    },
    {
      icon: Globe,
      label: 'Domain Cost',
      value: breakdown.domainCost,
      note: breakdown.domainNote,
    },
    {
      icon: Server,
      label: 'Hosting & SSL',
      value: breakdown.hostingSsl,
      note: breakdown.hostingNote,
    },
    {
      icon: Wrench,
      label: 'Support / Maintenance',
      value: breakdown.maintenance,
      note: breakdown.maintenanceNote || 'Optional add-on',
    },
  ];

  const t = {
    light: {
      box: 'border-[#E6E6E1] bg-[#F5F5F2]',
      eyebrow: 'text-[#2A4B33]',
      divider: 'divide-[#E6E6E1]',
      icon: 'text-[#F5A623]',
      label: 'text-[#1A1A1A]',
      note: 'text-[#646863]',
      val: 'text-[#1A1A1A]',
      totalBorder: 'border-[#E6E6E1]',
      totalLabel: 'text-[#646863]',
      totalVal: 'text-[#2A4B33]',
    },
    green: {
      box: 'border-[#FFFFFF]/12 bg-[#16281B]',
      eyebrow: 'text-[#F5A623]',
      divider: 'divide-[#FFFFFF]/10',
      icon: 'text-[#F5A623]',
      label: 'text-[#FFFFFF]',
      note: 'text-[#C6D3C9]',
      val: 'text-[#FFFFFF]',
      totalBorder: 'border-[#F5A623]/35',
      totalLabel: 'text-[#C6D3C9]',
      totalVal: 'text-[#F5A623]',
    },
    amber: {
      box: 'border-[#1A1A1A]/15 bg-[#FFFFFF]/40',
      eyebrow: 'text-[#2A4B33]',
      divider: 'divide-[#1A1A1A]/12',
      icon: 'text-[#2A4B33]',
      label: 'text-[#1A1A1A]',
      note: 'text-[#1A1A1A]/75',
      val: 'text-[#1A1A1A]',
      totalBorder: 'border-[#1A1A1A]/20',
      totalLabel: 'text-[#1A1A1A]/75',
      totalVal: 'text-[#1A1A1A]',
    },
  }[tone] || {
    box: 'border-[#E6E6E1] bg-[#F5F5F2]',
    eyebrow: 'text-[#2A4B33]',
    divider: 'divide-[#E6E6E1]',
    icon: 'text-[#F5A623]',
    label: 'text-[#1A1A1A]',
    note: 'text-[#646863]',
    val: 'text-[#1A1A1A]',
    totalBorder: 'border-[#E6E6E1]',
    totalLabel: 'text-[#646863]',
    totalVal: 'text-[#2A4B33]',
  };

  return (
    <div className={`rounded-[16px] border ${t.box} ${compact ? 'p-4' : 'p-5'}`}>
      <p className={`mb-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] ${t.eyebrow}`}>
        Itemized Cost Breakdown
      </p>

      <div className={`divide-y ${t.divider}`}>
        {rows.map((row) => {
          const Icon = row.icon;
          return (
            <div
              key={row.label}
              className={`flex items-start justify-between gap-3 ${compact ? 'py-2' : 'py-2.5'}`}
            >
              <div className="flex items-start gap-2.5">
                <Icon className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${t.icon}`} />
                <div>
                  <p className={`text-[13px] font-semibold leading-tight ${t.label}`}>
                    {row.label}
                  </p>
                  {row.note && (
                    <p className={`mt-0.5 text-[11px] leading-snug ${t.note}`}>
                      {row.note}
                    </p>
                  )}
                </div>
              </div>
              <span className={`shrink-0 text-right font-mono text-[11px] font-medium tabular-nums ${t.val}`}>
                {row.value}
              </span>
            </div>
          );
        })}
      </div>

      <div className={`mt-2.5 flex flex-wrap items-baseline justify-between gap-2 border-t pt-3 ${t.totalBorder}`}>
        <span className={`font-mono text-[10px] font-medium uppercase tracking-[0.14em] ${t.totalLabel}`}>
          Total / Starting From
        </span>
        <span className={`font-mono text-[13px] font-semibold tabular-nums ${t.totalVal}`}>
          {breakdown.totalLabel}
        </span>
      </div>
    </div>
  );
}
