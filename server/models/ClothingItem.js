import mongoose from "mongoose";

const clothingItemSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    name: { type: String, required: true, trim: true, maxlength: 80 },
    category: {
      type: String,
      enum: ["Top", "Bottom", "Dress", "Shoes", "Outerwear", "Accessory"],
      required: true,
    },
    color: { type: String, trim: true, default: "Not specified" },
    purchasePrice: { type: Number, min: 0, default: 0 },
    imageUrl: { type: String, default: "" },
    lastWornAt: { type: Date, default: null },
    wearCount: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true },
);

export default mongoose.model("ClothingItem", clothingItemSchema);
