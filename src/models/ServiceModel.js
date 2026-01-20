import { supabase } from "../db/supabase.js";
import {
  convertKeysToCamelCase,
  convertKeysToSnakeCase,
} from "../utils/normalizeData.js";

export const ServiceModel = {
  async getAll() {
    const { data, error } = await supabase.from("cms_services").select("*");
    if (error) throw error;
    return convertKeysToCamelCase(data);
  },

  async create(payload) {
    const { data, error } = await supabase
      .from("cms_services")
      .insert(convertKeysToSnakeCase(payload))
      .select()
      .single();

    if (error) throw error;
    return convertKeysToCamelCase(data);
  },

  async update(id, payload) {
    const { data, error } = await supabase
      .from("cms_services")
      .update(convertKeysToSnakeCase(payload))
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return convertKeysToCamelCase(data);
  },

  async delete(id) {
    const { data, error } = await supabase
      .from("cms_services")
      .delete()
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return convertKeysToCamelCase(data);
  },
};
