"use client";

import { useState } from "react";

export default function SearchBar(props) {
  const [search, setSearch] = useState("");

  function handleChange(event) {
    setSearch(event.target.value);
  }

  const searchText = search.toLowerCase();

  const filteredProducts = props.products.filter(function (product) {
    return product.title.toLowerCase().includes(searchText);
  });

  return (
    <div>
      <input
        type="search"
        aria-label="Search products by title"
        placeholder="Search products by title"
        value={search}
        onChange={handleChange}
        style={{ width: "100%", padding: "10px", fontSize: "16px" }}
      />

      <p>{filteredProducts.length} products</p>

      <table style={{ width: "100%", textAlign: "left" }}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Image</th>
            <th>Price</th>
          </tr>
        </thead>

        <tbody>
          {filteredProducts.map((product) => (
            <tr key={product.id}>
              <td>{product.title}</td>
              <td>
                <img src={product.image} alt={product.title} width={60} />
              </td>
              <td>${product.price.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}