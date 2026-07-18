import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import "../CSS/AdminPanel.css"; // ✅ Import CSS

const API_BASE = "http://localhost:5000";

const categories = [
  "Beauty", "Electronics", "Home Appliances", "Men's Wear", "Women's Wear",
  "Footwear", "Mobiles", "Hardware", "Fruits", "Vegetables", "Books", "Toys",
  "Sports & Fitness", "Groceries", "Furniture", "Automotive", "Jewelry",
  "Watches", "Luggage & Bags", "Stationery", "Pet Supplies", "Baby Products"
];

const AdminPanel = ({ token }) => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "", price: "", description: "", category: "", image: ""
  });
  const [imageFile, setImageFile] = useState(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editProductId, setEditProductId] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [priceFilter, setPriceFilter] = useState("all");
  const fileInputRef = useRef(null);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${API_BASE}/products/get-Products`);
      setProducts(res.data);
    } catch (err) {
      console.error("Failed to fetch products:", err.message || err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const resetForm = () => {
    setForm({ name: "", price: "", description: "", category: "", image: "" });
    setImageFile(null);
    if (fileInputRef.current) fileInputRef.current.value = null;
  };

  const addProduct = async () => {
    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("price", form.price);
      formData.append("description", form.description);
      formData.append("category", form.category);
      if (imageFile) formData.append("image", imageFile);

      await axios.post(`${API_BASE}/products/add-Products`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      resetForm();
      fetchProducts();
    } catch (err) {
      console.error("Failed to add product:", err.message || err);
    }
  };

  const openEditModal = (product) => {
    setEditProductId(product._id);
    setForm({
      name: product.name,
      price: product.price,
      description: product.description,
      category: product.category,
      image: product.image,
    });
    setEditModalOpen(true);
  };

  const submitEditProduct = async () => {
    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("price", form.price);
      formData.append("description", form.description);
      formData.append("category", form.category);
      if (imageFile) formData.append("image", imageFile);

      await axios.put(`${API_BASE}/products/upd-Products/${editProductId}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      setEditModalOpen(false);
      setEditProductId(null);
      resetForm();
      fetchProducts();
    } catch (err) {
      console.error("Failed to update product:", err.message || err);
    }
  };

  const deleteProduct = async (id) => {
    try {
      await axios.delete(`${API_BASE}/products/del-Products/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchProducts();
    } catch (err) {
      console.error(`Failed to delete product ${id}:`, err.message || err);
    }
  };

  // ✅ Category + Price Filter
  const filteredProducts = products.filter((p) => {
    const categoryMatch = selectedCategory === "All" || p.category === selectedCategory;
    const price = Number(p.price);

    let priceMatch = true;
    switch (priceFilter) {
      case "below1000": priceMatch = price < 1000; break;
      case "1000-2000": priceMatch = price >= 1000 && price <= 2000; break;
      case "2000-5000": priceMatch = price >= 2000 && price <= 5000; break;
      case "5000-10000": priceMatch = price >= 5000 && price <= 10000; break;
      case "10000-20000": priceMatch = price >= 10000 && price <= 20000; break;
      case "20000above": priceMatch = price > 20000; break;
      default: priceMatch = true;
    }
    return categoryMatch && priceMatch;
  });

  return (
    <div className="admin-container">
      {/* Sidebar */}
      <aside className="sidebar">
        
        <ul>
          <li
            className={selectedCategory === "All" ? "selected" : ""}
            onClick={() => setSelectedCategory("All")}
          >
            All Categories
          </li>
          {categories.map((cat, index) => (
            <li
              key={index}
              className={selectedCategory === cat ? "selected" : ""}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </li>
          ))}
        </ul>
      </aside>

      {/* Main Content */}
      <div className="main-content">

        {/* Add Product Form */}
        <div className="form-container">
          <div className="add-form">
            <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
            <input name="price" placeholder="Price" type="number" value={form.price} onChange={handleChange} />
            <input name="description" placeholder="Description" value={form.description} onChange={handleChange} />
            <input type="file" onChange={handleFileChange} accept="image/*" ref={fileInputRef} style={{ gridColumn: "span 2" }} />
            <select name="category" value={form.category} onChange={handleChange}>
              <option value="">Select Category</option>
              {categories.map((cat, index) => (
                <option key={index} value={cat}>{cat}</option>
              ))}
            </select>
            <button onClick={addProduct}>Add Product</button>
          </div>
        </div>

        {/* Product Header with Filters */}
        <div className="product-header">
          <h3>Products - {selectedCategory}</h3>
         <select
            className="price-filter"
            value={priceFilter}
            onChange={(e) => setPriceFilter(e.target.value)}
          >
            <option value="all">All Prices</option>
            <option value="below1000">Below ₹1000</option>
            <option value="1000-2000">₹1000 - ₹2000</option>
            <option value="2000-5000">₹2000 - ₹5000</option>
            <option value="5000-10000">₹5000 - ₹10000</option>
            <option value="10000-20000">₹10000 - ₹20000</option>
            <option value="20000above">Above ₹20000</option>
          </select>
        </div>

        {/* Product Table */}
        {filteredProducts.length === 0 ? (
          <p>No products in this category.</p>
        ) : (
          <table className="product-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Name</th>
                <th>Price</th>
                <th>Description</th>
                <th>Category</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((p, index) => (
                <tr key={`${selectedCategory}-${p._id}-${index}`} className="product-row">
                  <td><img src={p.image} alt={p.name} className="product-thumb" /></td>
                  <td>{p.name}</td>
                  <td>₹{p.price}</td>
                  <td>{p.description}</td>
                  <td>{p.category}</td>
                  <td className="actions-cell">
                    <button className="btn-edit" onClick={() => openEditModal(p)}>✏️</button>
                    <button className="btn-delete" onClick={() => deleteProduct(p._id)}>🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* Edit Modal */}
        {editModalOpen && (
          <div className="modal-overlay">
            <div className="modal-content">
              <h3>Edit Product</h3>
              <input name="name" value={form.name} onChange={handleChange} placeholder="Name" />
              <input name="price" type="number" value={form.price} onChange={handleChange} placeholder="Price" />
              <input name="description" value={form.description} onChange={handleChange} placeholder="Description" />
              <input type="file" onChange={handleFileChange} accept="image/*" />
              <select name="category" value={form.category} onChange={handleChange}>
                <option value="">Select Category</option>
                {categories.map((cat, index) => (
                  <option key={index} value={cat}>{cat}</option>
                ))}
              </select>
              <div>
                <button onClick={submitEditProduct}>Save</button>
                <button onClick={() => setEditModalOpen(false)}>Cancel</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;


/* import React, { useEffect, useState, useRef } from "react";
import axios from "axios";
import { FaEdit, FaTrash } from "react-icons/fa";  // ✅ Icons
import "../CSS/AdminPanel.css"; // ✅ Import CSS

const API_BASE = "http://localhost:5000";

const categories = [
  "Beauty", "Electronics", "Home Appliances", "Men's Wear", "Women's Wear",
  "Footwear", "Mobiles", "Hardware", "Fruits", "Vegetables", "Books", "Toys",
  "Sports & Fitness", "Groceries", "Furniture", "Automotive", "Jewelry",
  "Watches", "Luggage & Bags", "Stationery", "Pet Supplies", "Baby Products"
];

const AdminPanel = ({ token }) => {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "", price: "", description: "", category: "", image: ""
  });
  const [imageFile, setImageFile] = useState(null);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editProductId, setEditProductId] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const fileInputRef = useRef(null);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${API_BASE}/products/get-Products`);
      setProducts(res.data);
    } catch (err) {
      console.error("Failed to fetch products:", err.message || err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setImageFile(e.target.files[0]);
  };

  const resetForm = () => {
    setForm({ name: "", price: "", description: "", category: "", image: "" });
    setImageFile(null);
    if (fileInputRef.current) fileInputRef.current.value = null;
  };

  const addProduct = async () => {
    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("price", form.price);
      formData.append("description", form.description);
      formData.append("category", form.category);
      if (imageFile) formData.append("image", imageFile);

      await axios.post(`${API_BASE}/products/add-Products`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      resetForm();
      fetchProducts();
    } catch (err) {
      console.error("Failed to add product:", err.message || err);
    }
  };

  const openEditModal = (product) => {
    setEditProductId(product._id);
    setForm({
      name: product.name,
      price: product.price,
      description: product.description,
      category: product.category,
      image: product.image,
    });
    setEditModalOpen(true);
  };

  const submitEditProduct = async () => {
    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("price", form.price);
      formData.append("description", form.description);
      formData.append("category", form.category);
      if (imageFile) formData.append("image", imageFile);

      await axios.put(`${API_BASE}/products/upd-Products/${editProductId}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });

      setEditModalOpen(false);
      setEditProductId(null);
      resetForm();
      fetchProducts();
    } catch (err) {
      console.error("Failed to update product:", err.message || err);
    }
  };

  const deleteProduct = async (id) => {
    try {
      await axios.delete(`${API_BASE}/products/del-Products/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchProducts();
    } catch (err) {
      console.error(`Failed to delete product ${id}:`, err.message || err);
    }
  };

  const filteredProducts = selectedCategory === "All"
    ? products
    : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="admin-container">
   
      <aside className="sidebar">
        <h3>Categories</h3>
        <ul>
          <li
            className={selectedCategory === "All" ? "selected" : ""}
            onClick={() => setSelectedCategory("All")}
          >
            All Categories
          </li>
          {categories.map((cat, index) => (
            <li
              key={index}
              className={selectedCategory === cat ? "selected" : ""}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </li>
          ))}
        </ul>
      </aside>

      
      <div className="main-content">

      
        <div className="form-container">
          <div className="add-form">
            <input
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
            />
            <input
              name="price"
              placeholder="Price"
              type="number"
              value={form.price}
              onChange={handleChange}
            />
            <input
              name="description"
              placeholder="Description"
              value={form.description}
              onChange={handleChange}
            />
            <input
              type="file"
              onChange={handleFileChange}
              accept="image/*"
              ref={fileInputRef}
              style={{ gridColumn: "span 2" }}
            />
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              <option value="">Select Category</option>
              {categories.map((cat, index) => (
                <option key={index} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <button onClick={addProduct}>Add Product</button>
          </div>
        </div>

        <h3>Products - {selectedCategory}</h3>
        {filteredProducts.length === 0 ? (
          <p>No products in this category.</p>
        ) : (
          <table className="product-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Name</th>
                <th>Price</th>
                <th>Description</th>
                <th>Category</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((p, index) => (
                <tr
                  key={`${selectedCategory}-${p._id}-${index}`}
                  className="product-row"
                >
                  <td>
                    <img src={p.image} alt={p.name} className="product-thumb" />
                  </td>
                  <td>{p.name}</td>
                  <td>₹{p.price}</td>
                  <td>{p.description}</td>
                  <td>{p.category}</td>
                  <td className="actions-cell">
                    <button
                      className="btn-edit"
                      onClick={() => openEditModal(p)}
                    >
                      ✏️
                    </button>
                    <button
                      className="btn-delete"
                      onClick={() => deleteProduct(p._id)}
                    >
                      🗑️
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {editModalOpen && (
          <div className="modal-overlay">
            <div className="modal-content">
              <h3>Edit Product</h3>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Name"
              />
              <input
                name="price"
                type="number"
                value={form.price}
                onChange={handleChange}
                placeholder="Price"
              />
              <input
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Description"
              />
              <input type="file" onChange={handleFileChange} accept="image/*" />
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                <option value="">Select Category</option>
                {categories.map((cat, index) => (
                  <option key={index} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <div>
                <button onClick={submitEditProduct}>Save</button>
                <button onClick={() => setEditModalOpen(false)}>Cancel</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
 */
