import { Schema, model, now } from "mongoose";

const orderSchema = Schema({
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
  totalAmount: Number,
  status: {
    type: String,
    default: "Pending",
  },
  orderDate: {
    type:Date,
    default:Date.now,
  },
});
const orderModel = model("ORDER", orderSchema);

export default orderModel;