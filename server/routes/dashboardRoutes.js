import { Router } from "express";
import ClothingItem from "../models/ClothingItem.js";
const router = Router();

router.get("/summary", async (req, res, next) => {
  try {
    const items = await ClothingItem.find({ userId: req.userId });
    const totalWears = items.reduce((s, i) => s + i.wearCount, 0);
    const totalSpend = items.reduce((s, i) => s + i.purchasePrice, 0);
    res.json({
      totalItems: items.length,
      totalWears,
    });
  } catch (error) {
    next(error);
  }
});
export default router;
