import { useEffect, useState } from "react";
import axios from "axios";
import { NavLink, useNavigate } from "react-router-dom";
import { BASE_URL } from "../../utils/api";

const AllOrders = () => {
  const [data, setData] = useState([]);
  const navigate = useNavigate();
  const fetchData = async () => {
    try {
      const token = localStorage.getItem("accessToken");
      const response = await axios.get(`${BASE_URL}/order/get-all-orders`, {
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
    fetchData();
  }, []);

  return (
    <>
      <div className="container mt-3">
        <h2 style={{ marginTop: "20px" }}>All Orders</h2>
        <p></p>
        {data.length == 0 ? (
          <p>No orders</p>
        ) : (
          <table className="table table-striped" border="1">
            <thead>
              <tr>
                <th>Sl No</th>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Total Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, index) => (
                <tr>
                  <td>{index + 1}</td>
                  <td>{item._id}</td>
                  <td>
                    <p>{item.userId?.username}</p>
                    <p>{item.userId?.email}</p>
                    <p>{item.userId?.contact}</p>
                  </td>
                  <td>${item.totalAmount}</td>
                  <td>{item.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
};

export default AllOrders;
