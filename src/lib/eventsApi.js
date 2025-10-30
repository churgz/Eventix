import { supabase } from './supabaseClient.js';

export async function listEvents() {
  if (!supabase) return { data: null, error: 'supabase_not_configured' };
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .order('date', { ascending: true });
  return { data, error };
}

export async function getEvent(id) {
  if (!supabase) return { data: null, error: 'supabase_not_configured' };
  const { data, error } = await supabase
    .from('events')
    .select('*')
    .eq('id', Number(id))
    .single();
  return { data, error };
}

export async function createEvent(event) {
  if (!supabase) return { data: null, error: 'supabase_not_configured' };
  const { data, error } = await supabase
    .from('events')
    .insert([event])
    .select();
  return { data, error };
}

export async function updateEvent(id, event) {
  if (!supabase) return { data: null, error: 'supabase_not_configured' };
  const { data, error } = await supabase
    .from('events')
    .update(event)
    .eq('id', Number(id))
    .select();
  return { data, error };
}

export async function deleteEvent(id) {
  if (!supabase) return { data: null, error: 'supabase_not_configured' };
  const { data, error } = await supabase
    .from('events')
    .delete()
    .eq('id', Number(id));
  return { data, error };
}