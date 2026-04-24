import cartModel from "../schema/cartSchema.js";
import orderModel from "../schema/orderSchema.js";
import productModel from "../schema/productSchema.js";

//AddToCart
export const addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    const product = await productModel.findById(productId);

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    if (product.stock === 0) {
      return res.status(400).json({ message: "Out of stock" });
    }

    let cart = await cartModel.findOne({ userId: req.userId });

    let totalQty = quantity;

    if (!cart) {
      if (quantity > product.stock) {
        return res.status(400).json({
          message: `Only ${product.stock} items available`,
        });
      }

      cart = await cartModel.create({
        userId: req.userId,
        items: [{ productId, quantity }],
      });

    } else {
      const index = cart.items.findIndex(
        (item) => item.productId.toString() === productId
      );

      if (index > -1) {
        totalQty = cart.items[index].quantity + quantity;

        if (totalQty > product.stock) {
          return res.status(400).json({
            message: `Only ${product.stock} items available`,
          });
        }

        cart.items[index].quantity = totalQty;
      } else {
        if (quantity > product.stock) {
          return res.status(400).json({
            message: `Only ${product.stock} items available`,
          });
        }

        cart.items.push({ productId, quantity });
      }

      await cart.save();
    }

    
    const availableStock = product.stock - totalQty;

    res.status(200).json({
      message: "Added to cart successfully",
      success: true,
      availableStock,   
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//get cart
export const getCart = async (req, res) => {
  try {
    //console.log(req.userId);

    const fetchCart = await cartModel.findOne({ userId: req.userId }).populate("items.productId");

    //console.log("cart",fetchCart);
    res.status(200).json({ data: fetchCart, success: true });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//update cart
export const updateCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;
    console.log(productId);
    let cart = await cartModel.findOne({ userId: req.userId });

    console.log("cart", cart);

    if (!cart) {
      return res.status(404).json({ message: "Cart items not found" });
    }

    const itemvalue = cart.items.findIndex((item) => item.productId.toString() === productId,
    );

    cart.items[itemvalue].quantity = quantity;
    if (quantity <= 0) {
      cart.items.splice(itemvalue, 1);
    }

    await cart.save();

    res.json({ message: "Cart items updated", cart });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

//remove cart
export const removeCart = async (req, res) => {
  try {
    const { productId } = req.body;

    let cart = await cartModel.findOne({ userId: req.userId });
    console.log("cart", cart);

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    cart.items = cart.items.filter(
      (item) => item.productId.toString() !== productId,
    );
    console.log("after remove", cart);
    if (cart.items.length === 0) {
      await cartModel.deleteOne({ _id: cart._id });

      return res.json({
        message: "Cart is empty and removed",
      });
    }
    await cart.save();

    res.json({ message: "Cart Item removed", cart });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//get cart total price
export const getCartTotalValue = async (req, res) => {
  try {
    const cart = await cartModel.findOne({ userId: req.userId }).populate("items.productId");
    console.log("carttotal", cart);

    if (!cart || cart.items.length === 0) {
      return res.json({ total: 0 });
    }

    let total = 0;
    for (let i=0;i<cart.items.length;i++) {
      const item = cart.items[i];
      total = total+ item.productId.price*item.quantity;
    }
  console.log("total",total);
    res.json({ total });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//checkout-place order
export const checkout = async (req, res) => {
  try {
    
    const cart = await cartModel
      .findOne({ userId: req.userId })
      .populate("items.productId");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        message: "Cart is empty",
      });
    }

    let total = 0;

    
    for (let i = 0; i < cart.items.length; i++) {
      const item = cart.items[i];
      const product = item.productId;

     
      if (!product) {
        return res.status(404).json({
          message: "Product not found",
        });
      }

     
      if (product.stock === 0) {
        return res.status(400).json({
          message: `${product.productName} is out of stock`,
        });
      }

     
      if (product.stock < item.quantity) {
        return res.status(400).json({
          message: `Only ${product.stock} items available for ${product.productName}`,
        });
      }
    }

  
    for (let i = 0; i < cart.items.length; i++) {
      const item = cart.items[i];
      const product = item.productId;

      product.stock -= item.quantity;
      await product.save();

    
      total += product.price * item.quantity;
    }

    
    const order = await orderModel.create({
      userId: req.userId,
      items: cart.items,
      totalAmount: total,
      status: "Pending",
    });

    
    await cartModel.deleteOne({ _id: cart._id });

    res.status(200).json({
      message: "Order placed successfully",
      success: true,
      order,
    });

  } catch (error) {
    console.log("CHECKOUT ERROR:", error);
    res.status(500).json({
      message: error.message,
    });
  }
};
