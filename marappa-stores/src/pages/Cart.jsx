import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cart, addToCart, decreaseQty } = useContext(CartContext);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Your Cart 🛒</h2>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        cart.map((item) => (
          <div key={item.id + item.weight} style={row}>
            <span>{item.name} ({item.weight})</span>
            <div>
              <button onClick={() => decreaseQty(item.id, item.weight)}>-</button>
              <span style={{ margin: "0 10px" }}>{item.qty}</span>
              <button onClick={() => addToCart(item, item.weight, item.price)}>+</button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

const row = {
  display: "flex",
  justifyContent: "space-between",
  margin: "10px 0",
};

export default Cart;
