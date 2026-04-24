import "./home.css";

const Home = () => {
  let role = localStorage.getItem("role");
  return (
    <>
    {role==="Seller"?<h1>Seller Dashboard</h1>:role==="Admin"?<h1>Admin Dashboard</h1>:""}
    </>
  )
}

export default Home;
