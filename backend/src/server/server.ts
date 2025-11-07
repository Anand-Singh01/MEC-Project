import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import { createServer } from "http";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: "*",
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization", "auth-token"],
    methods: ["GET", "HEAD", "PUT", "PATCH", "POST", "DELETE", "OPTIONS"],
  })
);

const httpServer = createServer(app);

const startServer = async () => {
  try {
    // await connectToDatabase();
    console.log("Connected to database.");
    
    httpServer.listen(PORT, async () => {
      console.log(`Http server listening on http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error(error);
  }
};

startServer();