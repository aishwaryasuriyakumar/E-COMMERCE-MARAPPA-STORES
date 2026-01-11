import { Link } from "react-router-dom";
import { useState, useContext } from "react";
import CategoryMenu from "./CategoryMenu";
import { CartContext } from "../context/CartContext";
import "../styles/ProfileMenu.css";

const Navbar = () => {
  const [openProfile, setOpenProfile] = useState(false);
  const { cart } = useContext(CartContext);

  return (
    <div style={nav}>
      <div style={left}>
        <h2>🛒 Marappa Stores</h2>
        <CategoryMenu />
      </div>

      <input placeholder="Search for products..." style={search} />

      <div style={right}>
        <Link to="/cart" style={link}>🛒 Cart</Link>

        <div className="profileBox" onClick={() => setOpenProfile(!openProfile)}>
          👤
          {openProfile && (
            <div className="profileMenu">
              <Link to="/account">My Account</Link>
              <Link to="/cart">My Basket <span className="badge">{cart.length} items</span></Link>
              <Link to="/orders">My Orders</Link>
              <Link to="/">My Smart Basket</Link>
              <Link to="/">My Wallet <span className="wallet">₹0</span></Link>
              <Link to="/contact">Contact Us</Link>
              <Link to="/login">Logout</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const nav = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "15px",
  background: "#2ecc71",
  color: "white"
};

const left = { display: "flex", gap: "15px", alignItems: "center" };
const right = { display: "flex", gap: "15px", alignItems: "center" };

const search = {
  width: "300px",
  padding: "8px",
  borderRadius: "5px",
  border: "none"
};

const link = { color: "white", textDecoration: "none" };

export default Navbar;
