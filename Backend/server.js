import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import "dotenv/config";
import router from "./Routes/route.js";
import cors from "cors"


const app = express();
app.use(cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
const http = createServer(app);
const io = new Server(http, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"]
    }
});
io.use((s, next) => {
  try {
    jwt.verify(s.handshake.auth.token, process.env.JWT_SECRET);
    next();
  } catch {
    next(new Error("unauthorized"));
  }
});
app.set("io", io);
app.use(express.json());
app.use("/api", router);
http.listen(4000, () => console.log("Server is running on 4000"));
