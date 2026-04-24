import { Schema,model } from "mongoose";

const productSchema = Schema({
    productName:String,
    description:String,
    category:String,
    productImage:[String],
    stock: {
      type: Number,
      default: 0,
    },
    price:Number,
    rating:Number,
    sellerId: {
        type: Schema.Types.ObjectId,
        ref: "USER",
    },
    addDate:{
    type:Date,
    default:Date.now,
  },
});
const productModel = model("PRODUCT",productSchema);

export default productModel;
