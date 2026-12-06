
const Order = require("../models/Order");
const Cart = require("../models/Cart");

// Create order
exports.createOrder = async (req, res) => {
    try {
        const cart = await Cart.findOne({ user: req.user.id })
            .populate("items.product");

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({
                message: "Your cart is empty"
            });
        }

        let totalAmount = 0;

        const items = cart.items.map(item => {
            totalAmount += item.product.price * item.quantity;

            return {
                product: item.product._id,
                quantity: item.quantity
            };
        });

        const order = await Order.create({
            user: req.user.id,
            items,
            totalAmount
        });

        cart.items = [];
        await cart.save();

        res.status(201).json({
            message: "Order placed successfully",
            order
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get my orders
exports.getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({
            user: req.user.id
        }).populate("items.product");

        res.status(200).json(orders);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get order by ID
exports.getOrderById = async (req, res) => {
    try {
        const order = await Order.findOne({
            _id: req.params.id,
            user: req.user.id
        }).populate("items.product");

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        res.status(200).json(order);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Admin - Get all orders
exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("user", "name email")
            .populate("items.product");

        res.status(200).json(orders);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// Admin - Update order status
// exports.updateOrderStatus = async (req, res) => {
//     try {
//         const { status } = req.body;

//         const order = await Order.findByIdAndUpdate(
//             req.params.id,
//             { status },
//             { new: true, runValidators: true }
//         );

//         if (!order) {
//             return res.status(404).json({
//                 message: "Order not found"
//             });
//         }

//         res.status(200).json({
//             message: "Order status updated",
//             order
//         });

//     } catch (error) {
//         res.status(500).json({ message: error.message });
//     }
// };




// Admin - Update order status
exports.updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;

        // Validate status
        if (!status || typeof status !== "string" || !status.trim()) {
            return res.status(400).json({
                message: "Please provide a valid order status"
            });
        }

        const order = await Order.findById(req.params.id);

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        // Update status
        order.status = status.trim();

        // Save with schema validation
        await order.save();

        res.status(200).json({
            message: "Order status updated successfully",
            order
        });

    } catch (error) {
        res.status(
            error.name === "ValidationError" ||
            error.name === "CastError" ? 400 : 500
        ).json({
            message: error.message
        });
    }
};





// Cancel my order
exports.cancelOrder = async (req, res) => {
    try {
        const order = await Order.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        if (order.status !== "Pending") {
            return res.status(400).json({
                message: "Only pending orders can be cancelled"
            });
        }

        order.status = "Cancelled";
        await order.save();

        res.status(200).json({
            message: "Order cancelled successfully",
            order
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
