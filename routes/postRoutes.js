const router = require("express").Router();

const auth = require("../middleware/auth");
const upload = require("../middleware/upload");

const postController =
require("../controllers/postController");

router.post(
    "/",
    auth,
    upload.array("images",5),
    postController.createPost
);

router.get(
    "/",
    auth,
    postController.getPosts
);

router.get(
    "/:id",
    auth,
    postController.getPost
);

router.put(
    "/:id",
    auth,
    postController.updatePost
);

router.delete(
    "/:id",
    auth,
    postController.deletePost
);

module.exports = router;