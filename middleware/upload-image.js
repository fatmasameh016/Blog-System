const multer = require("multer");
const AppError = require("../utils/AppError");

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024, files: 5 },
  fileFilter: (req, file, callback) => {
    callback(file.mimetype.startsWith("image/") ? null : new AppError("Only image files are allowed", 400), file.mimetype.startsWith("image/"));
  }
});

module.exports = upload;
