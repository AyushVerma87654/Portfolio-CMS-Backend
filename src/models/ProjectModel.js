import { supabase } from "../db/supabase.js";
import {
  convertKeysToCamelCase,
  convertKeysToSnakeCase,
} from "../utils/normalizeData.js";

export const ProjectModel = {
  async getAll() {
    const { data, error } = await supabase
      .from("cms_projects")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    return convertKeysToCamelCase(data);
  },

  async create(payload) {
    const { data, error } = await supabase
      .from("cms_projects")
      .insert(convertKeysToSnakeCase(payload))
      .select()
      .single();

    if (error) throw error;
    return convertKeysToCamelCase(data);
  },

  async update(id, payload) {
    const { data, error } = await supabase
      .from("cms_projects")
      .update(convertKeysToSnakeCase(payload))
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return convertKeysToCamelCase(data);
  },

  async delete(id) {
    const { data, error } = await supabase
      .from("cms_projects")
      .delete()
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return convertKeysToCamelCase(data);
  },
};
