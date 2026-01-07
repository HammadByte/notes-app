import express from 'express';
import cors from 'cors'
import dotenv from 'dotenv';
import rateLimit from "express-rate-limit";
import helmet from 'helmet';

import connectDB from './config/db.js';
import authRoutes from './modules/auth/auth.routes.js';
import notesRoutes from './modules/notes/notes.routes.js';
import adminRoutes from './modules/admin/admin.routes.js';
import { errorHandler } from "./middleware/error.middleware.js";
import { Server } from 'socket.io';




const app = express();
dotenv.config();
app.use(errorHandler);
// SECURITY HEADERS
app.use(helmet());

// CORS
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));

// RATE LIMITING
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 min
  max: 100, // 100 requests per IP
  message: "Too many requests, try again later",
});

app.use(limiter);

app.use(express.json());

connectDB();

app.use('/api/auth', authRoutes);
app.use('/api/notes', notesRoutes);

app.use('/api/admin', adminRoutes);

app.get('/', (req, res) => {
    res.send('API is running....');
});


const PORT = process.env.PORT || 4000;
const server = app.listen(PORT, ()=>{
    console.log(`Server is running on port ${PORT}`);
})

// SOCKET.IO SETUP
const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
  },
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("User disconnected");
  });
});

export { io };


export default app;
