import { v4 as uuidv4 } from "uuid";
import { supabase } from "../db/supabase.js";
import { getMediaFileTypeFromMime } from "../utils/mediaType.js";

/**
 * Upload file to Supabase storage
 */

const bucket = "cms";
const folder = "media";
export const uploadMediaService = async (file, name) => {
  const fileExt = file.originalname.split(".").pop();
  const fileName = `${uuidv4()}.${fileExt}`;
  const filePath = `${folder}/${fileName}`;

  const { error } = await supabase.storage
    .from(bucket)
    .upload(filePath, file.buffer, {
      contentType: file.mimetype,
      upsert: false,
    });

  const mimeType = file.mimetype;
  let fileType = getMediaFileTypeFromMime(mimeType);

  if (error) throw error;

  const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);

  return {
    file_path: filePath,
    file_url: data.publicUrl,
    file_name: name || file.originalname,
    file_type: fileType,
  };
};

/**
 * Delete file from Supabase storage
 */
export const deleteMediaService = async (filePath) => {
  const { error } = await supabase.storage.from(bucket).remove([filePath]);

  if (error) throw error;
  return true;
};
