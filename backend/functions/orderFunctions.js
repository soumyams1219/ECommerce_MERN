import orderModel from "../schema/orderSchema.js";
import mongoose from "mongoose";

//my orders - customer
export const getMyOrders = async(req,res)=>{
    try{
        const fetchOrders = await orderModel.find({userId:req.userId}).populate("items.productId").sort({orderDate: -1 });
       res.status(200).json({ data: fetchOrders, success: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//all orders - admin
export const getAllOrders = async(req,res)=>{
    try{
        const fetchOrders = await orderModel.find().populate("userId").sort({orderDate: -1 });
       res.status(200).json({ data: fetchOrders, success: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//seller orders
export const getSellerOrders = async(req,res)=>{
    try{
      const sellerId = req.userId;
      console.log("sellerID",sellerId);

         const fetchOrders = await orderModel.aggregate([
      { $unwind: "$items" },

      //Join Product
      {
        $lookup: {
          from: "products",
          localField: "items.productId",
          foreignField: "_id",
          as: "product",
        },
      },
      { $unwind: "$product" },

      //Filter by seller
      {
        $match: {
          "product.sellerId": new mongoose.Types.ObjectId(sellerId),
        },
      },

      //Join User (Customer)
      {
        $lookup: {
          from: "users",
          localField: "userId",
          foreignField: "_id",
          as: "user",
        },
      },
      { $unwind: "$user" },

      //Group back
      {
        $group: {
          _id: "$_id",
          items: {
            $push: {
              productId: "$items.productId",
              quantity: "$items.quantity",
              productName: "$product.productName",
              price: "$product.price",
              productImage: "$product.productImage",
            },
          },
          totalAmount: { $first: "$totalAmount" },
          status: { $first: "$status" },
          orderDate: { $first: "$orderDate" },

          //User details
          user: {
            $first: {
              username: "$user.username",
              email: "$user.email",
              contact: "$user.contact",
            },
          },
           product: {
            $first: {
              productName: "$product.productName",
              price: "$product.price",
              quantity:"$items.quantity",
            },
          },
        },
      },

      //Sort latest
      { $sort: { orderDate: -1 } },
    ]);
        console.log('orders are',fetchOrders);
       res.status(200).json({ data: fetchOrders, success: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
//update order status
export const updateOrderStatus = async(req,res)=>{
    try{
       const id = req.params.id;
       console.log('order id',id);
       let updateData = {...req.body,status:"Completed"};
        await orderModel.findByIdAndUpdate(id, updateData);
       res.status(200).json({ message: "Order completed", success: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};