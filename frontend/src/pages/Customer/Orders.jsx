import "./customer_style.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { BASE_URL } from "../../utils/api";

const Orders = () => {
  const [data, setData] = useState([]);
  const navigate = useNavigate();

  //get cart
  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("accessToken");
      const response = await axios.get(`${BASE_URL}/order/get-my-orders`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      });
      //console.log(response.data.data);
      setData(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <>
      <div className="container mt-4">
        <h2 className="mb-4">Orders Listing</h2>
        <div className="table-responsive">
          {data.length == 0 ? (
            <p>No orders</p>
          ) : (
            <table className="table table-bordered table-hover align-middle">
              <thead className="table-secondary">
                <tr>
                  <th>Sl No</th>
                  <th>Order Date</th>
                  <th>Total Amount</th>
                  <th>Status</th>
                  <th>Product Items</th>
                </tr>
              </thead>
              <tbody>
                {data.map((order, index) => (
                  <tr key={order._id}>
                    <td>{index + 1}</td>
                    <td>{new Date(order.orderDate).toLocaleString()}</td>
                    <td>${order.totalAmount}</td>
                    <td>{order.status}</td>
                    <td>
                      {order.items.map((item) => (
                        <>
                          <div className="order-items">
                            <p>
                              <strong>Name:</strong> {item.productId.name}
                            </p>
                            <p>
                              {" "}
                              <strong>Price:</strong> ${item.productId.price}
                            </p>
                            <p>
                              {" "}
                              <strong>Quantity:</strong> {item.quantity}
                            </p>
                          </div>
                        </>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
};

export default Orders;
