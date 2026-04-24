import express from "express";
import mongoose from "mongoose";
import userRouter from "./routes/userRoutes.js";
import authRouter from "./routes/authenticationRoutes.js";
import cookieParser from "cookie-parser";
import productRouter from "./routes/productRoutes.js";
import cartRouter from "./routes/cartRoutes.js";
import orderRouter from "./routes/orderRoutes.js";
import dotenv from "dotenv";
import cors from "cors";

const restServer = express();

dotenv.config();

const connectMongo = async () => {
  try {
    await mongoose.connect(process.env.MONGO);
    console.log("Connected to Database");
  } catch (error) {
    console.log(error);
  }
};
restServer.use(
  cors({
  origin:"http://localhost:5173",
  credentials:true,
}));
//restServer.use(cors());
restServer.use(express.json());
restServer.use(cookieParser());
restServer.use("/upload/images", express.static("upload/images"));

restServer.use("/user", userRouter);
restServer.use("/auth", authRouter);
restServer.use("/product",productRouter);
restServer.use("/cart",cartRouter);
restServer.use("/order",orderRouter);

restServer.listen(process.env.PORT, () => {
  connectMongo();
  console.log("Server is running successfully");
});
