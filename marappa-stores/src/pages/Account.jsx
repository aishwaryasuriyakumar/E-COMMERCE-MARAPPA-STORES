import { Link } from "react-router-dom";
import "../styles/Account.css";

const Account = () => {
  return (
    <div className="accountPage">

      <div className="breadcrumb">
        <Link to="/">🏠 Home</Link> / <b>My Account</b>
      </div>

      <div className="accountContainer">

        <div className="accountSidebar">

          <div className="section">
            <h4>PERSONAL DETAILS</h4>
            <Link to="/account/edit-profile">Edit Profile</Link>
            <Link to="/account/delivery-addresses">Delivery Addresses</Link>
          </div>

          <div className="section">
            <h4>SHOP FROM</h4>
            <Link to="/account/past-orders">Past Orders</Link>
          </div>

          <div className="section">
            <h4>MY ACCOUNT</h4>
            <Link to="/orders">My Orders</Link>
            <Link to="/account/customer-service">Customer Service</Link>
            <Link to="/account/wallet">My Wallet</Link>
            <Link to="/account/gift-cards">My Gift Cards</Link>
          </div>

        </div>

        <div className="accountContent">
          <h2>Welcome to your Account</h2>
        </div>

      </div>
    </div>
  );
};

export default Account;
