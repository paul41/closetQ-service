import { Request, Response } from "express";
import { WishlistService } from "../models/wishlist.models";

export const getWishlist = (req: Request, res: Response) => {
  res.json(WishlistService.getAll());
};

export const addToWishlist = (req: Request, res: Response) => {
  const { itemId } = req.body;
  console.log("Adding to wishlist:", req.body);
  
  if (!itemId) return res.status(400).json({ message: "Item ID required" });

  const newItem = WishlistService.add(itemId);
  res.status(201).json(newItem);
};