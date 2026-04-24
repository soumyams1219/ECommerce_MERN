import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../../utils/api";

const Profile = () => {
  const [data, setData] = useState({
    username: "",
    email: "",
    contact: "",
  });
  //console.log(data);
  const navigate = useNavigate();

  const userInput = (e, name) => {
    setData({ ...data, [name]: e.target.value });
  };

  //profile edit
  const profileEdit = async () => {
    try {
      let token = localStorage.getItem("accessToken");
      //console.log("token",token);
      const response = await axios.get(`${BASE_URL}/user/get-user-id`, {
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
  //update profile
  const profileUpdate = async (e) => {
    e.preventDefault();
    try {
      let token = localStorage.getItem("accessToken");
      //console.log("token",token);
      const response = await axios.put(`${BASE_URL}/user/user-update`, data, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      });
      //console.log(response.data);
      let role = localStorage.getItem("role");
      if (role === "Customer") {
        navigate("/customer/profile");
      } else {
        navigate("/seller/profile");
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    profileEdit();
  }, []);
  return (
    <>
      <div className="container mt-3">
        <h3>Edit Profile</h3>
        <p></p>

        <form onSubmit={profileUpdate}>
          <div className="mb-3 mt-3">
            <label for="username" className="form-label">
              UserName:
            </label>
            <input
              type="text"
              className="form-control"
              id="username"
              placeholder="Enter username"
              onChange={(e) => userInput(e, "name")}
              value={data.username}
              name="username"
            />
          </div>
          <div className="mb-3 mt-3">
            <label for="email" className="form-label">
              Email:
            </label>
            <input
              type="text"
              className="form-control"
              id="email"
              placeholder="Enter email"
              name="email"
              onChange={(e) => userInput(e, "email")}
              value={data.email}
            />
          </div>
          <div className="mb-3 mt-3">
            <label for="contact" className="form-label">
              Contact:
            </label>
            <input
              type="text"
              className="form-control"
              id="contact"
              placeholder="Enter contact"
              name="contact"
              onChange={(e) => userInput(e, "contact")}
              value={data.contact}
            />
          </div>
          <button type="submit" className="btn btn-secondary">
            Update
          </button>
        </form>
      </div>
    </>
  );
};

export default Profile;
