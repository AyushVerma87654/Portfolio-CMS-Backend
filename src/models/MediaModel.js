import { supabase } from "../db/supabase.js";
import {
  convertKeysToCamelCase,
  convertKeysToSnakeCase,
} from "../utils/normalizeData.js";

export const MediaModel = {
  async createMedia(payload) {
    const { data, error } = await supabase
      .from("cms_media")
      .insert(payload)
      .select()
      .single();

    if (error) throw error;
    return convertKeysToCamelCase(data);
  },

  async getAllMedia() {
    const { data, error } = await supabase
      .from("cms_media")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    return data.map(convertKeysToCamelCase);
  },

  async getMediaById(id) {
    const { data, error } = await supabase
      .from("cms_media")
      .select("*")
      .eq("id", id)
      .single();

    if (error) throw error;
    return convertKeysToCamelCase(data);
  },

  async updateMedia(id, payload) {
    const { data, error } = await supabase
      .from("cms_media")
      .update(convertKeysToSnakeCase(payload))
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return convertKeysToCamelCase(data);
  },

  async deleteMedia(id) {
    const { error } = await supabase
      .from("cms_media")
      .delete()
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return true;
  },
};
