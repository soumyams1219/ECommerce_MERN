import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { BASE_URL } from "../../utils/api";

const AddProduct = () => {
  const [data, setData] = useState({
    productName: "",
    description: "",
    category: "",
    productImage: [],
    stock: "",
    price: "",
  });
  //console.log(data);
  const navigate = useNavigate();

  const productInput = (e, name) => {
    if (name === "productImage") {
      let allimages = [];
      for (let i = 0; i < e.target.files.length; i++) {
        allimages.push(e.target.files[i]);
      }
      setData({ ...data, [name]: allimages });
    } else {
      setData({ ...data, [name]: e.target.value });
    }
  };

  const productAdd = async (e) => {
    e.preventDefault();
    //console.log(data.productImage);
    //console.log("data");

    try {
      let token = localStorage.getItem("accessToken");
      //console.log("token",token);
      const formData = new FormData();

      formData.append("productName", data.productName);
      formData.append("description", data.description);
      formData.append("category", data.category);
      formData.append("stock", data.stock);
      formData.append("price", data.price);
      console.log(data.productImage);
      data.productImage.forEach((file) => {
        formData.append("productImage", file);
      });

      const res = await axios.post(
        `${BASE_URL}/product/product-create`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true,
        },
      );
      toast.success(res.data.message);
      navigate("/seller/products");
    } catch (error) {
      console.log("add Error:", error);
      toast.error(error);
    }
  };
  const onCancel = () => {
    setData({
      productName: "",
      description: "",
      category: "",
      productImage: [],
      stock: "",
      price: "",
    });
  };

  return (
    <>
      <div className="container mt-3">
        <h3>Add Product</h3>
        <p></p>

        <form onSubmit={productAdd}>
          <div className="mb-3 mt-3">
            <label for="name" className="form-label">
              Name:
            </label>
            <input
              type="text"
              className="form-control"
              id="productName"
              placeholder="Enter product name"
              onChange={(e) => productInput(e, "productName")}
              value={data.productName}
              name="productName"
            />
          </div>
          <div className="mb-3 mt-3">
            <label for="description" className="form-label">
              Description:
            </label>
            <textarea
              className="form-control"
              rows="5"
              id="description"
              name="description"
              onChange={(e) => productInput(e, "description")}
            ></textarea>
          </div>
          <div className="mb-3 mt-3">
            <label for="category" className="form-label">
              Category:
            </label>
            <input
              type="text"
              className="form-control"
              id="category"
              placeholder="Enter product category"
              name="category"
              onChange={(e) => productInput(e, "category")}
              value={data.category}
            />
          </div>
          <div className="mb-3 mt-3">
            <label for="image" className="form-label">
              Image:
            </label>
            <input
              type="file"
              multiple="multiple"
              className="form-control"
              id="productImage"
              name="productImage"
              onChange={(e) => productInput(e, "productImage")}
            />
          </div>
          <div className="mb-3 mt-3">
            <label for="stock" className="form-label">
              Stock:
            </label>
            <input
              type="text"
              className="form-control"
              id="stock"
              placeholder="Enter product stock"
              name="stock"
              onChange={(e) => productInput(e, "stock")}
              value={data.stock}
            />
          </div>
          <div className="mb-3 mt-3">
            <label for="price" className="form-label">
              Price:
            </label>
            <input
              type="text"
              className="form-control"
              id="price"
              placeholder="Enter product price"
              name="price"
              onChange={(e) => productInput(e, "price")}
              value={data.price}
            />
          </div>

          <button type="submit" className="btn btn-secondary">
            Add
          </button>

          <button
            className="btn btn-secondary"
            onClick={() => onCancel()}
            style={{ marginLeft: "20px" }}
          >
            Cancel
          </button>
        </form>
      </div>
    </>
  );
};

export default AddProduct;
