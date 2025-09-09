import mongoose, { Schema, Document, Model } from "mongoose";
export interface IWishlistItem extends Document {
  itemId: string;
  itemName?: string;
  itemImgUrl?: string;
  addedAt: Date;
}

// 2. Define Mongoose schema
const WishlistSchema: Schema<IWishlistItem> = new Schema({
  itemId: { type: String, required: true },
  itemName: { type: String },
  itemImgUrl: { type: String },
  addedAt: { type: Date, default: Date.now },
});

// 3. Create Mongoose model
export const WishlistModel: Model<IWishlistItem> =
  mongoose.models.Wishlist || mongoose.model<IWishlistItem>("Wishlist", WishlistSchema);

export const WishlistService = {
  // Get all wishlist items
  getAll: async (): Promise<IWishlistItem[]> => {
    return WishlistModel.find().sort({ addedAt: -1 }).exec();
  },

  // Get a single wishlist item by MongoDB _id
  getWishItemById: async (id: string): Promise<IWishlistItem | null> => {
    return WishlistModel.findById(id).exec();
  },

  // Add a new item
  add: async (itemId: string, itemName?: string, itemImgUrl?: string): Promise<IWishlistItem> => {
    console.log("Adding item to wishlist in DB:", itemId, itemName, itemImgUrl);
    
    const newItem = new WishlistModel({
      itemId,
    //   itemName,
    //   itemImgUrl,
    });
    //return
    let cc  = await newItem.save();
    console.log("New item saved:", cc);
    return cc;
  },
// let wishListItem:WishlistItem[] = [
//     { id: 1, itemId: "12345", itemName: "Sample Item", itemImgUrl: "http://example.com/image.jpg", addedAt: new Date() }
// ];
// export const WishlistModel = {
//     getAll: (): WishlistItem[] => wishListItem,
//     getWishItemById:(id:number): WishlistItem | undefined => wishListItem.find(item=>item.id===id),
//     add: (itemId: string): WishlistItem => {
//         const newItem: WishlistItem = { id: Date.now(), itemId, addedAt: new Date() };
//         wishListItem.push(newItem);
//         return newItem;
//     },
};