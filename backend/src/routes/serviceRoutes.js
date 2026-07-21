import express from "express";

import {
  getServices,
  addService,
  editService,
  removeService,
} from "../controllers/serviceController.js";

import { verifyAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public

router.get("/", getServices);

// Admin only

router.post("/", verifyAdmin, addService);

router.put("/:id", verifyAdmin, editService);

router.delete("/:id", verifyAdmin, removeService);

export default router;
