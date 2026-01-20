import { convertKeysToCamelCase } from "../utils/normalizeData.js";
import { supabase } from "../db/supabase.js";

export const UserModel = {
  async getUserById(id) {
    const { data, error } = await supabase
      .from("cms_users")
      .select("*")
      .eq("id", id)
      .single();
    if (error) throw error;
    return { data: convertKeysToCamelCase(data) };
  },

  async loginUser(email, password) {
    return await supabase.auth.signInWithPassword({
      email,
      password,
    });
  },
};
