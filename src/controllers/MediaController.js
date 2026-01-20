import { MediaFileType } from "../enums/mediaFileType.js";
import { MediaModel } from "../models/MediaModel.js";
import {
  uploadMediaService,
  deleteMediaService,
} from "../services/mediaService.js";

export const uploadMedia = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file provided" });
    }
    const data = await uploadMediaService(req.file, req.body.fileName);
    const media = await MediaModel.createMedia(data);
    return res.status(201).json({ responseDetails: { media } });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const getMedia = async (_req, res) => {
  try {
    const medias = await MediaModel.getAllMedia();
    return res.status(200).json({
      responseDetails: { medias },
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

export const updateMedia = async (req, res) => {
  try {
    const { id } = req.params;
    if (!req.file) {
      return res.status(400).json({ error: "No file provided" });
    }
    const existing = await MediaModel.getMediaById(id);
    if (!existing) {
      return res.status(404).json({ error: "Media not found" });
    }
    await deleteMediaService(existing.filePath);
    const data = await uploadMediaService(req.file, req.body.fileName);
    const updatedData = await MediaModel.updateMedia(id, data);
    return res.status(200).json({ responseDetails: { media: updatedData } });
  } catch (error) {
    return res.status(500).json({ error: "Failed to update media" });
  }
};

export const deleteMedia = async (req, res) => {
  try {
    const { id } = req.params;
    const media = await MediaModel.getMediaById(id);
    await deleteMediaService(media.filePath);
    await MediaModel.deleteMedia(id);
    return res.status(200).json({
      responseDetails: { message: "Media deleted successfully", id },
    });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};
