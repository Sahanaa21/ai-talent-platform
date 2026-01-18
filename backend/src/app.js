const express = require("express");
const cors = require("cors");

const userRoutes = require("./routes/userRoutes");
const talentRoutes = require("./routes/talentRoutes");
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/talent", talentRoutes);
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "Server is running 🚀" });
});

module.exports = app;
