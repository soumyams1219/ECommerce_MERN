import Navbar from "../../components/Navbar";
import { NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";
import { BASE_URL } from "../../utils/api";

const Cart = () => {
  const [total, setTotal] = useState(0);
  const { user, fetchCart, cartData, setCartCount } = useContext(AuthContext);
  const navigate = useNavigate();

  //get cart
  /*const fetchData = async () => {
        try {
          const token = localStorage.getItem("accessToken");
          const response = await axios.get("http://localhost:9000/cart/get-cart",
          {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true,
        },
      );
          console.log(response.data.data);
           setData(response.data.data);
           
        } catch (error) {
          console.log(error);
        }
      };*/

  //update cart
  const updateQuantity = async (productId, quantity) => {
    try {
      //console.log(productId, quantity);

      const token = localStorage.getItem("accessToken");

      await axios.put(
        `${BASE_URL}/cart/update-cart`,
        {
          productId,
          quantity,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      fetchCart();
      getCartTotal();
    } catch (error) {
      console.log("Update error:", error);
    }
  };
  //remove cart
  const removeCart = async (productId) => {
    try {
      const token = localStorage.getItem("accessToken");

      await axios.delete(`${BASE_URL}/cart/remove-cart`, {
        data: { productId },
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchCart();
      //console.log('cartlength',cartData.length);

      //setCartCount(cartData.length);
      getCartTotal();
    } catch (error) {
      console.log("Remove error:", error);
    }
  };

  //get cart total
  const getCartTotal = async () => {
    try {
      const token = localStorage.getItem("accessToken");
      const response = await axios.get(`${BASE_URL}/cart/get-cart-total`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      });
      //console.log(response.data.total);
      setTotal(response.data.total);
    } catch (error) {
      console.log(error);
    }
  };
  //checkout
  const checkOut = () => {
    navigate("/customer/checkout");
  };
  useEffect(() => {
    fetchCart();
    getCartTotal();
  }, []);

  return (
    <>
      <div className="bg-light">
        <div className="container py-5">
          <h2 className="mb-4">My Cart</h2>

          {!cartData || !cartData.items ? (
            <p style={{ fontSize: "20px" }}>Cart is empty</p>
          ) : (
            <div className="row">
              <div className="col-lg-12">
                <table className="table table-striped" border="1">
                  <thead>
                    <tr>
                      <th>Sl No</th>
                      <th>Product</th>
                      <th>Price</th>
                      <th>Quantity</th>

                      <th>Remove</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartData?.items?.map((item, index) => (
                      <tr key={item._id}>
                        <td>{index + 1}</td>
                        <td>{item.productId.productName}</td>
                        <td>${item.productId.price}</td>

                        <td>
                          <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() =>
                              updateQuantity(
                                item.productId._id,
                                item.quantity - 1,
                              )
                            }
                          >
                            -
                          </button>{" "}
                          <span style={{ margin: "10px" }}>
                            {item.quantity}{" "}
                          </span>{" "}
                          <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() =>
                              updateQuantity(
                                item.productId._id,
                                item.quantity + 1,
                              )
                            }
                          >
                            +
                          </button>
                        </td>

                        <td>
                          <button
                            type="button"
                            className="btn btn-danger"
                            onClick={() => removeCart(item.productId._id)}
                          >
                            Remove
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="col-lg-8">
                <div className="card">
                  <div className="card-body">
                    <h5 className="card-title">Summary</h5>
                    <div className="d-flex justify-content-between">
                      <span>Subtotal</span>
                      <strong>${total}</strong>
                    </div>
                    {/*<div className="d-flex justify-content-between">
            <span>Shipping</span>
            <strong>$5.00</strong>
          </div>*/}
                    <hr />
                    <div className="d-flex justify-content-between">
                      <span>Total</span>
                      <strong>${total}</strong>
                    </div>
                    <button
                      className="btn btn-success"
                      style={{ float: "right", marginTop: "20px" }}
                      onClick={checkOut}
                    >
                      Proceed to Checkout
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Cart;
