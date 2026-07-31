const path = require("path");

exports.createImageName = (originalName) =>
  `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(originalName)}`;
