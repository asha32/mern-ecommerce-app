const express = require("express");
const router = express.Router();

const {
    createOrder,
    getMyOrders,
    getOrderById,
    getAllOrders,updateOrderStatus,cancelOrder
} = require("../controllers/orderController");

const { verifyToken, authorizeRoles } =
    require("../middleware/authMiddleware");

// User routes
router.post("/", verifyToken, createOrder);
router.get("/my-orders", verifyToken, getMyOrders);

// Admin route
router.get(
    "/all",
    verifyToken,
    authorizeRoles("admin"),
    getAllOrders
);


router.put("/cancel/:id", verifyToken, cancelOrder);

// Get single order
router.get("/:id", verifyToken, getOrderById);


router.put(
    "/:id/status",
    verifyToken,
    authorizeRoles("admin"),
    updateOrderStatus
);


module.exports = router;