import { supabase } from "../db/supabase.js";
import { convertKeysToCamelCase } from "../utils/normalizeData.js";

export const SkillModel = {
  async getAllSkills() {
    const { data, error } = await supabase
      .from("cms_skills")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) throw error;
    return convertKeysToCamelCase(data);
  },

  async createSkill(payload) {
    const { data, error } = await supabase
      .from("cms_skills")
      .insert(payload)
      .select()
      .single();

    if (error) throw error;
    return convertKeysToCamelCase(data);
  },

  async updateSkill(id, payload) {
    const { data, error } = await supabase
      .from("cms_skills")
      .update({ ...payload, updated_at: new Date() })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return convertKeysToCamelCase(data);
  },

  async deleteSkill(id) {
    const { data, error } = await supabase
      .from("cms_skills")
      .delete()
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return convertKeysToCamelCase(data);
  },
};
