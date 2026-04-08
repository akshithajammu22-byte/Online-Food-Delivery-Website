import foodModel from "../models/foodModel.js";
import userModel from "../models/userModel.js";
import fs from "fs";
import { isConnected } from "../config/db.js";
import { fileDB } from "../utils/fileDB.js";

// add food items

const addFood = async (req, res) => {
  let image_filename = `${req.file.filename}`;
  if (isConnected) {
    const food = new foodModel({
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      category: req.body.category,
      image: image_filename,
    });
    try {
      let userData = await userModel.findById(req.body.userId);
      if (userData && userData.role === "admin") {
        await food.save();
        res.json({ success: true, message: "Food Added" });
      } else {
        res.json({ success: false, message: "You are not admin" });
      }
    } catch (error) {
      console.log(error);
      res.json({ success: false, message: "Error" });
    }
  } else {
    // Local File DB Fallback
    try {
        let userData = fileDB.users.findById(req.body.userId);
        if (userData && userData.role === "admin") {
            const food = {
                name: req.body.name,
                description: req.body.description,
                price: req.body.price,
                category: req.body.category,
                image: image_filename,
            };
            fileDB.foods.save(food);
            res.json({ success: true, message: "Food Added (Local)" });
        } else {
            res.json({ success: false, message: "You are not admin" });
        }
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
  }
};

// all foods
const listFood = async (req, res) => {
  try {
    if (isConnected) {
      const foods = await foodModel.find({}).maxTimeMS(2000).catch(() => []);
      res.json({ success: true, data: foods });
    } else {
      const foods = fileDB.foods.find();
      res.json({ success: true, data: foods });
    }
  } catch (error) {
    console.log("Database timeout - proceeding with local data.");
    const foods = fileDB.foods.find();
    res.json({ success: true, data: foods });
  }
};

// remove food item
const removeFood = async (req, res) => {
  try {
    if (isConnected) {
      let userData = await userModel.findById(req.body.userId);
      if (userData && userData.role === "admin") {
        const food = await foodModel.findById(req.body.id);
        fs.unlink(`uploads/${food.image}`, () => {});
        await foodModel.findByIdAndDelete(req.body.id);
        res.json({ success: true, message: "Food Removed" });
      } else {
        res.json({ success: false, message: "You are not admin" });
      }
    } else {
      let userData = fileDB.users.findById(req.body.userId);
      if (userData && userData.role === "admin") {
        const food = fileDB.foods.findById(req.body.id);
        if (food) fs.unlink(`uploads/${food.image}`, () => {});
        fileDB.foods.findByIdAndDelete(req.body.id);
        res.json({ success: true, message: "Food Removed (Local)" });
      } else {
        res.json({ success: false, message: "You are not admin" });
      }
    }
  } catch (error) {
    console.log(error);
    res.json({ success: false, message: "Error" });
  }
};

export { addFood, listFood, removeFood };
