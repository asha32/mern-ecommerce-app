
const express = require("express");
const router = express.Router();

const {
    addToCart,
    getCart, updateCart, removeFromCart, clearCart
} = require("../controllers/cartController");

const { verifyToken } = require("../middleware/authMiddleware");

// Get logged-in user's cart
router.get("/", verifyToken, getCart);

// Add product to cart
router.post("/add", verifyToken, addToCart);


router.put("/update", verifyToken, updateCart);


router.delete("/remove", verifyToken, removeFromCart);


router.delete("/clear", verifyToken, clearCart);

module.exports = router;
