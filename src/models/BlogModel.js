import { supabase } from "../db/supabase.js";
import {
  convertKeysToCamelCase,
  convertKeysToSnakeCase,
} from "../utils/normalizeData.js";

export const BlogModel = {
  async getAll() {
    const { data, error } = await supabase
      .from("cms_blogs")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    return convertKeysToCamelCase(data);
  },

  async create(payload) {
    const { data, error } = await supabase
      .from("cms_blogs")
      .insert(convertKeysToSnakeCase(payload))
      .select()
      .single();

    if (error) throw error;
    return convertKeysToCamelCase(data);
  },

  async update(id, payload) {
    const { data, error } = await supabase
      .from("cms_blogs")
      .update(convertKeysToSnakeCase(payload))
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return convertKeysToCamelCase(data);
  },

  async delete(id) {
    const { data, error } = await supabase
      .from("cms_blogs")
      .delete()
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return convertKeysToCamelCase(data);
  },
};
