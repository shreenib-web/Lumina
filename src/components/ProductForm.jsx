import { useState } from "react";

function ProductForm({ addProduct }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Sale");

  const handleSubmit = (e) => {
    e.preventDefault();

    addProduct({
      name,
      price,
      category
    });

    setName("");
    setPrice("");
    setCategory("Sale");
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        type="text"
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        required
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="Sale">Sale</option>
        <option value="Rent">Rent</option>
      </select>

      <button type="submit">Add Product</button>
    </form>
  );
}

export default ProductForm;