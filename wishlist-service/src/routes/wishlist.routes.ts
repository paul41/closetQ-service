import { Router } from "express";
import { getWishlist,addToWishlist } from "../controllers/wishlist.controller";
const router = Router();
console.log("Setting up wishlist routes...");

router.get("/", getWishlist);
router.post("/add",addToWishlist);

export default router;
