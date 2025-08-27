import express from "express";
import { create, listForFreelancer, sign, addContract } from "../controllers/contractController.js";
import { authenticate } from "../middleware/auth.js";

const router = express.Router();

// Authenticated client creates contract
router.post("/contracts/create", authenticate, create);

// Freelancer views their contracts
router.get("/contracts/my", authenticate, listForFreelancer);

// Freelancer signs contract
router.post("/contracts/:id/sign", authenticate, sign);

// Extra: open test endpoint (no auth, only for testing)
router.post("/contracts/test-create", addContract);

export default router;
