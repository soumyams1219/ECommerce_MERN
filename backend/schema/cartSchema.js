import { Schema, model } from "mongoose";

const cartSchema = Schema({
   userId: {
        type: Schema.Types.ObjectId,
        ref: "USER",
    },
  items:[
    {
        productId:{
            type: Schema.Types.ObjectId,
            ref: "PRODUCT",
        },
        quantity:{
            type:Number,
            default:1,
        },
    },
  ],
});
const cartModel = model("CART", cartSchema);

export default cartModel;