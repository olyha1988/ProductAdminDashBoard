const express = require("express");

const router = express.Router();

const {
    getUsers,
    getUser,
    createUser,
    updateUser,
    deleteUser
} = require("../controllers/userController");

const authMiddleware =
    require("../middleware/authMiddleware");

const upload =
    require("../middleware/upload");

// =======================
// ALL ROUTES PROTECTED
// =======================

router.get(
    "/",
    authMiddleware,
    getUsers
);

router.get(
    "/:id",
    authMiddleware,
    getUser
);

// ✅ CREATE USER WITH IMAGE
router.post(
    "/",
    authMiddleware,
    upload.single("profileImage"),
    createUser
);

// ✅ UPDATE USER WITH IMAGE
router.put(
    "/:id",
    authMiddleware,
    upload.single("profileImage"),
    updateUser
);

router.delete(
    "/:id",
    authMiddleware,
    deleteUser
);

module.exports = router;