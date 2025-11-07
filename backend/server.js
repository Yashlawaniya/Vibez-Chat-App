
import { app, server } from "./socket/socket.js";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/auth.routes.js";
import userRoutes from "./routes/user.routes.js";
import messageRoutes from "./routes/message.routes.js";
import adminRoutes from "./routes/admin.routes.js";

import connectToMongoDB from "./db/connectToMongoDB.js";

const PORT = process.env.PORT || 5000;

dotenv.config();

app.use(cors({
    origin: "http://localhost:3000", 
    credentials: true 
}));
app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
	res.send("Hello World! Backend server taiyar hai.");
});

// ### ROUTES ###
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/admin", adminRoutes);

server.listen(PORT, () => {
	connectToMongoDB();
	console.log(`Server is running on port ${PORT}`);
});