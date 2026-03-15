"use server";

import { revalidatePath } from "next/cache";
import {
  createServer,
  dbWorkToJs,
  jsWorkToDb,
  dbSettingsToJs,
  jsSettingsToDb,
} from "./supabase";
import type { Work, Settings, DbWork, DbSettings } from "./types";

// ── Works CRUD ──

export async function getWorks(): Promise<Work[]> {
  const supabase = await createServer();
  const { data, error } = await supabase
    .from("works")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) throw error;
  return (data as DbWork[]).map(dbWorkToJs);
}

export async function createWork(work: Partial<Work>): Promise<Work> {
  const supabase = await createServer();
  const row = jsWorkToDb(work);
  delete row.id;
  const { data, error } = await supabase
    .from("works")
    .insert(row)
    .select()
    .single();
  if (error) throw error;
  revalidatePath("/");
  return dbWorkToJs(data as DbWork);
}

export async function editWork(
  id: string,
  fields: Partial<Work>,
): Promise<void> {
  const supabase = await createServer();
  const row = jsWorkToDb(fields);
  delete row.id;
  const { error } = await supabase.from("works").update(row).eq("id", id);
  if (error) throw error;
  revalidatePath("/");
}

export async function removeWork(id: string): Promise<void> {
  const supabase = await createServer();
  const { error } = await supabase.from("works").delete().eq("id", id);
  if (error) throw error;
  revalidatePath("/");
}

export async function toggleWorkVisibility(id: string, visible: boolean): Promise<void> {
  const supabase = await createServer();
  const { error } = await supabase
    .from("works")
    .update({ visible, updated_at: new Date().toISOString() })
    .eq("id", id);
  if (error) throw error;
  revalidatePath("/");
}

// ── Settings ──

export async function getSettings(): Promise<Settings> {
  const supabase = await createServer();
  const { data, error } = await supabase
    .from("settings")
    .select("*")
    .eq("id", 1)
    .single();
  if (error) throw error;
  return dbSettingsToJs(data as DbSettings);
}

export async function updateSettings(
  settings: Partial<Settings>,
): Promise<void> {
  const supabase = await createServer();
  const row = jsSettingsToDb(settings);
  const { error } = await supabase.from("settings").update(row).eq("id", 1);
  if (error) throw error;
  revalidatePath("/");
}
