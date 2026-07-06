require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const authRoutes =
    require("./routes/authRoutes");

const userRoutes =
    require("./routes/userRoutes");

const dashboardRoutes =
    require("./routes/dashboardRoutes");
const productRoutes = require('./routes/productRoutes');
const publicRoutes = require('./routes/publicRoutes')

const app = express();

// Database
connectDB();

// Middleware
app.use(cors());

app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));

app.use(
    "/uploads",
    express.static("uploads")
);

// Routes
app.use(
    "/api/auth",
    authRoutes
);

app.use(
    "/api/users",
    userRoutes
);

app.use(
    "/api/dashboard",
    dashboardRoutes
);

app.use("/api/products", productRoutes);
app.use("/api/shop", publicRoutes);

// Health Route
app.get("/", (req, res) => {

    res.status(200).json({
        success: true,
        message: "Dashboard API Running"
    });

});

// 404 Handler
app.use((req, res) => {

    res.status(404).json({
        success: false,
        message: "Route Not Found"
    });

});

const PORT =
    process.env.PORT || 8000;

app.listen(PORT, () => {

    console.log(
        `Server Running On Port ${PORT}`
    );

});