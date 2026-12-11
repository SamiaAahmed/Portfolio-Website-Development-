import { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';

const FEATURED = 4; // how many projects the hero carousel shows
const BUCKET = ''; // only needed if project_images.url holds a file path (not a full https:// link): put the Storage bucket name here

// Cover colours used behind the thumbnail (cycled by position)
const PALETTE = [
  ['#0b1d3a', '#ff9a3c'],
  ['#14110c', '#d4a84b'],
  ['#0a5a8c', '#4cc3a6'],
  ['#1d1f2b', '#6a5cff'],
  ['#2c7a4b', '#f4e9c8'],
];

function imageUrl(url) {
  if (!url) return null;
  if (/^https?:\/\//.test(url) || !BUCKET) return url;
  return supabase.storage.from(BUCKET).getPublicUrl(url).data.publicUrl;
}

function toProject(row, i) {
  const [a, b] = PALETTE[i % PALETTE.length];
  return { id: row.id, title: row.short_name || row.title, image: imageUrl(row.thumb?.url), a, b };
}

// Shown on first paint, and kept if Supabase is empty or fails
const FALLBACK = ['NEBU', 'ITERU', 'Car OS', 'Kan Ya Makan'].map((title, i) =>
  toProject({ id: title.toLowerCase().replace(/\s/g, '-'), title }, i)
);

export default function useProjects() {
  const [state, setState] = useState({ projects: FALLBACK, total: 21 });

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const [featured, all] = await Promise.all([
        supabase
          .from('projects')
          // thumbnail is a uuid -> project_images.id, so we join it to get the image url
          .select('id, title, short_name, thumb:project_images!projects_thumbnail_fkey(url)')
          .eq('is_featured', true)
          .order('hero_order', { ascending: true, nullsFirst: false }) // 1, 2, 3, 4
          .limit(FEATURED),
        supabase.from('projects').select('id', { count: 'exact', head: true }),
      ]);

      if (cancelled) return;
      if (featured.error) return console.warn('Supabase projects error:', featured.error.message);
      if (!featured.data?.length) {
        // none featured yet, or blocked by RLS: keep the fallback
        return console.warn(
          'Supabase returned 0 featured projects. Check that at least one project has is_featured = true, and that "projects" has a read policy (RLS).'
        );
      }
      console.info('Hero thumbnails:', featured.data.map((r) => [r.title, r.thumb?.url ?? 'NO URL']));

      setState({
        projects: featured.data.map(toProject),
        total: all.count ?? featured.data.length,
      });
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}