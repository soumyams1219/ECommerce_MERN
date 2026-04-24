import { useEffect, useState } from "react";
import axios from "axios";
import { NavLink, useNavigate } from "react-router-dom";
import { BASE_URL } from "../../utils/api";

const AllUsers = () => {
  const [data, setData] = useState([]);
  const navigate = useNavigate();
  const fetchData = async () => {
    try {
      const token = localStorage.getItem("accessToken");
      const response = await axios.get(`${BASE_URL}/user/get-user`, {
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

  //delete product
  const deleteUser = async (id) => {
    try {
      let result = confirm("Are you sure want to delete?");
      if (result) {
        let token = localStorage.getItem("accessToken");
        //console.log("token",token);
        const res = await axios.delete(
          `http://localhost:9000/user/user-delete/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            withCredentials: true,
          },
        );
        fetchData();
        navigate("/admin/users");
      }
    } catch (error) {
      console.log("Delete Error:", error);
    }
  };
  return (
    <>
      <div className="container mt-3">
        <h2 style={{ marginTop: "20px" }}>All Users</h2>
        <p></p>
        <table className="table table-striped" border="1">
          <thead>
            <tr>
              <th>Sl No</th>
              <th>UserName</th>
              <th>Email</th>
              <th>Contact</th>
              <th>Role</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, index) => (
              <tr>
                <td>{index + 1}</td>
                <td>{item.username}</td>
                <td>{item.email}</td>
                <td>{item.contact}</td>
                <td>{item.role}</td>
                <td>
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => deleteUser(item._id)}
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

export default AllUsers;
