import { ProjectModel } from "../models/ProjectModel.js";

export const getProjects = async (_, res) => {
  try {
    const projects = await ProjectModel.getAll();
    res.json({ responseDetails: { projects } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createProject = async (req, res) => {
  try {
    const project = await ProjectModel.create(req.body.project);
    res.status(201).json({ responseDetails: { project } });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateProject = async (req, res) => {
  try {
    const project = await ProjectModel.update(req.params.id, req.body);
    res.json({ responseDetails: { project } });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const project = await ProjectModel.delete(req.params.id);
    res.json({
      responseDetails: {
        message: "Project deleted successfully",
        id: project.id,
      },
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
