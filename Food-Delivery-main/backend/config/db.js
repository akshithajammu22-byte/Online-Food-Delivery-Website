import mongoose from "mongoose";

export let isConnected = false;

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("DB Connected Successfully");
    isConnected = true;
  } catch (error) {
    console.error("DB Connection Error: ", error.message);
    isConnected = false;
  }
};
