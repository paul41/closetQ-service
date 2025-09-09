import express from "express";
import userRoutes from "./routes/users.route";
const app = express();
app.use(express.json());
const PORT = 4001;

// console.log("Starting User Service...",userRoutes);

// Mount routes
app.use("/users", userRoutes);

app.listen(PORT, () => {
  console.log(`👤 User Service running on port ${PORT}`);
});