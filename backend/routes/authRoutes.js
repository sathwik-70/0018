import { Router } from "express";
import { regcontroller, logincontroller} from "../controllers/auth.js";

const router = Router();

router.post("/register", regcontroller);
router.post("/login",logincontroller);

export default router;