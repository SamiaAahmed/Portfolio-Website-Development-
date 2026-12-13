import { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';
import { coverColors } from './palette';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const JOINED = '*, category:categories(name), thumb:project_images!projects_thumbnail_fkey(url)';

const ordered = (query) =>
  query.order('hero_order', { ascending: true, nullsFirst: false }).order('created_at', { ascending: false });

async function findRow(key) {
  const attempt = async (column) => {
    let res = await supabase.from('projects').select(JOINED).eq(column, key).maybeSingle();
    if (res.error) res = await supabase.from('projects').select('*').eq(column, key).maybeSingle();
    return res;
  };
  const bySlug = await attempt('slug');
  if (bySlug.data || !UUID.test(key)) return bySlug;
  return attempt('id');
}

function toProject(row, index) {
  const [a, b] = coverColors(index);
  return {
    id: row.id,
    slug: row.slug ?? row.id,
    title: row.short_name || row.title,
    description: row.description ?? '',
    overview: row.overview ?? '',
    category: row.category?.name ?? '',
    type: row.type ?? '',
    role: row.role_contribution ?? '',
    deployment: row.deployment ?? '',
    videoUrl: row.video_url ?? '',
    objectives: row.objectives ?? '',
    audience: row.target_audience ?? '',
    research: row.process_research ?? '',
    design: row.process_design ?? '',
    outcome: row.outcome ?? '',
    image: row.thumb?.url ?? null,
    a,
    b,
  };
}

export default function useProject(slug) {
  const [state, setState] = useState({ status: 'loading', project: null, images: [], next: null });

  useEffect(() => {
    let cancelled = false;
    setState({ status: 'loading', project: null, images: [], next: null });

    async function load() {
      const [found, list] = await Promise.all([
        findRow(slug),
        ordered(supabase.from('projects').select('id, title, short_name, slug')),
      ]);
      if (cancelled) return;
      if (found.error) console.warn('Project error:', found.error.message);
      const row = found.data;
      if (!row) return setState({ status: 'missing', project: null, images: [], next: null });

      const rows = list.data ?? [];
      const position = Math.max(
        rows.findIndex((r) => r.id === row.id),
        0
      );
      const following = rows.length > 1 ? rows[(position + 1) % rows.length] : null;

      const gallery = await supabase
        .from('project_images')
        .select('*')
        .eq('project_id', row.id)
        .order('sort_order', { ascending: true, nullsFirst: false });
      if (cancelled) return;
      if (gallery.error) console.warn('Project images error:', gallery.error.message);

      setState({
        status: 'ready',
        project: toProject(row, position),
        images: (gallery.data ?? [])
          .filter((i) => i.url)
          .map((i) => ({ id: i.id, url: i.url, alt: i.alt ?? '', caption: i.caption ?? '' })),
        next: following && { slug: following.slug ?? following.id, title: following.short_name || following.title },
      });
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  return state;
}