import "./navbar.css";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import { useContext, useState } from "react";

const Navbar = () => {
  //const [query, setQuery] = useState("");
  const { user, logout, cartCount, query, setQuery, fetchProducts } =
    useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  //console.log('cartcount',cartCount);
  //logout
  const userLogout = () => {
    logout();
    navigate("/login");
  };

  //search
  const searchData = () => {
    //console.log('search',query);
    fetchProducts();
    navigate("/");
  };
  return (
    <>
      <div className="px-3 py-2 bg-dark text-white">
        <div className="container">
          <div className="d-flex flex-wrap align-items-center justify-content-center justify-content-lg-end">
            {/*{location.pathname==='/'?*/}

            <div
              className="col-12 col-lg-auto mb-2 mb-lg-0 me-lg-auto"
              style={{ width: "500px", display: "flex" }}
            >
              <input
                type="text"
                className="form-control"
                placeholder="Search..."
                aria-label="Search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button className="btn_navbar" onClick={searchData}>
                Search
              </button>
            </div>
            {/*}:""}*/}

            <ul className="nav col-12 col-lg-auto my-2 justify-content-center my-md-0 text-small">
              {/*<li>
              <NavLink to="/" className="nav-link text-white">
                
                Home
              </NavLink>
            </li>*/}
              <li>
                <NavLink to="/" className="nav-link text-white">
                  <h5>Products</h5>
                </NavLink>
              </li>
              {user ? (
                <>
                  <li>
                    <NavLink
                      to="/customer/profile"
                      className="nav-link text-white"
                    >
                      My Account
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/customer/cart"
                      className="nav-link text-white"
                    >
                      Cart({cartCount})
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/customer/orders"
                      className="nav-link text-white"
                    >
                      Orders
                    </NavLink>
                  </li>
                </>
              ) : (
                ""
              )}
            </ul>
          </div>
        </div>
      </div>
      <div className="px-3 py-2 border-bottom mb-3">
        <div className="container">
          <div
            className="text-end"
            style={{ display: "flex", justifyContent: "flex-end" }}
          >
            {!user ? (
              <>
                <NavLink to="/login">
                  <button type="button" className="btn_navbar">
                    Login
                  </button>
                </NavLink>
                <NavLink to="/signup">
                  <button type="button" className="btn_navbar">
                    Signup
                  </button>
                </NavLink>
                <NavLink to="/seller-signup">
                  <button type="button" className="btn_navbar">
                    Become a Seller
                  </button>
                </NavLink>
              </>
            ) : (
              <>
                <div className="">
                  <span className="welcome_text">
                    Welcome, {user.username}{" "}
                  </span>
                  <button className="button" onClick={userLogout}>
                    Logout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
