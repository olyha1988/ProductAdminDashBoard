const express = require("express");

const router = express.Router();

const {
    register,
    login,
    getProfile
} = require("../controllers/authController");

const authMiddleware =
    require("../middleware/authMiddleware");
const upload =
    require("../middleware/upload");
// =======================
// PUBLIC ROUTES
// =======================



router.post(
    "/register",
    upload.single("profileImage"),
    register
);

router.post(
    "/login",
    login
);

// =======================
// PROTECTED ROUTES
// =======================

router.get(
    "/profile",
    authMiddleware,
    getProfile
);

module.exports = router;