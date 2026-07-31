const router = require("express").Router();
const controller = require("../controllers/auth");
const validate = require("../middleware/joi-validate");
const schema = require("../utils/validate-shema/auth");

router.post("/register", validate(schema.register), controller.register);
router.post("/login", validate(schema.login), controller.login);

module.exports = router;
