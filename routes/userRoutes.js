const router = require("express").Router();

const auth = require("../middleware/auth");
const role = require("../middleware/role");

const userController =
require("../controllers/userController");

// Get All Users
router.get(
    "/",
    auth,
    role("admin", "super-admin"),
    userController.getUsers
);

// Get User
router.get(
    "/:id",
    auth,
    userController.getUser
);

// Update User
router.put(
    "/:id",
    auth,
    userController.updateUser
);

// Delete User
router.delete(
    "/:id",
    auth,
    role("super-admin"),
    userController.deleteUser
);

module.exports = router;