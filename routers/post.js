const router = require("express").Router();
const controller = require("../controllers/post");
const auth = require("../middleware/auth");
const upload = require("../middleware/upload-image");
const validate = require("../middleware/joi-validate");
const schema = require("../utils/validate-shema/post");

router.post("/", auth, upload.array("images", 5), validate(schema.create), controller.create);
router.get("/", auth, controller.getAll);
router.get("/:id", auth, controller.getOne);
router.put("/:id", auth, validate(schema.update), controller.update);
router.delete("/:id", auth, controller.remove);

module.exports = router;
