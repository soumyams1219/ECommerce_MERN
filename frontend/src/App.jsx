import "./App.css";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "./components/Dashboard";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Profile from "./pages/Profile";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import SellerDashboard from "./pages/Seller/SellerDashboard";
import CustomerDashboard from "./pages/Customer/CustomerDashboard";
import PageNotFound from "./pages/PageNotFound";
import SellerProducts from "./pages/Seller/Products";
import AddProduct from "./pages/Seller/AddProduct";
import EditProduct from "./pages/Seller/EditProduct";
import AdminProducts from "./pages/Admin/AllProducts";
import AllUsers from "./pages/Admin/AllUsers";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Customer/Cart";
import Checkout from "./pages/Customer/Checkout";
import Orders from "./pages/Customer/Orders";
import AllOrders from "./pages/Admin/AllOrders";
import SellerOrders from "./pages/Seller/SellerOrders";
import SellerSignup from "./pages/Signup/SellerSignup";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <>
      <BrowserRouter>
        <ToastContainer />
        <AuthProvider>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/seller-signup" element={<SellerSignup />} />
            <Route path="/" element={<Dashboard />} />
            <Route path="/product-details/:id" element={<ProductDetails />} />
            <Route path="/pagenotfound" element={<PageNotFound />} />
            {/*Customer*/}

            <Route
              path="/customer"
              element={
                <ProtectedRoute>
                  <CustomerDashboard />
                </ProtectedRoute>
              }
            >
              <Route index element={<Dashboard />} />
              <Route path="/customer/profile" element={<Profile />} />
              <Route path="/customer/checkout" element={<Checkout />} />
              <Route path="/customer/cart" element={<Cart />} />
              <Route path="/customer/orders" element={<Orders />} />
            </Route>

            {/*Admin*/}

            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            >
              <Route index element={<Home />} />
              <Route path="/admin/products" element={<AdminProducts />} />
              <Route path="/admin/users" element={<AllUsers />} />
              <Route path="/admin/orders" element={<AllOrders />} />
            </Route>

            {/*Seller*/}

            <Route
              path="/seller"
              element={
                <ProtectedRoute>
                  <SellerDashboard />
                </ProtectedRoute>
              }
            >
              <Route index element={<Home />} />
              <Route path="/seller/profile" element={<Profile />} />
              <Route path="/seller/products" element={<SellerProducts />} />
              <Route path="/seller/add-product" element={<AddProduct />} />
              <Route
                path="/seller/edit-product/:id"
                element={<EditProduct />}
              />
              <Route path="/seller/orders" element={<SellerOrders />} />
            </Route>
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </>
  );
}

export default App;
