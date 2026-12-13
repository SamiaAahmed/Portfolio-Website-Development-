import { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';

const EMPTY = { email: '', linkedin_url: '', behance_url: '', cv_url: '' };
let cached = null;

export default function useSiteSettings() {
  const [settings, setSettings] = useState(cached ?? EMPTY);

  useEffect(() => {
    if (cached) return;
    let cancelled = false;

    async function load() {
      const { data, error } = await supabase
        .from('site_settings')
        .select('email, linkedin_url, behance_url, cv_url')
        .limit(1)
        .maybeSingle();
      if (cancelled) return;
      if (error) return console.warn('Site settings error:', error.message);
      if (!data) return console.warn('Site settings: no row found in "site_settings".');
      cached = Object.fromEntries(Object.entries({ ...EMPTY, ...data }).map(([k, v]) => [k, v ?? '']));
      setSettings(cached);
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return settings;
}