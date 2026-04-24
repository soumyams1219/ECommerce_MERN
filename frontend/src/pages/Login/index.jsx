import "./login.css";
import { useState, useContext } from "react";
import axios from "axios";
import { Input, Button, message } from "antd";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { toast } from "react-toastify";
import { BASE_URL } from "../../utils/api";

axios.defaults.withCredentials = true; //ensures refreshToken cookie is sent automatically

const Login = () => {
  const [data, setData] = useState({
    email: "",
    password: "",
  });
  //console.log(data);
  const navigate = useNavigate();
  const { setUser } = useContext(AuthContext); //access context setter

  const userInput = (e, name) => setData({ ...data, [name]: e.target.value });

  const onLogin = async () => {
    try {
      const res = await axios.post(`${BASE_URL}/auth/user-login`, data);
      //console.log("step 1",res.data);
      const { accessToken, user } = res.data;
      if (user) {
        //store access token in localStorage (short term)

        localStorage.setItem("accessToken", accessToken);
        localStorage.setItem("role", user.role);

        //console.log("step 2",user.role);
        //update context immediately
        setUser(user);
        //console.log(setUser);
        toast.success(res.data.message);

        if (user.role == "Admin") {
          navigate("/admin");
        } else if (user.role == "Seller") {
          navigate("/seller");
        } else if (user.role == "Customer") {
          navigate("/");
        } else {
          navigate("/pagenotfound");
        }
      } else {
        toast.error(res.data.message);
      }

      //message.success("Login successfull");
    } catch (error) {
      console.log("Login error:", error);
      //message.error("Login failed");
      toast.error(error);
    }
  };
  const onCancel = () => {
    setData({
      email: "",
      password: "",
    });
  };
  return (
    <>
      <div className="login">
        <h1>Login</h1>
        <div className="content">
          <p className="label">Email</p>
          <input
            type="text"
            className="input"
            placeholder="Email"
            onChange={(e) => userInput(e, "email")}
            value={data.email}
          />
        </div>
        <div className="content">
          <p className="label">Password</p>
          <input
            type="password"
            className="input"
            placeholder="Password"
            onChange={(e) => userInput(e, "password")}
            value={data.password}
          />
        </div>

        <div className="bottom">
          <button className="btn_submit" onClick={() => onLogin()}>
            Login
          </button>
          <button className="btn_submit" onClick={() => onCancel()}>
            Cancel
          </button>
        </div>
        <Link to="/signup">Create Account</Link>
      </div>
    </>
  );
};
export default Login;
