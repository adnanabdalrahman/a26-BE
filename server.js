import express from "express";
import userRouter from "./routes/userRouter.js";
import postRouter from "./routes/postRouter.js";
import { Result } from "pg";
import cors from "cors";
import authRouter from "./routes/authRouter.js";

const app = express();
const port = process.env.PORT || 3000;

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
  }),
);

app.use(express.json());
app.use("/uploads", express.static("uploads"));
app.use("/users", userRouter);
app.use("/posts", postRouter);
app.use("/auth", authRouter);
app.use("/uploads", express.static("uploads"));
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
