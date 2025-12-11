import express from "express";
import { showJobForm, applyJob } from "../Controllers/jobController.js";
import { auth } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/apply", auth, showJobForm);
router.post("/apply", auth, applyJob);

export default router;
