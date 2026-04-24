import { useEffect, useState } from "react";
import axios from "axios";
import { NavLink, useNavigate } from "react-router-dom";
import { BASE_URL } from "../../utils/api";

const SellerOrders = () => {
  const [data, setData] = useState([]);
  const navigate = useNavigate();
  const fetchData = async () => {
    try {
      const token = localStorage.getItem("accessToken");
      const response = await axios.get(`${BASE_URL}/order/get-seller-orders`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      });
      console.log(response.data.data);
      setData(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  const changeStatus = async (id) => {
    try {
      //console.log(id);
      let token = localStorage.getItem("accessToken");
      //console.log(token);
      const res = await axios.put(
        `${BASE_URL}/order/update-order-status/${id}`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true,
        },
      );
      fetchData();
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <>
      <div className="container mt-3">
        <h2 style={{ marginTop: "20px" }}>Orders</h2>
        <p></p>
        {data.length == 0 ? (
          <p>No orders</p>
        ) : (
          <table className="table table-striped" border="1">
            <thead>
              <tr>
                <th>Sl No</th>
                <th>Order ID</th>
                <th>Order Date</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, index) => (
                <tr>
                  <td>{index + 1}</td>
                  <td>{item._id}</td>
                  <td>{new Date(item.orderDate).toLocaleString()}</td>
                  <td>
                    <p>{item.user.username}</p>
                    <p>{item.user.email}</p>
                    <p>{item.user.contact}</p>
                  </td>
                  <td>
                    <p>{item.product.productName}</p>
                    <p>${item.product.price}</p>
                    <p>{item.product.quantity}</p>
                  </td>
                  <td>${item.totalAmount}</td>
                  <td>
                    {item.status}{" "}
                    {item.status === "Pending" ? (
                      <span>
                        <button
                          className="btn btn-secondary"
                          onClick={() => changeStatus(item._id)}
                        >
                          Change Status
                        </button>
                      </span>
                    ) : (
                      ""
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
};

export default SellerOrders;
