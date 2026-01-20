import { AboutModel } from "../models/AboutModel.js";

export const getAbout = async (_, res) => {
  try {
    const about = await AboutModel.getAbout();
    res.json({ responseDetails: { about } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const updateAbout = async (req, res) => {
  try {
    const about = await AboutModel.updateAbout(req.body);
    res.json({ responseDetails: { about } });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
