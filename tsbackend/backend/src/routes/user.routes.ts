import { Router } from "express";
import { signupUser } from "../controllers/user.signup.controllers";
import { loginUser } from "../controllers/user.login.controllers";

const router = Router();

router.post("/signup", signupUser);
router.post("/",loginUser);

export default router;
