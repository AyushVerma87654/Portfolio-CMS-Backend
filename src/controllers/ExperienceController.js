import { ExperienceModel } from "../models/ExperienceModel.js";

export const getExperience = async (_, res) => {
  try {
    const experiences = await ExperienceModel.getAll();
    res.json({ responseDetails: { experiences } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createExperience = async (req, res) => {
  try {
    const experience = await ExperienceModel.create(req.body.experience);
    res.status(201).json({ responseDetails: { experience } });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateExperience = async (req, res) => {
  try {
    const experience = await ExperienceModel.update(req.params.id, req.body);
    res.json({ responseDetails: { experience } });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteExperience = async (req, res) => {
  try {
    const experience = await ExperienceModel.delete(req.params.id);
    res.json({
      responseDetails: {
        message: "Experience deleted successfully",
        id: experience.id,
      },
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
