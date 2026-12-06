
const express = require("express");
const router = express.Router();

const {
    addProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct
} = require("../controllers/productController");

const {
    verifyToken,
    authorizeRoles
} = require("../middleware/authMiddleware");

// Get all products
router.get("/", getAllProducts);

// Get product by ID
router.get("/:id", getProductById);

// Admin-only: Add product
router.post(
    "/",
    verifyToken,
    authorizeRoles("admin"),
    addProduct
);

// Admin-only: Update product
router.put(
    "/:id",
    verifyToken,
    authorizeRoles("admin"),
    updateProduct
);

// Admin-only: Delete product
router.delete(
    "/:id",
    verifyToken,
    authorizeRoles("admin"),
    deleteProduct
);

module.exports = router;
