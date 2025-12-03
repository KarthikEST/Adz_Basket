import { create } from "zustand";
import { supabase } from "../services/supabaseClient";
import { v4 as uuid } from "uuid";

export const useSaraStore = create((set, get) => ({
  conversations: [],
  activeConv: null,
  messages: [],
  creatives: [],
  brandKits: [],
  loading: false,

  loadConversations: async () => {
    try {
      const user = (await supabase.auth.getUser()).data?.user;
      if (!user) return;

      const { data } = await supabase
        .from("conversations")
        .select("*")
        .eq("user_id", user.id)
        .eq("assistant_type", "sara")
        .order("created_at", { ascending: false });

      if (!data || data.length === 0) {
        const { data: created } = await supabase
          .from("conversations")
          .insert([{ user_id: user.id, title: "Creative Chat", assistant_type: "sara" }])
          .select()
          .single();

        set({ conversations: [{ ...created, active: true }], activeConv: created });
        return;
      }

      const withActive = data.map((c, idx) => ({ ...c, active: idx === 0 }));
      set({
        conversations: withActive,
        activeConv: withActive[0]
      });
    } catch (err) {
      console.error("SaraStore loadConversations Error:", err);
    }
  },

  createConversation: async () => {
    try {
      const user = (await supabase.auth.getUser()).data?.user;
      if (!user) return;

      const title = "Creative Chat";
      const { data } = await supabase
        .from("conversations")
        .insert([{ user_id: user.id, title, assistant_type: "sara" }])
        .select()
        .single();

      const updated = [{ ...data, active: true }, ...get().conversations.map(c => ({ ...c, active: false }))];
      set({ conversations: updated, activeConv: data, messages: [] });
    } catch (err) {
      console.error("SaraStore createConversation Error:", err);
    }
  },

  selectConversation: (id) => {
    const list = get().conversations.map((c) => ({
      ...c,
      active: c.id === id
    }));

    const conv = list.find((c) => c.id === id);
    set({ conversations: list, activeConv: conv });
  },

  loadMessages: async (convId) => {
    try {
      const { data } = await supabase
        .from("messages")
        .select("*")
        .eq("conversation_id", convId)
        .order("created_at", { ascending: true });
      set({ messages: data || [] });
    } catch (err) {
      console.error("SaraStore loadMessages Error:", err);
    }
  },

  sendMessage: async (text) => {
    try {
      const user = (await supabase.auth.getUser()).data?.user;
      const conv = get().activeConv;
      if (!user || !conv) return;

      const userIgnoresBrandKit = /ignore brand kit/i.test(text);

      let brandKitContext = "";
      if (!userIgnoresBrandKit) {
        const { data: kits } = await supabase
          .from("brand_kits")
          .select("*")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false })
          .limit(1);

        if (kits && kits.length > 0) {
          const kit = kits[0];
          const meta = kit.metadata || {};
          brandKitContext = `\n[Brand Kit Context]\nPrimary Color: ${meta.primaryColor || "N/A"}\nSecondary Colors: ${(meta.secondaryColors || []).join(", ") || "N/A"}\nFonts: ${meta.fonts || "N/A"}\nTone: ${meta.tone || "N/A"}\nStyles: ${(meta.styles || []).join(", ") || "N/A"}\nMandatory Elements: ${meta.mandatory || "N/A"}\nRegions: ${meta.regions || "N/A"}\n`;
        }
      }

      const finalPrompt = brandKitContext ? brandKitContext + text : text;

      const msg = {
        id: uuid(),
        conversation_id: conv.id,
        user_id: user.id,
        role: "user",
        content: { text },
        created_at: new Date().toISOString()
      };
      await supabase.from("messages").insert([msg]);
      set((s) => ({ messages: [...s.messages, msg] }));

      setTimeout(async () => {
        const aiReply = generateSaraReply(finalPrompt);
        const aiMsg = {
          id: uuid(),
          conversation_id: conv.id,
          user_id: user.id,
          role: "assistant",
          content: aiReply,
          created_at: new Date().toISOString()
        };

        await supabase.from("messages").insert([aiMsg]);
        set((s) => ({ messages: [...s.messages, aiMsg] }));

        if (aiReply.image) {
          const creative = {
            id: uuid(),
            user_id: user.id,
            conversation_id: conv.id,
            prompt: text,
            assets: [aiReply.image],
            created_at: new Date().toISOString()
          };
          await supabase.from("creatives").insert([creative]);
        }
      }, 700);
    } catch (err) {
      console.error("SaraStore sendMessage Error:", err);
    }
  },

  uploadFile: async (files) => {
    try {
      const user = (await supabase.auth.getUser()).data?.user;
      const conv = get().activeConv;
      if (!user || !conv) return;

      for (let f of Array.from(files)) {
        const fileName = `${user.id}/${Date.now()}_${f.name}`;
        const { data, error } = await supabase.storage
          .from("creative-assets")
          .upload(fileName, f);

        if (!error && data) {
          const { data: urlData } = supabase.storage
            .from("creative-assets")
            .getPublicUrl(data.path);

          const fileMsg = {
            id: uuid(),
            conversation_id: conv.id,
            user_id: user.id,
            role: "user",
            content: { image: urlData.publicUrl },
            created_at: new Date().toISOString()
          };
          await supabase.from("messages").insert([fileMsg]);
          set((s) => ({ messages: [...s.messages, fileMsg] }));
        }
      }
    } catch (err) {
      console.error("SaraStore uploadFile Error:", err);
    }
  },

  loadCreatives: async () => {
    try {
      const user = (await supabase.auth.getUser()).data?.user;
      if (!user) return;
      const { data } = await supabase
        .from("creatives")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      set({ creatives: data || [] });
    } catch (err) {
      console.error("SaraStore loadCreatives Error:", err);
    }
  },

  uploadBrandKit: async (files) => {
    try {
      const user = (await supabase.auth.getUser()).data?.user;
      if (!user) return;

      const uploaded = [];
      for (let f of Array.from(files)) {
        const path = `${user.id}/brandkit/${Date.now()}_${f.name}`;
        const { data, error } = await supabase.storage
          .from("brand-kit")
          .upload(path, f);

        if (!error && data) {
          const { data: urlData } = supabase.storage
            .from("brand-kit")
            .getPublicUrl(data.path);
          uploaded.push(urlData.publicUrl);
        }
      }

      const colors = ["#7C3AED", "#8B5CF6", "#2F5CF0", "#1E293B"];
      const logo = uploaded[0];

      await supabase.from("brand_kits").insert([
        {
          id: uuid(),
          user_id: user.id,
          name: "Brand Kit",
          metadata: { assets: uploaded, colors, logo }
        }
      ]);

      get().loadBrandKits();
    } catch (err) {
      console.error("SaraStore uploadBrandKit Error:", err);
    }
  },

  saveBrandKit: async (kit) => {
    try {
      const user = (await supabase.auth.getUser()).data?.user;
      if (!user) return;

      await supabase.from("brand_kits").delete().eq("user_id", user.id);

      const uploaded = [];

      for (let f of kit.files) {
        const path = `${user.id}/brandkit/${Date.now()}_${f.name}`;
        const { data, error } = await supabase.storage
          .from("brand-kit")
          .upload(path, f);

        if (!error && data) {
          const { data: urlData } = supabase.storage
            .from("brand-kit")
            .getPublicUrl(data.path);
          uploaded.push(urlData.publicUrl);
        }
      }

      await supabase.from("brand_kits").insert([
        {
          id: uuid(),
          user_id: user.id,
          name: kit.brandName,
          metadata: {
            assets: uploaded,
            primaryColor: kit.primaryColor,
            secondaryColors: kit.secondaryColors,
            fonts: kit.fonts,
            styles: kit.styles,
            tone: kit.tone,
            mandatory: kit.mandatory,
            regions: kit.regions
          }
        }
      ]);

      get().loadBrandKits();
    } catch (err) {
      console.error("SaraStore saveBrandKit Error:", err);
    }
  },

  loadBrandKits: async () => {
    try {
      const user = (await supabase.auth.getUser()).data?.user;
      if (!user) return;
      const { data } = await supabase
        .from("brand_kits")
        .select("*")
        .eq("user_id", user.id);
      set({ brandKits: data || [] });
    } catch (err) {
      console.error("SaraStore loadBrandKits Error:", err);
    }
  },

  reworkCreative: async (creative) => {
    try {
      const user = (await supabase.auth.getUser()).data?.user;
      if (!user) return;

      const newUrl = `https://picsum.photos/seed/rework${Date.now()}/600/800`;

      const reworked = {
        id: uuid(),
        user_id: user.id,
        conversation_id: creative.conversation_id,
        prompt: creative.prompt + " (rework)",
        assets: [newUrl],
        created_at: new Date().toISOString()
      };

      await supabase.from("creatives").insert([reworked]);

      get().loadCreatives();
    } catch (err) {
      console.error("SaraStore reworkCreative Error:", err);
    }
  },

  pinConversation: async (id) => {
    try {
      await supabase.from("conversations").update({ is_pinned: true }).eq("id", id);
      get().loadConversations();
    } catch (err) {
      console.error("SaraStore pinConversation Error:", err);
    }
  },

  unpinConversation: async (id) => {
    try {
      await supabase.from("conversations").update({ is_pinned: false }).eq("id", id);
      get().loadConversations();
    } catch (err) {
      console.error("SaraStore unpinConversation Error:", err);
    }
  },

  renameConversation: async (id, title) => {
    try {
      await supabase.from("conversations").update({ title }).eq("id", id);
      get().loadConversations();
    } catch (err) {
      console.error("SaraStore renameConversation Error:", err);
    }
  },

  deleteConversation: async (id) => {
    try {
      await supabase.from("messages").delete().eq("conversation_id", id);
      await supabase.from("conversations").delete().eq("id", id);
      get().loadConversations();
      if (get().activeConv?.id === id) {
        set({ activeConv: null, messages: [] });
      }
    } catch (err) {
      console.error("SaraStore deleteConversation Error:", err);
    }
  }
}));

function generateSaraReply(text) {
  if (/generate|banner|mockup|creative|poster|flyer|image|design|create/i.test(text)) {
    const placeholder = `https://picsum.photos/seed/${Date.now()}/600/800`;
    return { image: placeholder };
  }

  return { text: "Sure! Upload a brand kit or ask me to generate a creative." };
}
