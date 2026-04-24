
import { Router } from "express";
import { addToCart, checkout, getCart, getCartTotalValue, removeCart, updateCart } from "../functions/cartFunctions.js";
import { userAuthorization } from "../middleware/userAuthorization.js";

const router = Router();

router.post("/add-to-cart", userAuthorization(["Customer"]),addToCart);
router.get("/get-cart", userAuthorization(["Customer"]),getCart);
router.put("/update-cart", userAuthorization(["Customer"]),updateCart);
router.delete("/remove-cart", userAuthorization(["Customer"]),removeCart);
router.get("/get-cart-total", userAuthorization(["Customer"]),getCartTotalValue);
router.post("/checkout", userAuthorization(["Customer"]),checkout);

export default router;
