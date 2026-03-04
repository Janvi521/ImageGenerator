
import express from "express";
import { sendOtp, verifyOtp, setPassword } from "../controllers/UserController.js";

const router = express.Router();

router.post("/send-otp",sendOtp);
router.post("/verify-otp",verifyOtp);
router.post("/set-password",setPassword);

export default router;
