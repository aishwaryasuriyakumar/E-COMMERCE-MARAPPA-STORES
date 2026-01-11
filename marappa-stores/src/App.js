import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";
import Dashboard from "./admin/Dashboard";
import AddProduct from "./admin/AddProduct";
import Navbar from "./components/Navbar";


import { useContext } from "react";
import { CartContext } from "./context/CartContext";
import Account from "./pages/Account";
import EditProfile from "./pages/EditProfile";
import DeliveryAddresses from "./pages/DeliveryAddresses";
import PastOrders from "./pages/PastOrders";
import CustomerService from "./pages/CustomerService";
import Wallet from "./pages/Wallet";
import GiftCards from "./pages/GiftCards";


function App() {
  const { message } = useContext(CartContext);

  return (
    <BrowserRouter>
      {message && (
        <div style={toast}>
          {message}
          <span style={close}>✖</span>
        </div>
      )}

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="/admin/add-product" element={<AddProduct />} />
        <Route path="/account" element={<Account />} />
<Route path="/account/edit-profile" element={<EditProfile />} />
<Route path="/account/delivery-addresses" element={<DeliveryAddresses />} />
<Route path="/account/past-orders" element={<PastOrders />} />
<Route path="/account/customer-service" element={<CustomerService />} />
<Route path="/account/wallet" element={<Wallet />} />
<Route path="/account/gift-cards" element={<GiftCards />} />


      </Routes>
    </BrowserRouter>
  );
}

const toast = {
  position: "fixed",
  top: "10px",
  left: "50%",
  transform: "translateX(-50%)",
  background: "#ecf9ec",
  color: "#2e7d32",
  padding: "10px 20px",
  borderRadius: "6px",
  boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  zIndex: 999,
};

const close = {
  marginLeft: "15px",
  cursor: "pointer",
};

export default App;
