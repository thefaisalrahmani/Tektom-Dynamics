//This code modify for vercel
//Edit
const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

// Load local environment variables.
// On Vercel, environment variables come from Project Settings.
dotenv.config();

// Import routes
const jobRoutes = require("./routes/jobRoutes");
const adminJobRoutes = require("./routes/adminJobRoutes");
const adminRoutes = require("./routes/adminRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const userRoutes = require("./routes/userRoutes");
const contactRoutes = require("./routes/contactRoutes");
const candidateRoutes = require("./routes/candidateRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection with connection reuse
let connectionPromise = null;

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is missing in environment variables");
  }

  if (!connectionPromise) {
    connectionPromise = mongoose
      .connect(process.env.MONGO_URI)
      .then(() => {
        console.log("MongoDB Atlas connected successfully!");
      })
      .catch((error) => {
        connectionPromise = null;
        console.error("MongoDB connection failed:", error.message);
        throw error;
      });
  }

  return connectionPromise;
};

// Ensure database connection before handling API requests
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error("Database connection error:", error.message);

    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

// Routes
app.use("/api/contact", contactRoutes);
app.use("/api/candidates", candidateRoutes);

app.use("/api/jobs", jobRoutes);
app.use("/api/admin/jobs", adminJobRoutes);

app.use("/api/admin", adminRoutes);
app.use("/api/admin/dashboard", dashboardRoutes);

app.use("/api/users", userRoutes);

// Home route
app.get("/", (req, res) => {
  res.send("Tektom Dynamics Backend is running!");
});

// Test API route
app.get("/api/test", (req, res) => {
  res.status(200).json({
    success: true,
    message: "React frontend connected to Express backend successfully!",
  });
});

// Start a normal Express server only when running locally
if (require.main === module) {
  const PORT = process.env.PORT || 5001;

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

// Export Express app for Vercel
module.exports = app;

//This Code Before Vercel Upload

// const express = require("express");
// const mongoose = require("mongoose");
// const dotenv = require("dotenv");
// const cors = require("cors");

// // Load environment variables BEFORE importing routes
// dotenv.config();

// const jobRoutes = require("./routes/jobRoutes");
// const adminJobRoutes = require("./routes/adminJobRoutes");

// const adminRoutes = require("./routes/adminRoutes");
// const dashboardRoutes = require("./routes/dashboardRoutes");

// const userRoutes = require("./routes/userRoutes");

// // Import routes after loading environment variables
// const contactRoutes = require("./routes/contactRoutes");
// const candidateRoutes = require("./routes/candidateRoutes");

// const app = express();

// // Middleware
// app.use(cors());
// app.use(express.json());

// // Routes
// app.use("/api/contact", contactRoutes);
// app.use("/api/candidates", candidateRoutes);

// app.use("/api/jobs", jobRoutes);
// app.use("/api/admin/jobs", adminJobRoutes);

// app.use("/api/admin", adminRoutes);
// app.use("/api/admin/dashboard", dashboardRoutes);
// app.use("/api/users", userRoutes);

// // Home route
// app.get("/", (req, res) => {
//   res.send("Tektom Dynamics Backend is running!");
// });

// // Test API route
// app.get("/api/test", (req, res) => {
//   res.status(200).json({
//     success: true,
//     message: "React frontend connected to Express backend successfully!",
//   });
// });

// // MongoDB connection and server startup
// const PORT = process.env.PORT || 5001;

// mongoose
//   .connect(process.env.MONGO_URI)
//   .then(() => {
//     console.log("MongoDB Atlas connected successfully!");

//     app.listen(PORT, () => {
//       console.log(`Server running on port ${PORT}`);
//     });
//   })
//   .catch((error) => {
//     console.error("MongoDB connection failed:", error.message);
//     process.exit(1);
//   });
