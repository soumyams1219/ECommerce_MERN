import SellerNavbar from "../Seller/SellerNavbar";
import { Outlet } from 'react-router-dom';

const SellerDashboard = () => {
  return (
   <>
      <SellerNavbar />
      <Outlet />
    </>
  )
};

export default SellerDashboard;
