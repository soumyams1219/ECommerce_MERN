import {
  userCreate,
  getUser,
  getUserById,
  userUpdate,
  userDelete,
  getSellers,
} from "../functions/userFunctions.js";
import { Router } from "express";
import { userAuthorization } from "../middleware/userAuthorization.js";

const router = Router();

router.post("/user-create", userCreate);
router.get("/get-user", userAuthorization(["Admin"]),getUser);
router.get("/get-user-id", userAuthorization(["Customer","Seller","Admin"]),getUserById);
router.put("/user-update", userAuthorization(["Admin","Customer","Seller"]),userUpdate);
router.delete("/user-delete/:id", userAuthorization(["Admin"]),userDelete);
router.get("/get-sellers", userAuthorization(["Admin"]),getSellers);

export default router;
