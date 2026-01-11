import "../styles/ProductCard.css";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { cart, addToCart, decreaseQty } = useContext(CartContext);
  const [weight, setWeight] = useState("1 kg");

  const prices = {
    "250 g": product.price / 4,
    "500 g": product.price / 2,
    "1 kg": product.price,
  };

  const cartItem = cart.find(
    (i) => i.id === product.id && i.weight === weight
  );

  return (
    <div className="productCard">
      <span className="discountTag">{product.discount}% OFF</span>
      <img src={product.image} className="productImg" alt={product.name} />
      <span className="deliveryBadge">⚡ 10 MINS</span>

      <p><b>{product.name}</b></p>

      <select value={weight} onChange={(e) => setWeight(e.target.value)}>
        <option>250 g</option>
        <option>500 g</option>
        <option>1 kg</option>
      </select>

      <div className="priceRow">
        <b>₹{prices[weight].toFixed(0)}</b>
        <span className="oldPrice">₹{product.oldPrice}</span>
      </div>

      {cartItem ? (
        <div className="qtyInlineBox">
          <button onClick={() => decreaseQty(product.id, weight)}>-</button>
          <span>{cartItem.qty}</span>
          <button onClick={() => addToCart(product, weight, prices[weight])}>+</button>
        </div>
      ) : (
        <button
          className="addBtn"
          onClick={() => addToCart(product, weight, prices[weight])}
        >
          Add
        </button>
      )}
    </div>
  );
};

export default ProductCard;
