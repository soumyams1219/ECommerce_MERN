import { deleteProduct, getProductById, getProducts, getSellerProducts, productCreate, updateProduct } from "../functions/productFunctions.js";
import { Router } from "express";
import { userAuthorization } from "../middleware/userAuthorization.js";
import imageUpload from "../middleware/imageUpload.js";

const router = Router();

router.post("/product-create",userAuthorization(["Seller"]),imageUpload.array("productImage"),productCreate);
router.get("/get-product",getProducts);
router.get("/get-product-id/:id",getProductById);
router.put("/update-product/:id",userAuthorization(["Seller"]),imageUpload.array("productImage"),updateProduct);
router.delete("/delete-product/:id",userAuthorization(["Admin","Seller"]),deleteProduct);
router.get("/get-seller-product",userAuthorization(["Seller"]),getSellerProducts);

export default router;