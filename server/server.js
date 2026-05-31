const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db");

// Routes
const authRoutes = require("./routes/authRoutes");
const groceryRoutes = require("./routes/groceryRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const alertRoutes = require("./routes/alertRoutes");

// Middleware
const protect = require("./middleware/authMiddleware");

// Config
dotenv.config();

// Database Connection
connectDB();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// ===========================================
// Home Route
// ===========================================

app.get("/", (req, res) => {
res.send("Smart Grocery Inventory API Running");
});

// ===========================================
// Authentication Routes
// ===========================================

app.use(
"/api/auth",
authRoutes
);

// ===========================================
// Grocery Item Routes
// ===========================================

app.use(
"/api/items",
groceryRoutes
);

// ===========================================
// Dashboard Routes
// ===========================================

app.use(
"/api/dashboard",
dashboardRoutes
);

// ===========================================
// Alert Routes
// ===========================================

app.use(
"/api/alerts",
alertRoutes
);

// ===========================================
// Protected Test Route
// ===========================================

app.get(
"/api/protected",
protect,
(req, res) => {
res.status(200).json({
success: true,
message: "Protected Route Accessed Successfully",
user: req.user
});
}
);

// ===========================================
// 404 Route
// ===========================================

app.use((req, res) => {
res.status(404).json({
message: "Route Not Found"
});
});

// ===========================================
// Server
// ===========================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
console.log(
`Server running on port ${PORT}`
);
});
