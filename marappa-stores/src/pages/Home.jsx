import { useState } from "react";
import ProductCard from "../components/ProductCard";

const Home = () => {
  const [category, setCategory] = useState("all");

 const products = [
  {
    id: 1,
    name: "Green Long Chilli - Medium",
    price: 121,
    oldPrice: 152,
    weight: "1 kg",
    discount: 20,
    image: "https://picsum.photos/200?veg1",
  },
  {
    id: 2,
    name: "Mint Leaves - Cleaned",
    price: 66,
    oldPrice: 88,
    weight: "1 kg",
    discount: 24,
    image: "https://picsum.photos/200?veg2",
  },
  {
    id: 3,
    name: "Ladies Fingers",
    price: 57,
    oldPrice: 72,
    weight: "1 kg",
    discount: 20,
    image: "https://picsum.photos/200?veg3",
  },
];


  const filtered =
    category === "all"
      ? products
      : products.filter((p) => p.category === category);

  return (
    <div style={layout}>
      {/* Sidebar */}
      <div style={sidebar}>
        <h3>Categories</h3>
        <p onClick={() => setCategory("all")}>All</p>
        <p onClick={() => setCategory("grocery")}>🥦 Grocery</p>
        <p onClick={() => setCategory("stationery")}>✏️ Stationery</p>
      </div>

      {/* Products */}
      <div style={productsGrid}>
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
};

const layout = {
  display: "flex"
};

const sidebar = {
  width: "200px",
  padding: "20px",
  borderRight: "1px solid #ddd",
  cursor: "pointer"
};

const productsGrid = {
  display: "flex",
  flexWrap: "wrap",
  gap: "20px",
  padding: "20px"
};

export default Home;
