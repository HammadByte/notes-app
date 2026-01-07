import express from "express";
import { getDashboardStats } from "./admin.controller.js";
import { protect } from "../auth/auth.middleware.js";
import { authorize } from "../../middleware/role.middleware.js";

const router = express.Router();

router.get("/dashboard", protect, authorize("admin"), getDashboardStats);

export default router;
