const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./router/authRouter");
const userRoutes=require("./router/userRoutes");
const AdminRoutes = require("./router/adminRoute");
dotenv.config();

connectDB();
const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/user",userRoutes)
app.use("/api/admin",AdminRoutes)

app.get("/", (req, res) => {
  res.send("Server Running...");
});

const PORT = process.env.PORT || 500;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
