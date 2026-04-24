import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { AuthContext } from "../../context/AuthContext";
import { BASE_URL } from "../../utils/api";

const Checkout = () => {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  //console.log("user",user);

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
  //get cart
  const getCartData = async () => {
    try {
      const token = localStorage.getItem("accessToken");
      const response = await axios.get(`${BASE_URL}/cart/get-cart`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      });
      //console.log(response.data.data);
      setCart(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };
  //place order
  const placeOrder = async () => {
    try {
      const token = localStorage.getItem("accessToken");

      const res = await axios.post(
        `${BASE_URL}/cart/checkout`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      //console.log(res.message);
      toast.success(res.data.message);
      navigate("/customer/orders");
    } catch (error) {
      console.log("Checkout error:", error);
      toast.error(error);
    }
  };
  useEffect(() => {
    getCartTotal();
    getCartData();
  }, []);
  return (
    <>
      <div className="container mt-5">
        <h2>Checkout</h2>
        <div className="card p-3 mb-3">
          <div className="row">
            <div className="col-md-7">
              <h4>Billing Details</h4>
              <p></p>
              <div className="mb-3">
                <label>
                  <strong>Name : </strong>
                </label>
                <span style={{ marginLeft: "16px" }}>{user.username}</span>
              </div>

              <div className="mb-3">
                <label>
                  <strong>Email : </strong>
                </label>
                <span style={{ marginLeft: "16px" }}>{user.email}</span>
              </div>

              <div className="mb-3">
                <label>
                  <strong>Contact : </strong>
                </label>
                <span style={{ marginLeft: "16px" }}>{user.contact}</span>
              </div>
            </div>

            <div className="col-md-5">
              <h4>Order Summary</h4>
              <ul className="list-group mb-3">
                {cart?.items?.map((item) => (
                  <li
                    key={item._id}
                    className="list-group-item d-flex justify-content-between"
                  >
                    <div>
                      <h6>{item.productId.productName}</h6>
                      <small>Qty: {item.quantity}</small>
                    </div>
                    <span>${item.productId.price}</span>
                  </li>
                ))}
              </ul>

              <div className="card p-3">
                <h5>Total: ${total}</h5>
              </div>
              <p></p>
              <button className="btn btn-success w-100" onClick={placeOrder}>
                Place Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Checkout;
