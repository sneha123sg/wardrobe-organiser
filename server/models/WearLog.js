import mongoose from "mongoose";

const wearLogSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    clothingItemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ClothingItem",
      required: true,
    },
    wornAt: { type: Date, default: Date.now },
  },
  { timestamps: true },
);

export default mongoose.model("WearLog", wearLogSchema);
