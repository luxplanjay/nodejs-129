import multer from "multer";
import createHttpError from "http-errors";

export const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 3 * 1024 * 1024,
  },
  fileFilter(req, file, callback) {
    if (!file.mimetype || !file.mimetype.startsWith("image/")) {
      return callback(
        createHttpError(400, "Bad file type, only images allowed!"),
      );
    }
    callback(null, true);
  },
});
