import { supabase } from "../db/supabase.js";
import {
  convertKeysToCamelCase,
  convertKeysToSnakeCase,
} from "../utils/normalizeData.js";

export const ExperienceModel = {
  async getAll() {
    const { data, error } = await supabase
      .from("cms_experience")
      .select("*")
      .order("start_date", { ascending: false });

    if (error) throw error;
    return convertKeysToCamelCase(data);
  },

  async create(payload) {
    const { data, error } = await supabase
      .from("cms_experience")
      .insert(convertKeysToSnakeCase(payload))
      .select()
      .single();

    if (error) throw error;
    return convertKeysToCamelCase(data);
  },

  async update(id, payload) {
    const { data, error } = await supabase
      .from("cms_experience")
      .update(convertKeysToSnakeCase(payload))
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return convertKeysToCamelCase(data);
  },

  async delete(id) {
    const { data, error } = await supabase
      .from("cms_experience")
      .delete()
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return convertKeysToCamelCase(data);
  },
};
