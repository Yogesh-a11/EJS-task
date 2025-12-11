import express from "express";
import { showLogin, loginUser, showRegister, registerUser } from "../Controllers/authController.js";

const router = express.Router();

router.get("/login", showLogin);
router.post("/login", loginUser);

router.get("/register", showRegister);
router.post("/register", registerUser);

export default router;
