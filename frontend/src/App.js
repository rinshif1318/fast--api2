
import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:8000";

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    id: "",
    name: "",
    description: "",
    price: "",
    quantity: ""
  });

  const [message, setMessage] = useState("");

  // Get all products
  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${API}/products`);
      setProducts(response.data);
      setMessage("");
    } catch (error) {
      console.error("Error fetching products:", error);
      setMessage("Cannot connect to FastAPI. Check your backend.");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Input changes
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // Add product
  const addProduct = async (e) => {
    e.preventDefault();

    try {
      const product = {
        id: Number(form.id),
        name: form.name,
        description: form.description,
        price: Number(form.price),
        quantity: Number(form.quantity)
      };

      await axios.post(`${API}/products`, product);

      setForm({
        id: "",
        name: "",
        description: "",
        price: "",
        quantity: ""
      });

      setMessage("Product added successfully!");
      fetchProducts();

    } catch (error) {
      console.error("Add error:", error);
      setMessage(
        error.response?.data?.detail || "Unable to add product."
      );
    }
  };

  // Delete product
  const deleteProduct = async (id) => {
    try {
      await axios.delete(`${API}/products/${id}`);
      setMessage("Product deleted successfully!");
      fetchProducts();
    } catch (error) {
      console.error("Delete error:", error);
      setMessage("Unable to delete product.");
    }
  };

  // Search products
  const filteredProducts = products.filter((product) =>
    `${product.id} ${product.name} ${product.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="app-container">

      <header className="header">
        <h1>📦 FastAPI</h1>
        <button className="refresh-btn" onClick={fetchProducts}>
          Refresh
        </button>
      </header>

      <div className="top-section">
        <div className="total">
          Total: {products.length}
        </div>

        <input
          className="search"
          type="text"
          placeholder="Search by id, name or description..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="main-layout">

        <div className="left-section">

          <div className="form-card">
            <h2>Add Product</h2>

            <form onSubmit={addProduct}>
              <div className="form-grid">

                <input
                  type="number"
                  name="id"
                  placeholder="ID"
                  value={form.id}
                  onChange={handleChange}
                  required
                />

                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />

                <input
                  type="text"
                  name="description"
                  placeholder="Description"
                  value={form.description}
                  onChange={handleChange}
                  required
                />

                <input
                  type="number"
                  name="price"
                  placeholder="Price"
                  min="0"
                  step="0.01"
                  value={form.price}
                  onChange={handleChange}
                  required
                />

                <input
                  type="number"
                  name="quantity"
                  placeholder="Quantity"
                  min="0"
                  value={form.quantity}
                  onChange={handleChange}
                  required
                />

              </div>

              <button className="add-btn" type="submit">
                Add
              </button>
            </form>

            {message && (
              <p className="message">{message}</p>
            )}
          </div>

          <div className="products-card">
            <h2>Products</h2>

            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>NAME</th>
                    <th>DESCRIPTION</th>
                    <th>PRICE</th>
                    <th>QUANTITY</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredProducts.length > 0 ? (
                    filteredProducts.map((product) => (
                      <tr key={product.id}>
                        <td>{product.id}</td>
                        <td>{product.name}</td>
                        <td>{product.description}</td>
                        <td>{product.price}</td>
                        <td>{product.quantity}</td>
                        <td>
                          <button
                            className="delete-btn"
                            onClick={() => deleteProduct(product.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="empty">
                        No products found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        <aside className="side-card">
          <h2>🟪 Fastapi.<br />Manage.<br />Grow.</h2>

          <p>
            Streamline your inventory with smart product
            management that scales with your business.
          </p>

          <div className="powered">
            POWERED BY <strong>Rinshif</strong>
          </div>
        </aside>

      </div>

    </div>
  );
}

export default App;
