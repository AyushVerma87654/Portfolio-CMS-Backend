import { SkillModel } from "../models/SkillModel.js";

export const getSkills = async (req, res) => {
  try {
    const skills = await SkillModel.getAllSkills();
    res.json({ responseDetails: { skills } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createSkill = async (req, res) => {
  try {
    const skill = await SkillModel.createSkill(req.body);
    res.status(201).json({ responseDetails: { skill } });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateSkill = async (req, res) => {
  try {
    const skill = await SkillModel.updateSkill(req.params.id, req.body);
    res.json({ responseDetails: { skill } });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteSkill = async (req, res) => {
  try {
    const skill = await SkillModel.deleteSkill(req.params.id);
    res.json({
      responseDetails: { message: "Skill deleted successfully", id: skill.id },
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
