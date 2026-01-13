import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");

  useEffect(() => {
    loadProducts();
  }, []);

  function loadProducts() {
    fetch("http://localhost:4000/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }

  function addProduct(e) {
    e.preventDefault();

    fetch("http://localhost:4000/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, sku, min_stock: 0 })
    })
      .then((res) => res.json())
      .then(() => {
        setName("");
        setSku("");
        loadProducts();
      });
  }

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Inventory Management</h1>

      <form onSubmit={addProduct} style={{ marginBottom: "20px" }}>
        <input
          placeholder="Product name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          placeholder="SKU"
          value={sku}
          onChange={(e) => setSku(e.target.value)}
          required
          style={{ marginLeft: "10px" }}
        />
        <button style={{ marginLeft: "10px" }}>Add</button>
      </form>

      <h2>Products</h2>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name} ({p.sku})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
