import { supabase } from "../db/supabase.js";
import {
  convertKeysToCamelCase,
  convertKeysToSnakeCase,
} from "../utils/normalizeData.js";

export const AboutModel = {
  async getAbout() {
    const { data, error } = await supabase
      .from("cms_about")
      .select("*")
      .limit(1)
      .single();

    if (error) throw error;
    return convertKeysToCamelCase(data);
  },

  async updateAbout(payload) {
    const { data, error } = await supabase
      .from("cms_about")
      .update(convertKeysToSnakeCase(payload))
      .eq("id", payload.id)
      .select()
      .single();

    if (error) throw error;
    return convertKeysToCamelCase(data);
  },
};
