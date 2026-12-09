import express from "express";
import helmet from "helmet";
import errorHandler from "./middleware/errorHandler.js";
import studentRouter from "./route/studentRouter.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import aiRouter from "./route/aiRouter.js";

const app = express();
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "https://pulsework-ai-snowy.vercel.app",
  process.env.CLIENT_URL,
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (
        !origin ||
        allowedOrigins.includes(origin) ||
        /^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(origin)
      ) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  }),
);
//read json data from request body
app.use(express.json());
app.use("/api/ai", aiRouter);
//read cookies
app.use(cookieParser());
//add security header
app.use(helmet());
app.use("/api/students", studentRouter);

//simple api route
app.get("/api/student", (req, res) => {
  res.json({
    message: "student api",
  });
});

app.get("/health",(req,res)=>{
  res.status(200).json({
    success:true,
    message:"backend is running"
  });
});

app.use(errorHandler);
export default app;
