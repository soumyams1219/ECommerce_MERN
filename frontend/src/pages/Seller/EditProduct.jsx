import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { BASE_URL } from "../../utils/api";

const EditProduct = () => {
  const [editData, setEditData] = useState({
    productName: "",
    description: "",
    category: "",
    stock: "",
    price: "",
  });
  const [oldImages, setOldImages] = useState([]);
  const [newImages, setNewImages] = useState([]);
  //console.log(data);
  const navigate = useNavigate();
  const { id } = useParams();

  const productInput = (e, name) => {
    if (name === "productImage") {
      let allimages = [];
      for (let i = 0; i < e.target.files.length; i++) {
        allimages.push(e.target.files[i]);
      }
      setNewImages(allimages);
    } else {
      setEditData({ ...editData, [name]: e.target.value });
    }
  };
  const productEdit = async () => {
    try {
      //console.log(id);
      const response = await axios.get(
        `${BASE_URL}/product/get-product-id/${id}`,
      );
      //console.log(response.data.data);
      setEditData(response.data.data);
      setOldImages(response.data.data.productImage || []);
    } catch (error) {
      console.log(error);
    }
  };
  const productUpdate = async (e) => {
    e.preventDefault();
    //console.log("data");

    try {
      let token = localStorage.getItem("accessToken");
      //console.log("token",token);
      const formData = new FormData();

      formData.append("productName", editData.productName);
      formData.append("description", editData.description);
      formData.append("category", editData.category);
      formData.append("stock", editData.stock);
      formData.append("price", editData.price);
      formData.append("oldImages", JSON.stringify(oldImages));

      newImages.forEach((file) => {
        formData.append("productImage", file);
      });

      //console.log(editData.productImage);

      const res = await axios.put(
        `${BASE_URL}/product/update-product/${id}`,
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
      console.log("Update Error:", error);
      toast.error(error);
    }
  };
  const onCancel = () => {
    setEditData({
      productName: "",
      description: "",
      category: "",
      stock: "",
      price: "",
    });
    setOldImages([]);
    setNewImages([]);
  };
  useEffect(() => {
    productEdit();
  }, []);
  return (
    <>
      <div className="container mt-3">
        <h3>Edit Product</h3>

        <p></p>

        <form onSubmit={productUpdate}>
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
              value={editData.productName}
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
              value={editData.description}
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
              value={editData.category}
            />
          </div>
          <div className="mb-3 mt-3">
            <label for="image" className="form-label">
              Image:
            </label>
            <input
              type="file"
              className="form-control"
              multiple
              id="productImage"
              name="productImage"
              onChange={(e) => productInput(e, "productImage")}
            />
            <p>
              {oldImages.map((img, index) => (
                <img
                  key={index}
                  src={`http://localhost:9000/upload/images/${img}`}
                  width="80"
                  style={{ margin: "5px" }}
                />
              ))}
            </p>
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
              value={editData.stock}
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
              value={editData.price}
            />
          </div>

          <button type="submit" className="btn btn-secondary">
            Update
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

export default EditProduct;
