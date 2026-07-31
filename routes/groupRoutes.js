const router = require("express").Router();

const auth = require("../middleware/auth");

const groupController =
require("../controllers/groupController");

router.post("/", auth, groupController.createGroup);

router.get("/", auth, groupController.getGroups);

router.get("/:id", auth, groupController.getGroup);

router.put("/:id", auth, groupController.updateGroup);

router.delete("/:id", auth, groupController.deleteGroup);

router.post("/:id/add-member", auth, groupController.addMember);

router.post("/:id/remove-member", auth, groupController.removeMember);

router.post("/:id/make-admin", auth, groupController.makeAdmin);

module.exports = router;