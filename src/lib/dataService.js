import { supabase, isSupabaseConfigured, STORAGE_BUCKET } from './supabaseClient';
import {
  SITE_DEFAULTS,
  SEED_SERVICES,
  SEED_PROJECTS,
  SEED_PRICING_PLANS,
  SEED_LEADS,
} from '../config/siteConfig';

function ensureClient() {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error(
      'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file.'
    );
  }
  return supabase;
}

/* -------------------------------------------------------------------------- */
/* PUBLIC READS (Gracefully fall back to local seed data when unconfigured)   */
/* -------------------------------------------------------------------------- */

export async function fetchSiteSettings() {
  if (!isSupabaseConfigured || !supabase) return SITE_DEFAULTS;
  const { data, error } = await supabase
    .from('site_settings')
    .select('*')
    .limit(1)
    .maybeSingle();
  if (error) {
    console.warn('[NiteCraft] site_settings fetch warning:', error.message);
    return SITE_DEFAULTS;
  }
  return data ? { ...SITE_DEFAULTS, ...data } : SITE_DEFAULTS;
}

export async function fetchServices({ includeInactive = false } = {}) {
  if (!isSupabaseConfigured || !supabase) return SEED_SERVICES;
  let query = supabase
    .from('services')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });
  if (!includeInactive) {
    query = query.eq('is_active', true);
  }
  const { data, error } = await query;
  if (error) {
    console.warn('[NiteCraft] services fetch warning:', error.message);
    return SEED_SERVICES;
  }
  return data && data.length > 0 ? data : includeInactive ? [] : SEED_SERVICES;
}

export async function fetchProjects() {
  if (!isSupabaseConfigured || !supabase) return SEED_PROJECTS;
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });
  if (error) {
    console.warn('[NiteCraft] projects fetch warning:', error.message);
    return SEED_PROJECTS;
  }
  return data && data.length > 0 ? data : SEED_PROJECTS;
}

export async function fetchPricingPlans({ includeInactive = false } = {}) {
  if (!isSupabaseConfigured || !supabase) return SEED_PRICING_PLANS;
  let query = supabase
    .from('pricing_plans')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });
  if (!includeInactive) {
    query = query.eq('is_active', true);
  }
  const { data, error } = await query;
  if (error) {
    console.warn('[NiteCraft] pricing_plans fetch warning:', error.message);
    return SEED_PRICING_PLANS;
  }
  return data && data.length > 0 ? data : includeInactive ? [] : SEED_PRICING_PLANS;
}

/* -------------------------------------------------------------------------- */
/* PUBLIC LEAD SUBMISSION                                                     */
/* -------------------------------------------------------------------------- */

export async function submitLead(payload) {
  if (!isSupabaseConfigured || !supabase) {
    // Graceful local preview mode so the user can test the form before connecting Supabase
    return {
      savedToDatabase: false,
      lead: {
        id: `local-${Date.now()}`,
        ...payload,
        status: 'NEW',
        created_at: new Date().toISOString(),
      },
    };
  }
  const { data, error } = await supabase
    .from('leads')
    .insert([
      {
        name: payload.name.trim(),
        email: payload.email.trim(),
        phone: payload.phone.trim(),
        business_type: payload.business_type?.trim() || '',
        service_interest: payload.service_interest || '',
        budget: payload.budget || '',
        message: payload.message.trim(),
        status: 'NEW',
      },
    ])
    .select()
    .single();
  if (error) throw error;
  return { savedToDatabase: true, lead: data };
}

/* -------------------------------------------------------------------------- */
/* ADMIN CRUD OPERATIONS                                                      */
/* -------------------------------------------------------------------------- */

export async function updateSiteSettings(id, values) {
  const client = ensureClient();
  const payload = {
    agency_name: values.agency_name,
    location: values.location,
    email: values.email,
    phone: values.phone,
    whatsapp_number: String(values.whatsapp_number || '').replace(/[^\d]/g, ''),
    instagram_url: values.instagram_url,
    hero_eyebrow: values.hero_eyebrow,
    hero_headline: values.hero_headline,
    hero_subheadline: values.hero_subheadline,
  };

  if (id) {
    const { data, error } = await client
      .from('site_settings')
      .update(payload)
      .eq('id', id)
      .select()
      .single();
    if (!error) return data;
  }

  const { data, error } = await client
    .from('site_settings')
    .upsert([{ id: SITE_DEFAULTS.id, ...payload }])
    .select()
    .single();
  if (error) throw error;
  return data;
}

// Leads
export async function fetchLeads() {
  if (!isSupabaseConfigured || !supabase) return SEED_LEADS;
  const { data, error } = await supabase
    .from('leads')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function updateLead(id, updates) {
  const client = ensureClient();
  const { data, error } = await client
    .from('leads')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteLead(id) {
  const client = ensureClient();
  const { error } = await client.from('leads').delete().eq('id', id);
  if (error) throw error;
}

// Projects
export async function createProject(payload) {
  const client = ensureClient();
  const { data, error } = await client.from('projects').insert([payload]).select().single();
  if (error) throw error;
  return data;
}

export async function updateProject(id, payload) {
  const client = ensureClient();
  const { data, error } = await client
    .from('projects')
    .update(payload)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteProject(id) {
  const client = ensureClient();
  const { error } = await client.from('projects').delete().eq('id', id);
  if (error) throw error;
}

// Services
export async function createService(payload) {
  const client = ensureClient();
  const { data, error } = await client.from('services').insert([payload]).select().single();
  if (error) throw error;
  return data;
}

export async function updateService(id, payload) {
  const client = ensureClient();
  const { data, error } = await client
    .from('services')
    .update(payload)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deleteService(id) {
  const client = ensureClient();
  const { error } = await client.from('services').delete().eq('id', id);
  if (error) throw error;
}

// Pricing Plans
export async function createPricingPlan(payload) {
  const client = ensureClient();
  const { data, error } = await client
    .from('pricing_plans')
    .insert([payload])
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function updatePricingPlan(id, payload) {
  const client = ensureClient();
  const { data, error } = await client
    .from('pricing_plans')
    .update(payload)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function deletePricingPlan(id) {
  const client = ensureClient();
  const { error } = await client.from('pricing_plans').delete().eq('id', id);
  if (error) throw error;
}

/* -------------------------------------------------------------------------- */
/* STORAGE UPLOAD (`project-media` bucket)                                    */
/* -------------------------------------------------------------------------- */

export async function uploadMediaFile(file, folder = 'uploads') {
  const client = ensureClient();
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-').toLowerCase();
  const filePath = `${folder}/${Date.now()}-${safeName}`;

  const { error: uploadError } = await client.storage
    .from(STORAGE_BUCKET)
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (uploadError) throw uploadError;

  const { data } = client.storage.from(STORAGE_BUCKET).getPublicUrl(filePath);
  return data.publicUrl;
}

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}
