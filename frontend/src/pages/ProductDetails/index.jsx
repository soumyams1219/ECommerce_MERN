import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { AuthContext } from "../../context/AuthContext";
import Footer from "../../components/Footer";
import { toast } from "react-toastify";
import { BASE_URL } from "../../utils/api";

const ProductDetails = () => {
  const [product, setProduct] = useState({});
  const { user, fetchCart } = useContext(AuthContext);
  //console.log(product);
  const navigate = useNavigate();
  const { id } = useParams();
  const stock = product.availableStock ?? product.stock;

  const fetchOneProduct = async () => {
    try {
      //console.log(id);
      const response = await axios.get(
        `${BASE_URL}/product/get-product-id/${id}`,
      );
      //console.log(response.data.data);
      setProduct(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    fetchOneProduct();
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
        setProduct((prev) => ({
          ...prev,
          availableStock: res.data.availableStock,
        }));
        fetchCart();
        toast.success(res.data.message);
      } catch (error) {
        console.log("add to cart Error:", error);
        toast.error(error);
      }
    }
  };

  return (
    <>
      <Navbar />
      <div class="container my-5 border border-secondary rounded p-4">
        <div class="row">
          <div class="col-md-5">
            <div style={{ display: "flex", justifyContent: "center" }}>
              <img
                src={`${BASE_URL}/upload/images/${product.productImage?.[0]}`}
                width="400"
                height="200"
              />
            </div>
            <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
      {product.productImage?.map((img, index) => (
        <img
          key={index}
          src={`${BASE_URL}/upload/images/${img}`}
          alt="thumb"
          width="80"
          style={{ cursor: "pointer", border: "1px solid #ccc" }}
        />
      ))}
    </div>
          </div>

          <div class="col-md-7">
            <h3>{product.productName}</h3>
            <p>
              <strong>Category:</strong> {product.category}
            </p>
            <p>
              <strong>Price:</strong> ${product.price}{" "}
            </p>
            <p>
              <strong>Description:</strong> {product.description}
            </p>

            <div class="d-flex mt-4">
              {stock === 0 ? (
                <span className="text-danger fw-bold">Out of Stock</span>
              ) : stock === 1 ? (
                <span className="text-warning fw-bold">Only 1 left</span>
              ) : (
                <span className="text-success">In Stock</span>
              )}

              <button
                disabled={stock === 0}
                className="btn_navbar"
                onClick={() => addToCart(product._id)}
              >
                {stock === 0 ? "Out of Stock" : "Add to Cart"}
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ProductDetails;
