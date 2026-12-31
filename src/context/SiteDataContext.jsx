import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  SITE_DEFAULTS,
  SEED_SERVICES,
  SEED_PROJECTS,
  SEED_PRICING_PLANS,
} from '../config/siteConfig';
import {
  fetchSiteSettings,
  fetchServices,
  fetchProjects,
  fetchPricingPlans,
} from '../lib/dataService';
import { isSupabaseConfigured } from '../lib/supabaseClient';

const SiteDataContext = createContext(null);

export function SiteDataProvider({ children }) {
  const [settings, setSettings] = useState(SITE_DEFAULTS);
  const [services, setServices] = useState(SEED_SERVICES);
  const [projects, setProjects] = useState(SEED_PROJECTS);
  const [pricingPlans, setPricingPlans] = useState(SEED_PRICING_PLANS);
  const [loading, setLoading] = useState(isSupabaseConfigured);

  const refreshSiteData = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }
    try {
      const [s, srv, proj, plans] = await Promise.all([
        fetchSiteSettings(),
        fetchServices({ includeInactive: false }),
        fetchProjects(),
        fetchPricingPlans({ includeInactive: false }),
      ]);
      setSettings(s);
      setServices(srv);
      setProjects(proj);
      setPricingPlans(plans);
    } catch (err) {
      console.warn('[NiteCraft] Failed to refresh data, keeping defaults:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSiteData();
  }, [refreshSiteData]);

  return (
    <SiteDataContext.Provider
      value={{
        settings,
        services,
        projects,
        pricingPlans,
        loading,
        isSupabaseConfigured,
        refreshSiteData,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) throw new Error('useSiteData must be used inside SiteDataProvider');
  return ctx;
}
