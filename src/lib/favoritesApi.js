import { supabase } from './supabaseClient.js';

/**
 * Get all favorites for the current user
 */
export async function getUserFavorites() {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { data: [], error: null };

    const { data, error } = await supabase
      .from('favorites')
      .select(`
        id,
        event_id,
        events (
          id,
          title,
          eventType,
          date,
          location,
          price,
          image,
          description
        )
      `)
      .eq('user_id', user.id);

    return { data: data || [], error };
  } catch (error) {
    return { data: [], error };
  }
}

/**
 * Check if an event is favorited by the current user
 */
export async function isEventFavorited(eventId) {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { data: false, error: null };

    const { data, error } = await supabase
      .from('favorites')
      .select('id')
      .eq('user_id', user.id)
      .eq('event_id', eventId)
      .single();

    return { data: !!data, error: error?.code === 'PGRST116' ? null : error };
  } catch (error) {
    return { data: false, error };
  }
}

/**
 * Add an event to favorites
 */
export async function addToFavorites(eventId) {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { data: null, error: 'Not authenticated' };

    const { data, error } = await supabase
      .from('favorites')
      .insert([{ user_id: user.id, event_id: eventId }])
      .select();

    return { data, error };
  } catch (error) {
    return { data: null, error };
  }
}

/**
 * Remove an event from favorites
 */
export async function removeFromFavorites(eventId) {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return { data: null, error: 'Not authenticated' };

    const { data, error } = await supabase
      .from('favorites')
      .delete()
      .eq('user_id', user.id)
      .eq('event_id', eventId);

    return { data, error };
  } catch (error) {
    return { data: null, error };
  }
}

/**
 * Toggle favorite status for an event
 */
export async function toggleFavorite(eventId) {
  const { data: isFavorited } = await isEventFavorited(eventId);
  
  if (isFavorited) {
    return await removeFromFavorites(eventId);
  } else {
    return await addToFavorites(eventId);
  }
}