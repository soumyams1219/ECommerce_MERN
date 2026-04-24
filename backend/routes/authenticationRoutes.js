import { refreshAccessToken, userLogin, userLogout } from "../functions/authenticationFunction.js";
import { Router } from "express";

const router = Router();

router.post("/user-login", userLogin);
router.post("/user-logout", userLogout);
router.get("/refresh",refreshAccessToken);

export default router;
