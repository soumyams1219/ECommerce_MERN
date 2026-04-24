import "./admin_style.css";
import { NavLink, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { useContext } from "react";

const AdminNavbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const Logout = () => {
    logout();
    navigate("/login");
  };
  return (
    <>
      <nav
        className="navbar navbar-expand-lg navbar-light"
        style={{ backgroundColor: "lightcyan" }}
      >
        <div className="container-fluid">
          <a className="navbar-brand" href="#"></a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div
            className="collapse navbar-collapse"
            id="navbarNav"
            style={{ paddingRight: "106px" }}
          >
            <ul className="navbar-nav ms-auto">
              <ul className="navbar-nav">
                <li className="nav-item">
                  <NavLink
                    to="/admin"
                    className="nav-link"
                    style={{ fontSize: "20px", fontWeight: "600" }}
                  >
                    Dashboard
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    to="/admin/users"
                    className="nav-link"
                    style={{ fontSize: "20px", fontWeight: "600" }}
                  >
                    All Users
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    to="/admin/products"
                    className="nav-link"
                    style={{ fontSize: "20px", fontWeight: "600" }}
                  >
                    All Products
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink
                    to="/admin/orders"
                    className="nav-link"
                    style={{ fontSize: "20px", fontWeight: "600" }}
                  >
                    All Orders
                  </NavLink>
                </li>
              </ul>
            </ul>
          </div>
        </div>
      </nav>
      <div className="navbar">
        <span className="welcome_text">Welcome, {user.username} </span>
        <button className="button" onClick={Logout}>
          Logout
        </button>
      </div>
    </>
  );
};

export default AdminNavbar;
