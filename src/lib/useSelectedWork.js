import { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';

// Cover colours used behind a thumbnail (or instead of it, until the image loads)
const PALETTE = [
  ['#0b1d3a', '#ff9a3c'],
  ['#14110c', '#d4a84b'],
  ['#0a5a8c', '#4cc3a6'],
  ['#1d1f2b', '#6a5cff'],
  ['#2c7a4b', '#f4e9c8'],
];

const COLUMNS = 'id, title, short_name, slug, description, type, thumb:project_images!projects_thumbnail_fkey(url)';

function toProject(row, i) {
  const [a, b] = PALETTE[i % PALETTE.length];
  return {
    id: row.id,
    slug: row.slug ?? row.id,
    title: row.short_name || row.title,
    description: row.description ?? '',
    category: row.category?.name ?? row.type ?? '', // falls back to "type" if the categories join is not available
    type: row.type ?? '',
    image: row.thumb?.url ?? null,
    a,
    b,
  };
}

// Shown on first paint, and kept if Supabase fails
const FALLBACK = ['NEBU', 'ITERU', 'Car OS', 'Kan Ya Makan'].map((title, i) =>
  toProject({ id: title.toLowerCase().replace(/\s/g, '-'), title }, i)
);

const ordered = (query) =>
  query.order('hero_order', { ascending: true, nullsFirst: false }).order('created_at', { ascending: false });

export default function useSelectedWork() {
  const [projects, setProjects] = useState(FALLBACK);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      // category name comes from the "categories" table (projects.category_id)
      let res = await ordered(supabase.from('projects').select(`${COLUMNS}, category:categories(name)`));
      if (res.error) {
        console.warn(`Selected work: could not join categories (${res.error.message}). Loading without category names.`);
        res = await ordered(supabase.from('projects').select(COLUMNS));
      }
      if (cancelled) return;
      if (res.error) return console.warn('Selected work error:', res.error.message);
      if (!res.data?.length) return console.warn('Selected work: no projects returned (check the read policy on "projects").');
      setProjects(res.data.map(toProject));
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  return projects;
}