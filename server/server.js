const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

// load env variables
dotenv.config();

// connect to database
connectDB();

// initialize app
const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// routes
app.use("/api/forms", require("./routes/formRoutes"));

// test route
app.get("/", (req, res) => {
  res.send("API is running");
});

// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
