
const express = require("express");
const router = express.Router();

const {
    verifyToken,
    authorizeRoles
} = require("../middleware/authMiddleware");

const {
    register,
    login,
    getProfile,
    updateProfile,
    deleteProfile,
    getAllUsers
} = require("../controllers/authentication");

router.post("/register", register);
router.post("/login", login);

// User profile CRUD
router.get("/profile", verifyToken, getProfile);
router.put("/profile", verifyToken, updateProfile);
router.delete("/profile", verifyToken, deleteProfile);

// Admin-only route
router.get(
    "/admin",
    verifyToken,
    authorizeRoles("admin"),
    (req, res) => {
        res.status(200).json({
            message: "Welcome Admin!"
        });
    }
);


// Admin - Get all users
router.get(
    "/all",
    verifyToken,
    authorizeRoles("admin"),
    getAllUsers
);


module.exports = router;
