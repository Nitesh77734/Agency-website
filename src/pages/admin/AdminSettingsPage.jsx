import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Save, Loader2 } from 'lucide-react';
import { fetchSiteSettings, updateSiteSettings } from '../../lib/dataService';
import { useSiteData } from '../../context/SiteDataContext';

export function AdminSettingsPage() {
  const { refreshSiteData } = useSiteData();
  const [settingsId, setSettingsId] = useState(null);
  const [form, setForm] = useState({
    agency_name: '',
    location: '',
    email: '',
    phone: '',
    whatsapp_number: '',
    instagram_url: '',
    hero_eyebrow: '',
    hero_headline: '',
    hero_subheadline: '',
  });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchSiteSettings().then((data) => {
      setSettingsId(data.id);
      setForm({
        agency_name: data.agency_name || '',
        location: data.location || '',
        email: data.email || '',
        phone: data.phone || '',
        whatsapp_number: data.whatsapp_number || '',
        instagram_url: data.instagram_url || '',
        hero_eyebrow: data.hero_eyebrow || '',
        hero_headline: data.hero_headline || '',
        hero_subheadline: data.hero_subheadline || '',
      });
    });
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const updated = await updateSiteSettings(settingsId, form);
      setSettingsId(updated.id);
      await refreshSiteData();
      toast.success('Site settings updated! Changes are live.');
    } catch (err) {
      toast.error(err.message || 'Could not update settings.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-[#E6E6E1] pb-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#F5A623]">
          Global Branding
        </p>
        <h1 className="mt-1 font-heading font-semibold tracking-[-0.025em] text-4xl text-[#1A1A1A] md:text-5xl">
          Site Settings
        </h1>
        <p className="mt-2 text-[14px] text-[#646863]">
          Updates saved here immediately propagate to the Navbar, Hero, Contact
          page, Footer, and WhatsApp links.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="space-y-7 border border-[#E6E6E1] bg-[#FFFFFF] p-6 md:p-8"
      >
        <div>
          <h2 className="mb-4 font-heading font-semibold tracking-[-0.025em] text-2xl text-[#1A1A1A]">
            Identity &amp; Contact
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
                Agency Name
              </label>
              <input
                type="text"
                required
                value={form.agency_name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, agency_name: e.target.value }))
                }
                className="editorial-input"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
                Location
              </label>
              <input
                type="text"
                value={form.location}
                onChange={(e) =>
                  setForm((f) => ({ ...f, location: e.target.value }))
                }
                className="editorial-input"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
                Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm((f) => ({ ...f, email: e.target.value }))
                }
                className="editorial-input"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
                Display Phone
              </label>
              <input
                type="text"
                value={form.phone}
                onChange={(e) =>
                  setForm((f) => ({ ...f, phone: e.target.value }))
                }
                className="editorial-input font-mono"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
                WhatsApp Number (digits only, w/ country code)
              </label>
              <input
                type="text"
                value={form.whatsapp_number}
                onChange={(e) =>
                  setForm((f) => ({ ...f, whatsapp_number: e.target.value }))
                }
                placeholder="919829000000"
                className="editorial-input font-mono"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
                Instagram URL
              </label>
              <input
                type="url"
                value={form.instagram_url}
                onChange={(e) =>
                  setForm((f) => ({ ...f, instagram_url: e.target.value }))
                }
                className="editorial-input"
              />
            </div>
          </div>
        </div>

        <div className="border-t border-[#E6E6E1] pt-7">
          <h2 className="mb-4 font-heading font-semibold tracking-[-0.025em] text-2xl text-[#1A1A1A]">
            Homepage Hero Copy
          </h2>
          <div className="space-y-5">
            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
                Hero Eyebrow
              </label>
              <input
                type="text"
                value={form.hero_eyebrow}
                onChange={(e) =>
                  setForm((f) => ({ ...f, hero_eyebrow: e.target.value }))
                }
                className="editorial-input font-mono text-[13px]"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
                Hero Headline (include &ldquo;convert&rdquo; for Terracotta underline)
              </label>
              <input
                type="text"
                value={form.hero_headline}
                onChange={(e) =>
                  setForm((f) => ({ ...f, hero_headline: e.target.value }))
                }
                className="editorial-input font-heading font-semibold tracking-[-0.025em] text-2xl"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.14em] text-[#646863]">
                Hero Subheadline
              </label>
              <textarea
                rows={3}
                value={form.hero_subheadline}
                onChange={(e) =>
                  setForm((f) => ({ ...f, hero_subheadline: e.target.value }))
                }
                className="editorial-input"
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end border-t border-[#E6E6E1] pt-5">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex cursor-pointer items-center gap-2 bg-[#F5A623] px-7 py-3 font-mono text-[12px] font-medium uppercase tracking-[0.14em] text-[#1A1A1A] hover:bg-[#E59615] disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            Save Settings
          </button>
        </div>
      </form>
    </div>
  );
}
