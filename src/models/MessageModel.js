import { supabase } from "../db/supabase.js";
import {
  convertKeysToCamelCase,
  convertKeysToSnakeCase,
} from "../utils/normalizeData.js";

export const MessageModel = {
  async getAll() {
    const { data, error } = await supabase
      .from("cms_messages")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    return convertKeysToCamelCase(data);
  },

  async create(payload) {
    const { data, error } = await supabase
      .from("cms_messages")
      .insert(convertKeysToSnakeCase(payload))
      .select()
      .single();

    if (error) throw error;
    return convertKeysToCamelCase(data);
  },
};
