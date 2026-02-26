import { useState } from "react";
import ProductCard from "./components/ProductCard";
import ProductForm from "./components/ProductForm";
import FilterBar from "./components/FilterBar";

function App() {
  const [products, setProducts] = useState([
    { id: 1, name: "Heidelberg Machine", price: 100000, category: "Sale" },
    { id: 2, name: "Komori Printer", price: 80000, category: "Rent" }
  ]);

  const [filter, setFilter] = useState("All");

  const addProduct = (product) => {
    setProducts([...products, { ...product, id: Date.now() }]);
  };

  const filteredProducts =
    filter === "All"
      ? products
      : products.filter((p) => p.category === filter);

  return (
    <div className="container">
      <h1>Product Listing App</h1>

      <FilterBar setFilter={setFilter} />
      <ProductForm addProduct={addProduct} />

      <div className="product-grid">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default App;