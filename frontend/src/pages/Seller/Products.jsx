import { useEffect, useState } from "react";
import axios from "axios";
import { NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { BASE_URL } from "../../utils/api";

const Products = () => {
  const [data, setData] = useState([]);
  const navigate = useNavigate();
  const fetchData = async () => {
    try {
      const token = localStorage.getItem("accessToken");
      const response = await axios.get(
        `${BASE_URL}/product/get-seller-product`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true,
        },
      );
      //console.log(response.data.data);
      setData(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchData();
  }, []);

  //edit product
  const editProduct = (id) => {
    try {
      //console.log(id);
      navigate(`/seller/edit-product/${id}`);
    } catch (error) {
      console.log(error);
    }
  };

  //delete product
  const deleteProduct = async (id) => {
    try {
      let result = confirm("Are you sure want to delete?");
      if (result) {
        let token = localStorage.getItem("accessToken");
        //console.log("token",token);
        const res = await axios.delete(
          `${BASE_URL}/product/delete-product/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            withCredentials: true,
          },
        );
        toast.success(res.data.message);
        fetchData();
        navigate("/seller/products");
      }
    } catch (error) {
      console.log("Delete Error:", error);
      toast.error(error);
    }
  };
  return (
    <>
      <div className="container mt-3">
        <button
          type="button"
          className="btn btn-secondary"
          style={{ marginBottom: "14px" }}
        >
          <NavLink
            to="/seller/add-product"
            className="nav-link"
            style={{ fontSize: "20px", padding: "5px", width: "150px" }}
          >
            Add Product
          </NavLink>
        </button>
        {data.length === 0 ? (
          <h4>No products</h4>
        ) : (
          <>
            <h2 style={{ marginTop: "20px" }}>Products</h2>
            <p></p>
            <table className="table table-striped" border="1">
              <thead>
                <tr>
                  <th>Sl No</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Description</th>
                  <th>Price</th>
                  <th>Edit</th>
                  <th>Delete</th>
                </tr>
              </thead>
              <tbody>
                {data.map((item, index) => (
                  <tr>
                    <td>{index + 1}</td>
                    <td>{item.productName}</td>
                    <td>{item.category}</td>
                    <td>{item.description}</td>
                    <td>${item.price}</td>
                    <td>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => editProduct(item._id)}
                      >
                        Edit
                      </button>
                    </td>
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
          </>
        )}
      </div>
    </>
  );
};

export default Products;
