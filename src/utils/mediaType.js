import { MediaFileType } from "../enums/mediaFileType.js";

export const getMediaFileTypeFromMime = (mimeType) => {
  if (mimeType.startsWith("image/")) return MediaFileType.IMAGE;
  if (mimeType.startsWith("video/")) return MediaFileType.VIDEO;
  if (mimeType === "application/pdf") return MediaFileType.PDF;

  if (
    mimeType === "application/msword" ||
    mimeType ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    return MediaFileType.DOCUMENT;
  }

  if (
    mimeType === "application/vnd.ms-excel" ||
    mimeType ===
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  ) {
    return MediaFileType.SPREADSHEET;
  }

  if (
    mimeType === "application/vnd.ms-powerpoint" ||
    mimeType ===
      "application/vnd.openxmlformats-officedocument.presentationml.presentation"
  ) {
    return MediaFileType.PRESENTATION;
  }

  if (mimeType.startsWith("text/") || mimeType === "application/json") {
    return MediaFileType.TEXT;
  }

  return MediaFileType.OTHER;
};
