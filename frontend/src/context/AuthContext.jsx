import { createContext, useState, useEffect } from "react";
import axios from "axios";
import { message } from "antd";
import { BASE_URL } from "../utils/api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); //user info
  const [loading, setLoading] = useState(true);
  const [cartData, setCartData] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [query, setQuery] = useState("");
  const [products, setProducts] = useState([]);

  //console.log("searchContext query:", query);

  //console.log("AuthContext user:", user);
  //console.log("AuthContext loading:", loading);

  //console.log("auth context",user);
  //Refresh access token using backend cookie
  const refreshAccessToken = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/auth/refresh`, {
        withCredentials: true,
      });
      const { accessToken, user } = res.data;

      localStorage.setItem("accessToken", accessToken);

      if (user) {
        setUser(user);
      }

      return accessToken;
    } catch (error) {
      console.log("Token refresh failed:", error);
      logout();
      //return null;
    }
  };
  //Get Logged In User (if token exists)
  const fetchUser = async () => {
    try {
      let token = localStorage.getItem("accessToken");
      if (!token) {
        token = await refreshAccessToken();
        //setLoading(false);
        //return;
      }

      const res = await axios.get(`${BASE_URL}/user/get-user-id`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      });

      setUser(res.data.data);
    } catch (error) {
      console.log("Error fetching user:", error);

      /*const newToken = await refreshAccessToken();
      if (!newToken) {
      setUser(null);
    }*/
      if (error.response?.status === 401 || error.response?.status === 403) {
        refreshAccessToken();
      }
    } finally {
      setLoading(false);
    }
  };
  //Logout
  const logout = async () => {
    try {
      await axios.post(
        `${BASE_URL}/auth/user-logout`,
        {},
        { withCredentials: true },
      );
      localStorage.removeItem("accessToken");
      localStorage.removeItem("role");
      setUser(null);
      //message.success("Logged out successfully");
    } catch (error) {
      console.log("Logout error:", error);
      message.error("Logout failed");
    }
  };
  //get cart
  const fetchCart = async () => {
    try {
      const token = localStorage.getItem("accessToken");
      const response = await axios.get(`${BASE_URL}/cart/get-cart`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        withCredentials: true,
      });

      if (response.data.data) {
        //console.log(response.data.data);
        setCartData(response.data.data);
        let totalItems = 0;

        for (let item of response.data.data.items) {
          totalItems += item.quantity;
        }
        //console.log("count", totalItems);
        setCartCount(totalItems);
      } else {
        setCartData([]);
        setCartCount(0);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const fetchProducts = async () => {
    //console.log(query);
    try {
      if (query) {
        const response = await axios.get(
          `${BASE_URL}/product/get-product?search=${query}`,
        );
        //console.log(response.data.data);
        setProducts(response.data.data);
      } else {
        const response = await axios.get(`${BASE_URL}/product/get-product`);
        //console.log(response.data.data);
        setProducts(response.data.data);
      }
      /*const response = await axios.get("http://localhost:9000/product/get-product");
        console.log(response.data.data);
        setProducts(response.data.data);*/
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchUser();
    fetchCart();
    fetchProducts();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        logout,
        setUser,
        refreshAccessToken,
        cartCount,
        setCartCount,
        fetchCart,
        cartData,
        setCartData,
        query,
        setQuery,
        fetchProducts,
        products,
        setProducts,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
