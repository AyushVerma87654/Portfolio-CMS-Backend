import { ServiceModel } from "../models/ServiceModel.js";

export const getServices = async (_, res) => {
  try {
    const services = await ServiceModel.getAll();
    res.json({ responseDetails: { services } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createService = async (req, res) => {
  try {
    const service = await ServiceModel.create(req.body.service);
    res.status(201).json({ responseDetails: { service } });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const updateService = async (req, res) => {
  try {
    const service = await ServiceModel.update(req.params.id, req.body);
    res.json({ responseDetails: { service } });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const deleteService = async (req, res) => {
  try {
    const service = await ServiceModel.delete(req.params.id);
    res.json({
      responseDetails: {
        message: "Service deleted successfully",
        id: service.id,
      },
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
