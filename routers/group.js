const router = require("express").Router();
const controller = require("../controllers/group");
const auth = require("../middleware/auth");
const validate = require("../middleware/joi-validate");
const schema = require("../utils/validate-shema/group");

router.use(auth);
router.post("/", validate(schema.create), controller.create);
router.get("/", controller.getAll);
router.get("/:id", controller.getOne);
router.put("/:id", validate(schema.update), controller.update);
router.delete("/:id", controller.remove);
router.post("/:id/members", validate(schema.member), controller.addMember);
router.delete("/:id/members", validate(schema.member), controller.removeMember);
router.post("/:id/admins", validate(schema.member), controller.makeAdmin);

module.exports = router;
