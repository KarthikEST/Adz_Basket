import { create } from "zustand";
import { supabase } from "../services/supabaseClient";

export const useAuthStore = create((set, get) => ({
  user: null,
  loading: false,

  // initialize from supabase session
  init: async () => {
    const { data } = await supabase.auth.getUser();
    set({ user: data?.user || null });
  },

  register: async (payload) => {
    set({ loading: true });
    const { email, password, full_name, organization_name, job_role, mobile_number, country, consent_chats } = payload;

    const { data, error } = await supabase.auth.signUp({
      email,
      password
    });

    if (error) {
      set({ loading: false });
      throw error;
    }

    // insert profile row in users_profile
    await supabase.from("users_profile").upsert({
      id: data.user.id,
      full_name,
      email,
      organization_name,
      job_role,
      mobile_number,
      country,
      consent_chats
    });

    set({ loading: false, user: data.user });
    return data;
  },

  login: async ({ email, password }) => {
    set({ loading: true });
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    set({ loading: false });
    if (error) throw error;
    set({ user: data.user });
    return data;
  },

  logout: async () => {
    await supabase.auth.signOut();
    set({ user: null });
  },

  getProfile: async () => {
    const user = get().user;
    if (!user) return null;
    const { data } = await supabase.from("users_profile").select("*").eq("id", user.id).maybeSingle();
    return data;
  }
}));
