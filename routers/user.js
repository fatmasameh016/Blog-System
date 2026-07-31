const router = require("express").Router();
const controller = require("../controllers/user");
const validate = require("../middleware/joi-validate");
const auth = require("../middleware/auth");
const schema = require("../utils/validate-shema/user");

router.post("/register", validate(schema.register), controller.register);
router.post("/login", validate(schema.login), controller.login);
router.get("/", auth, controller.getAll);
router.get("/:id", auth, controller.getOne);
router.put("/:id", auth, validate(schema.update), controller.update);
router.delete("/:id", auth, controller.remove);

module.exports = router;
