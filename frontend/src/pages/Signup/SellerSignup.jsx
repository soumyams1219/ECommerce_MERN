import "./signup.css";
import { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { toast } from "react-toastify";
import { BASE_URL } from "../../utils/api";

const SellerSignup = () => {
  const [user, setUser] = useState({
    username: "",
    password: "",
    confirmpassword: "",
    email: "",
    contact: "",
    role: "Seller",
    shopName: "",
    gstNumber: "",
  });
  //console.log(user);
  const [errors, setErrors] = useState({});

  const onInputChange = (e, name) => {
    setUser({ ...user, [name]: e.target.value });
  };

  //validate
  const validate = () => {
    let err = {};

    if (!user.username) {
      err.username = "Username is required";
    }
    if (!user.email) {
      err.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(user.email)) {
      err.email = "Invalid email";
    }

    if (!user.password) {
      err.password = "Password is required";
    }
    if (!user.confirmpassword) {
      err.confirmpassword = "Confirm Password is required";
    }
    if (!user.contact) {
      err.contact = "Contact is required";
    }
    if (!user.shopName) {
      err.shopName = "Shop Name is required";
    }
    if (!user.gstNumber) {
      err.gstNumber = "GST Number is required";
    }

    return err;
  };
  const onButton = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    //console.log(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      //console.log("seller create error");
    } else {
      try {
        console.log("seller create");
        const response = await axios.post(`${BASE_URL}/user/user-create`, user);

        setUser({
          username: "",
          password: "",
          confirmpassword: "",
          email: "",
          contact: "",
          shopName: "",
          gstNumber: "",
        });
        //console.log('response',response.data.message);
        toast.success("Seller created successfully");
      } catch (error) {
        console.log(error);
        toast.error(error);
      }
    }
  };

  const onCancel = () => {
    setUser({
      username: "",
      password: "",
      confirmpassword: "",
      email: "",
      contact: "",
      shopName: "",
      gstNumber: "",
    });
  };
  return (
    <>
      <div className="seller">
        <h1>Signup</h1>
        <div className="content">
          <p className="label">
            Username<span style={{ color: "#CD001A" }}>*</span>
          </p>
          <input
            type="text"
            className={`input ${errors.username ? "is-invalid" : ""}`}
            placeholder="Username"
            onChange={(e) => onInputChange(e, "username")}
            value={user.username}
          />
          <div className="invalid-feedback">{errors.username}</div>
        </div>
        <div className="content">
          <p className="label">
            Email<span style={{ color: "#CD001A" }}>*</span>
          </p>
          <input
            type="text"
            className={`input ${errors.email ? "is-invalid" : ""}`}
            placeholder="Email"
            onChange={(e) => onInputChange(e, "email")}
            value={user.email}
          />
          <div className="invalid-feedback">{errors.email}</div>
        </div>
        <div className="content">
          <p className="label">
            Password<span style={{ color: "#CD001A" }}>*</span>
          </p>
          <input
            type="text"
            className={`input ${errors.password ? "is-invalid" : ""}`}
            placeholder="Password"
            onChange={(e) => onInputChange(e, "password")}
            value={user.password}
          />
          <div className="invalid-feedback">{errors.password}</div>
        </div>
        <div className="content">
          <p className="label">
            Confirm Password<span style={{ color: "#CD001A" }}>*</span>
          </p>
          <input
            type="text"
            className={`input ${errors.confirmpassword ? "is-invalid" : ""}`}
            placeholder="Confirm Password"
            onChange={(e) => onInputChange(e, "confirmpassword")}
            value={user.confirmpassword}
          />
          <div className="invalid-feedback">{errors.confirmpassword}</div>
        </div>
        <div className="content">
          <p className="label">
            Contact<span style={{ color: "#CD001A" }}>*</span>
          </p>
          <input
            type="text"
            className={`input ${errors.contact ? "is-invalid" : ""}`}
            placeholder="Contact"
            onChange={(e) => onInputChange(e, "contact")}
            value={user.contact}
          />
          <div className="invalid-feedback">{errors.contact}</div>
        </div>
        <div className="content">
          <p className="label">
            Shop Name<span style={{ color: "#CD001A" }}>*</span>
          </p>
          <input
            type="text"
            className={`input ${errors.shopName ? "is-invalid" : ""}`}
            placeholder="Shop Name"
            onChange={(e) => onInputChange(e, "shopName")}
            value={user.shopName}
          />
          <div className="invalid-feedback">{errors.shopName}</div>
        </div>
        <div className="content">
          <p className="label">
            GST Number<span style={{ color: "#CD001A" }}>*</span>
          </p>
          <input
            type="text"
            className={`input ${errors.gstNumber ? "is-invalid" : ""}`}
            placeholder="GST Number"
            onChange={(e) => onInputChange(e, "gstNumber")}
            value={user.gstNumber}
          />
          <div className="invalid-feedback">{errors.gstNumber}</div>
        </div>
        <div className="bottom">
          <button className="btn_submit" onClick={(e) => onButton(e)}>
            Create Account
          </button>
          <button className="btn_submit" onClick={() => onCancel()}>
            Cancel
          </button>
        </div>
        <Link to="/login">Login</Link>
      </div>
    </>
  );
};
export default SellerSignup;
