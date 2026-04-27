import React from "react";
import ProductList from "./components/ProductList";
import laptop from "./assets/laptop.jpg";
import mobile from "./assets/mobile.jpg";
import headphones from "./assets/headphones.jpg";

function App() {
  const products = [
  {
    name: "Laptop",
    price: 50000,
    image: laptop
  },
  {
    name: "Mobile",
    price: 20000,
    image: mobile
  },
  {
    name: "Headphones",
    price: 3000,
    image: headphones
  }
];

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Product List</h1>
      <ProductList products={products} />
    </div>
  );
}

export default App;