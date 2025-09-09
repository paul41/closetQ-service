import express from "express";
import wishListRoutes from './routes/wishlist.routes';
import cors from 'cors';
import mongoose from "mongoose";
const app = express();
app.use(express.json());
// app.use(cors({
//   origin: 'http://localhost:5173', // or use '*' for development only
//   methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
//   allowedHeaders: ['Content-Type', 'Authorization']
// }));
const PORT = 4002;

// console.log("Starting User Service...",userRoutes);
let con = await mongoose.connect("mongodb+srv://cuskire537:mongo123-p@clusterp0.1ybru.mongodb.net/closetDB");
console.log("Connected to MongoDB:", con.connection.name);

// Mount routes
app.use("/", wishListRoutes);

app.listen(PORT, () => {
  console.log(`📝 Wishlist Service running on port ${PORT}`);
});