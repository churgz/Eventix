import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { supabase } from './supabaseClient.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProfile = async (uid) => {
    if (!uid) {
      setProfile(null);
      return;
    }
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', uid)
      .maybeSingle();
    if (error) {
      // keep silent; profile table/policy might not be set yet
      setError(error.message);
      setProfile(null);
    } else {
      setProfile(data);
    }
  };

  useEffect(() => {
    const init = async () => {
      const { data } = await supabase.auth.getSession();
      setSession(data.session ?? null);
      setUser(data.session?.user ?? null);
      await fetchProfile(data.session?.user?.id);
      setLoading(false);
    };
    init();

    const { data: sub } = supabase.auth.onAuthStateChange(async (_event, session) => {
      setSession(session ?? null);
      setUser(session?.user ?? null);
      await fetchProfile(session?.user?.id);
    });
    return () => {
      sub.subscription.unsubscribe();
    };
  }, []);

  const ensureProfile = async (full_name, is_admin) => {
    const uid = user?.id;
    if (!uid) return;
    // Try to upsert user profile; may require an INSERT policy on profiles.
    await supabase
      .from('profiles')
      .upsert({ id: uid, full_name: full_name ?? null, is_admin: !!is_admin }, { onConflict: 'id' })
      .then(() => fetchProfile(uid))
      .catch(() => {});
  };

  const signIn = async (email, password) => {
    setError(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setError(error.message);
    return { error };
  };

  const signUp = async (full_name, email, password, role = 'customer') => {
    setError(null);
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name, role } },
    });
    if (error) {
      setError(error.message);
      return { error };
    }
    // Try creating profile row after sign-up
    setUser(data.user ?? null);
    const wantsAdmin = role === 'admin';
    await ensureProfile(full_name, wantsAdmin);
    // Ensure we have an active session; if not, sign in immediately
    const { data: sess } = await supabase.auth.getSession();
    if (!sess?.session) {
      await supabase.auth.signInWithPassword({ email, password });
    }
    return { user: data.user };
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setProfile(null);
    setUser(null);
    setSession(null);
  };

  const value = useMemo(
    () => ({ session, user, profile, loading, error, signIn, signUp, signOut }),
    [session, user, profile, loading, error]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);