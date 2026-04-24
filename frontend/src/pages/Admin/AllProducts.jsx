import { useEffect, useState } from "react";
import axios from "axios";
import { NavLink, useNavigate } from "react-router-dom";
import { BASE_URL } from "../../utils/api";

const AllProducts = () => {
  const [data, setData] = useState([]);
  const navigate = useNavigate();
  const fetchData = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/product/get-product`);
      //console.log(response.data.data);
      setData(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  //delete product
  const deleteProduct = async (id) => {
    try {
      let result = confirm("Are you sure want to delete?");
      if (result) {
        let token = localStorage.getItem("accessToken");
        //console.log("token",token);
        const res = await axios.delete(
          `http://localhost:9000/product/delete-product/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            withCredentials: true,
          },
        );
        fetchData();
        navigate("/admin/products");
      }
    } catch (error) {
      console.log("Delete Error:", error);
    }
  };
  return (
    <>
      <div className="container mt-3">
        <h2 style={{ marginTop: "20px" }}>All Products</h2>
        <p></p>
        <table className="table table-striped" border="1">
          <thead>
            <tr>
              <th>Sl No</th>
              <th>Product Name</th>
              <th>Category</th>
              <th>Description</th>
              <th>Price</th>
              <th>Seller Name</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr>
                <td>{index + 1}</td>
                <td>{item.name}</td>
                <td>{item.category}</td>
                <td>{item.description}</td>
                <td>{item.price}</td>
                <td>{item.sellerId?.username}</td>
                <td>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => deleteProduct(item._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default AllProducts;
