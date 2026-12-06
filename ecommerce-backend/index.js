
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const authenticationRoutes = require("./routes/authenticationRoutes");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");


const connectDB = require("./config/dbConnection");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);

// Connect MongoDB
connectDB();

app.use("/api/auth", authenticationRoutes);
// Home route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "E-Commerce Backend API is running!"
    });
});

// // Start server
// const PORT = process.env.PORT || 3000;

// app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
// });


// Start server after database connection
const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

startServer();