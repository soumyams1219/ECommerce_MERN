import { Router } from "express";
import { userAuthorization } from "../middleware/userAuthorization.js";
import { getAllOrders, getMyOrders, getSellerOrders, updateOrderStatus } from "../functions/orderFunctions.js";

const router = Router();

router.get("/get-my-orders", userAuthorization(["Customer"]),getMyOrders);
router.get("/get-all-orders", userAuthorization(["Admin"]),getAllOrders);
router.get("/get-seller-orders", userAuthorization(["Seller"]),getSellerOrders);
router.put("/update-order-status/:id",userAuthorization(["Seller"]),updateOrderStatus);

export default router;