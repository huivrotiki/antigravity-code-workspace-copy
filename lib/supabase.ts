import { createBrowserClient, createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';
import type { Work, Settings, DbWork, DbSettings } from './types';
import { DEFAULT_COLORS, DEFAULT_NOISE } from './constants';

// ── Browser client (for client components) ──
export const createClient = () =>
  createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );

// ── Server client (for server components / page.tsx) ──
// In Next.js 15, cookies() returns a Promise
export const createServer = async () => {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
      },
    },
  );
};

// ── Mappers: snake_case DB ↔ camelCase JS ──

export function dbWorkToJs(r: DbWork): Work {
  const src = r.image_preview || r.image || '';
  return {
    id: r.id,
    src,
    srcHires: r.image_hires || r.image || src,
    title: r.title || 'Untitled',
    idx: String(r.sort_order ?? 0).padStart(3, '0'),
    series: r.series || '',
    visible: r.visible ?? true,
    year: r.year || '',
    medium: r.medium || '',
    dimensions: r.dimensions || '',
    bentoClass: r.bento_modifier || 'bento-standard',
    sortOrder: r.sort_order || 0,
  };
}

export function jsWorkToDb(w: Partial<Work>): Record<string, unknown> {
  const row: Record<string, unknown> = {};
  if (w.id !== undefined) row.id = w.id;
  if (w.src !== undefined) row.image = w.src;
  if (w.srcHires !== undefined) row.image_hires = w.srcHires;
  if (w.title !== undefined) row.title = w.title;
  if (w.idx !== undefined) row.sort_order = parseInt(w.idx, 10) || 0;
  if (w.series !== undefined) row.series = w.series;
  if (w.visible !== undefined) row.visible = w.visible;
  if (w.year !== undefined) row.year = w.year;
  if (w.medium !== undefined) row.medium = w.medium;
  if (w.dimensions !== undefined) row.dimensions = w.dimensions;
  if (w.bentoClass !== undefined) row.bento_modifier = w.bentoClass;
  row.updated_at = new Date().toISOString();
  return row;
}

export function dbSettingsToJs(r: DbSettings): Settings {
  return {
    artistName: r.artist_name,
    subtitle: r.subtitle,
    aboutHeading: r.about_heading,
    aboutText: r.about_text,
    instagramUrl: r.instagram_url,
    colors: { ...DEFAULT_COLORS, ...(r.colors || {}) },
    noise: r.noise ?? DEFAULT_NOISE,
    theme: (r.theme as 'dark' | 'light') || 'dark',
  };
}

export function jsSettingsToDb(s: Partial<Settings>): Record<string, unknown> {
  return {
    artist_name: s.artistName,
    subtitle: s.subtitle,
    about_heading: s.aboutHeading,
    about_text: s.aboutText,
    instagram_url: s.instagramUrl,
    colors: s.colors,
    noise: s.noise,
    theme: s.theme,
    updated_at: new Date().toISOString(),
  };
}

// ── Data fetchers ──

export async function fetchWorks(): Promise<Work[]> {
  const supabase = await createServer();
  const { data, error } = await supabase
    .from('works')
    .select('*')
    .order('sort_order', { ascending: true });
  if (error) throw error;
  return (data as DbWork[]).map(dbWorkToJs).filter((w) => w.visible);
}

export async function fetchSettings(): Promise<Settings> {
  const supabase = await createServer();
  const { data, error } = await supabase
    .from('settings')
    .select('*')
    .eq('id', 1)
    .single();
  if (error) throw error;
  return dbSettingsToJs(data as DbSettings);
}

// ── Client-side mutations (for AdminPanel) ──

export async function insertWork(work: Partial<Work>): Promise<Work> {
  const supabase = createClient();
  const row = jsWorkToDb(work);
  delete row.id;
  const { data, error } = await supabase.from('works').insert(row).select().single();
  if (error) throw error;
  return dbWorkToJs(data as DbWork);
}

export async function updateWork(id: string, fields: Partial<Work>): Promise<void> {
  const supabase = createClient();
  const row = jsWorkToDb(fields);
  delete row.id;
  const { error } = await supabase.from('works').update(row).eq('id', id);
  if (error) throw error;
}

export async function deleteWork(id: string): Promise<void> {
  const supabase = createClient();
  const { error } = await supabase.from('works').delete().eq('id', id);
  if (error) throw error;
}

export async function saveSettings(settings: Partial<Settings>): Promise<void> {
  const supabase = createClient();
  const row = jsSettingsToDb(settings);
  const { error } = await supabase.from('settings').update(row).eq('id', 1);
  if (error) throw error;
}
