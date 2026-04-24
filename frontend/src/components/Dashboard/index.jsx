import "./Dashboard.css";
import Navbar from "../../components/Navbar";
import { NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../../context/AuthContext";
import { toast } from "react-toastify";
import Footer from "../Footer";
import { BASE_URL } from "../../utils/api";

const Dashboard = () => {
  const [data, setData] = useState([]);
  const { user, fetchCart, products, fetchProducts, setProducts } =
    useContext(AuthContext);
  const navigate = useNavigate();

  /*const fetchData = async () => {
       
      try {
          const response = await axios.get("http://localhost:9000/product/get-product");
          console.log(response.data.data);
        setData(response.data.data);
        }catch (error) {
        console.log(error);
      }
    };*/

  useEffect(() => {
    //fetchData();
    fetchProducts();
  }, []);

  //add to cart
  const addToCart = async (productId) => {
    if (!user) {
      //console.log('addtocart',user);
      navigate("/login");
      return;
    } else {
      //console.log('addtocart',productId);
      try {
        let token = localStorage.getItem("accessToken");
        //console.log("token",token);
        if (!token) {
          navigate("/login");
          return;
        }
        //console.log('product',productId);

        const res = await axios.post(
          `${BASE_URL}/cart/add-to-cart`,
          {
            productId,
            quantity: 1,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            withCredentials: true,
          },
        );
        //console.log(res.data);
        //console.log('stock avail',res.data.availableStock);
        // update product stock locally
        setProducts((prev) =>
          prev.map((item) =>
            item._id === productId
              ? { ...item, availableStock: res.data.availableStock }
              : item,
          ),
        );
        fetchCart();
        toast.success(res.data.message);

        //navigate("/customer/cart");
      } catch (error) {
        console.log("add to cart Error:", error);
        toast.error(error);
      }
    }
  };

  return (
    <>
      <Navbar />
      <div className="container my-5">
        <h2 className="text-left mb-4">Products</h2>
        {products.length == 0 ? (
          <p>No products</p>
        ) : (
          <div className="row row-cols-1 row-cols-md-3 g-4">
            {products.map((item) => {
              const stock = item.availableStock ?? item.stock;
              return (
                <div className="col" key={item._id}>
                  <div className="card h-100">
                    <img
                      src={`${BASE_URL}/upload/images/${item.productImage[0]}`}
                      width="400"
                      height="200"
                    />
                    <div className="card-body text-center">
                      <h5 className="card-title">
                        <NavLink
                          to={`/product-details/${item._id}`}
                          className="nav-link"
                        >
                          <strong>{item.productName}</strong>
                        </NavLink>
                      </h5>
                      <p className="card-text">{item.category}</p>
                      <p className="card-text">{item.description}</p>
                      <p className="fw-bold">${item.price}</p>

                      {stock === 0 ? (
                        <span className="text-danger fw-bold">
                          Out of Stock
                        </span>
                      ) : stock === 1 ? (
                        <span className="text-warning fw-bold">
                          Only 1 left
                        </span>
                      ) : (
                        <span className="text-success">In Stock</span>
                      )}

                      <button
                        disabled={stock === 0}
                        className="btn_navbar"
                        onClick={() => addToCart(item._id)}
                      >
                        {stock === 0 ? "Out of Stock" : "Add to Cart"}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default Dashboard;
