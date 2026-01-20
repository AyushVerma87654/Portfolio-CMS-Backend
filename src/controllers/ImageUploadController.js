import { uploadImageService } from "../services/imageService.js";

export const uploadImage = async (req, res) => {
  try {
    const file = req.file;
    if (!file) {
      return res.status(400).json({ error: "No file provided" });
    }
    const fileUrl = await uploadImageService(file);
    return res.json({
      responseDetails: { fileUrl },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
