import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/Database.js";
import authRoutes from "./routes/authRoutes.js";
import profileRouter from "./routes/profileRouter.js";
import cookieParser from "cookie-parser";

dotenv.config();
connectDB();

const app = express();

app.use(express.json());      
app.use(cookieParser());    

app.use("/", authRoutes);       
app.use("/", profileRouter);  
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
