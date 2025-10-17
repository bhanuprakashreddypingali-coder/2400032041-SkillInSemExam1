import React, { useState } from "react";

function ProductListing() {
  // Step 1: Define the product list
  const products = [
    { name: "Pen", price: 10, category: "Stationery" },
    { name: "Notebook", price: 50, category: "Stationery" },
    { name: "Laptop", price: 60000, category: "Electronics" },
    { name: "Headphones", price: 2000, category: "Electronics" },
    { name: "Backpack", price: 1200, category: "Bags" },
    { name: "Tote Bag", price: 800, category: "Bags" },
  ];

  // Step 2: State for selected category
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Step 3: Get unique categories + "All"
  const categories = ["All", ...new Set(products.map((item) => item.category))];

  // Step 4: Filter products based on selected category
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((item) => item.category === selectedCategory);

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1 style={{ textAlign: "center" }}>🛒 Product Listing Page</h1>

      {/* Category Filter Dropdown */}
      <div style={{ textAlign: "center", margin: "20px 0" }}>
        <label style={{ marginRight: "10px" }}>Filter by Category:</label>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{ padding: "5px 10px" }}
        >
          {categories.map((cat, index) => (
            <option key={index} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Product List */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "20px",
        }}
      >
        {filteredProducts.map((product, index) => (
          <div
            key={index}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              borderRadius: "10px",
              textAlign: "center",
              backgroundColor: "#f9f9f9",
            }}
          >
            <h3>{product.name}</h3>
            <p>Category: {product.category}</p>
            <p>Price: ₹{product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductListing;
