import { Router } from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import ClothingItem from "../models/ClothingItem.js";
import WearLog from "../models/WearLog.js";

const router = Router();
const uploadDir = path.resolve("uploads");
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) =>
    cb(
      null,
      `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname).toLowerCase()}`,
    ),
});

const upload = multer({
  storage,
  limits: { fileSize: 3 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.mimetype)) {
      return cb(new Error("Only JPG, PNG and WEBP images are allowed."));
    }
    cb(null, true);
  },
});

router.get("/", async (req, res, next) => {
  try {
    const items = await ClothingItem.find({ userId: req.userId }).sort({
      createdAt: -1,
    });
    res.json(items);
  } catch (error) {
    next(error);
  }
});

router.post("/", upload.single("image"), async (req, res, next) => {
  try {
    const { name, category, color, purchasePrice } = req.body;
    if (!name?.trim() || !category)
      return res
        .status(400)
        .json({ message: "Name and category are required." });
    const price = Number(purchasePrice || 0);
    if (!Number.isFinite(price) || price < 0)
      return res
        .status(400)
        .json({
          message: "Purchase price must be a valid non-negative number.",
        });

    const item = await ClothingItem.create({
      userId: req.userId,
      name: name.trim(),
      category,
      color,
      purchasePrice: price,
      imageUrl: req.file ? `/uploads/${req.file.filename}` : "",
    });
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
});

router.put("/:id", upload.single("image"), async (req, res, next) => {
  try {
    const item = await ClothingItem.findOne({
      _id: req.params.id,
      userId: req.userId,
    });
    if (!item)
      return res.status(404).json({ message: "Clothing item not found." });
    const { name, category, color, purchasePrice } = req.body;
    if (name !== undefined && !name.trim())
      return res.status(400).json({ message: "Name cannot be empty." });
    if (name !== undefined) item.name = name.trim();
    if (category !== undefined) item.category = category;
    if (color !== undefined) item.color = color;
    if (purchasePrice !== undefined) {
      const price = Number(purchasePrice);
      if (!Number.isFinite(price) || price < 0)
        return res.status(400).json({ message: "Invalid purchase price." });
      item.purchasePrice = price;
    }
    if (req.file) item.imageUrl = `/uploads/${req.file.filename}`;
    await item.save();
    res.json(item);
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    const item = await ClothingItem.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    });
    if (!item)
      return res.status(404).json({ message: "Clothing item not found." });
    await WearLog.deleteMany({ clothingItemId: item._id, userId: req.userId });
    res.json({ message: "Clothing item deleted." });
  } catch (error) {
    next(error);
  }
});

router.post("/:id/wear", async (req, res, next) => {
  try {
    const item = await ClothingItem.findOne({
      _id: req.params.id,
      userId: req.userId,
    });
    if (!item)
      return res.status(404).json({ message: "Clothing item not found." });
    const wornAt = req.body.wornAt ? new Date(req.body.wornAt) : new Date();
    if (Number.isNaN(wornAt.getTime()))
      return res.status(400).json({ message: "Invalid wear date." });
    await WearLog.create({
      userId: req.userId,
      clothingItemId: item._id,
      wornAt,
    });
    item.wearCount += 1;
    item.lastWornAt = wornAt;
    await item.save();
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
});

export default router;
