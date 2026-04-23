import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  createGrievance,
  getAllGrievances,
  getGrievanceById,
  updateGrievance,
  deleteGrievance,
  searchGrievance,
} from "../controllers/grievanceController.js";

const router = express.Router();

router.post("/", authMiddleware, createGrievance);
router.get("/", authMiddleware, getAllGrievances);
router.get("/search", authMiddleware, searchGrievance);
router.get("/:id", authMiddleware, getGrievanceById);
router.put("/:id", authMiddleware, updateGrievance);
router.delete("/:id", authMiddleware, deleteGrievance);

export default router;