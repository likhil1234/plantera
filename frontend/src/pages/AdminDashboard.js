import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { token } = useAuth();
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [messages, setMessages] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
// ...add below your other useState hooks

  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    category: 'Indoor Plants',
    price: '',
    image: '',
    stock: '',
    plantingTips: '',
  });

  // Fetch messages (inside useEffect, guarded by admin role)
useEffect(() => {
  // ...existing fetches...
  fetchMessages();
}, []);

  useEffect(() => {
    fetchProducts();
    fetchOrders();
  }, []);

  const handleEditProduct = (product) => {
  setEditingProduct(product);
};

  const fetchMessages = async () => {
  try {
    const response = await axios.get(
      `${process.env.REACT_APP_API_URL}/messages`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setMessages(response.data.messages);
  } catch (error) {
    console.error('Error loading messages:', error);
  }
};

  const fetchProducts = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_API_URL}/products`);
      setProducts(response.data.products);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const fetchOrders = async () => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/orders`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setOrders(response.data.orders);
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        `${process.env.REACT_APP_API_URL}/products`,
        newProduct,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert('Product added successfully!');
      setShowAddProduct(false);
      setNewProduct({
        name: '',
        description: '',
        category: 'Indoor Plants',
        price: '',
        image: '',
        stock: '',
        plantingTips: '',
      });
      fetchProducts();
    } catch (error) {
      alert('Failed to add product');
    }
  };

  

  const handleDeleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await axios.delete(
          `${process.env.REACT_APP_API_URL}/products/${id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        alert('Product deleted successfully!');
        fetchProducts();
      } catch (error) {
        alert('Failed to delete product');
      }
    }
  };

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Total Products</h3>
          <p className="stat-number">{products.length}</p>
        </div>
        <div className="stat-card">
          <h3>Total Orders</h3>
          <p className="stat-number">{orders.length}</p>
        </div>
        <div className="stat-card">
          <h3>Pending Orders</h3>
          <p className="stat-number">
            {orders.filter(o => o.status === 'Pending').length}
          </p>
        </div>
      </div>

      <div className="admin-section">
        <div className="section-header">
          <h2>Products Management</h2>
          <button onClick={() => setShowAddProduct(!showAddProduct)}>
            {showAddProduct ? 'Cancel' : 'Add New Product'}
          </button>
        </div>

        {showAddProduct && (
          <form className="add-product-form" onSubmit={handleAddProduct}>
            <input
              type="text"
              placeholder="Product Name"
              value={newProduct.name}
              onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
              required
            />
            <textarea
              placeholder="Description"
              value={newProduct.description}
              onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
              required
            />
            <select
              value={newProduct.category}
              onChange={(e) => setNewProduct({...newProduct, category: e.target.value})}
            >
              <option value="Indoor Plants">Indoor Plants</option>
              <option value="Outdoor Plants">Outdoor Plants</option>
              <option value="Accessories">Accessories</option>
              <option value="Plant Care">Plant Care</option>
            </select>
            <input
              type="number"
              placeholder="Price"
              value={newProduct.price}
              onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
              required
            />
            <input
              type="text"
              placeholder="Image URL"
              value={newProduct.image}
              onChange={(e) => setNewProduct({...newProduct, image: e.target.value})}
              required
            />
            <input
              type="number"
              placeholder="Stock"
              value={newProduct.stock}
              onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})}
              required
            />
            <textarea
              placeholder="Planting Tips (optional)"
              value={newProduct.plantingTips}
              onChange={(e) => setNewProduct({...newProduct, plantingTips: e.target.value})}
            />
            <button type="submit">Add Product</button>
          </form>
        )}
        
{editingProduct && (
  <form
    className="edit-product-form"
    onSubmit={async (e) => {
      e.preventDefault();
      try {
        await axios.put(
          `${process.env.REACT_APP_API_URL}/products/${editingProduct._id}`,
          editingProduct,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        alert('Product updated!');
        setEditingProduct(null);
        fetchProducts();
      } catch (error) {
        alert('Failed to update product');
      }
    }}
  >
    <h3>Edit Product: {editingProduct.name}</h3>
    <input
      type="text"
      value={editingProduct.name}
      onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
      required
      placeholder="Product Name"
    />
    <textarea
      value={editingProduct.description}
      onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
      required
      placeholder="Description"
    />
    <select
      value={editingProduct.category}
      onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
    >
      <option value="Indoor Plants">Indoor Plants</option>
      <option value="Outdoor Plants">Outdoor Plants</option>
      <option value="Accessories">Accessories</option>
      <option value="Plant Care">Plant Care</option>
    </select>
    <input
      type="number"
      value={editingProduct.price}
      onChange={(e) => setEditingProduct({ ...editingProduct, price: e.target.value })}
      required
      placeholder="Price"
    />
    <input
      type="text"
      value={editingProduct.image}
      onChange={(e) => setEditingProduct({ ...editingProduct, image: e.target.value })}
      required
      placeholder="Image URL"
    />
    <input
      type="number"
      value={editingProduct.stock}
      onChange={(e) => setEditingProduct({ ...editingProduct, stock: e.target.value })}
      required
      placeholder="Stock"
    />
    <textarea
      value={editingProduct.plantingTips}
      onChange={(e) => setEditingProduct({ ...editingProduct, plantingTips: e.target.value })}
      placeholder="Planting Tips"
    />
    <button type="submit">Update Product</button>
    <button type="button" style={{marginLeft: '1rem'}} onClick={() => setEditingProduct(null)}>
      Cancel
    </button>
  </form>
)}
        <div className="products-table">
          <table>
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product._id}>
                  <td><img src={product.image} alt={product.name} width="50" /></td>
                  <td>{product.name}</td>
                  <td>{product.category}</td>
                  <td>₹{Number(product.price).toLocaleString('en-IN')}</td>

                  <td>{product.stock}</td>
                  <td>
                    <button
                   className="edit-btn"
                   onClick={() => handleEditProduct(product)}
                    >
                     Edit
                    </button>
                    <button
                      className="delete-btn"
                      onClick={() => handleDeleteProduct(product._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>


<div className="admin-section">
  <h2>User Messages</h2>
  <div className="messages-table">
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Name</th>
          <th>Email</th>
          <th>Subject</th>
          <th>Message</th>
        </tr>
      </thead>
      <tbody>
        {messages.map((msg) => (
          <tr key={msg._id}>
            <td>{new Date(msg.createdAt).toLocaleString()}</td>
            <td>{msg.name}</td>
            <td>{msg.email}</td>
            <td>{msg.subject}</td>
            <td>{msg.message}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>

      <div className="admin-section">
        <h2>Recent Orders</h2>
        <div className="orders-table">
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 10).map((order) => (
                <tr key={order._id}>
                  <td>#{order._id.slice(-6)}</td>
                  <td>{order.user?.name || 'N/A'}</td>
                  <td>₹{order.totalPrice.toLocaleString('en-IN')}</td>

                  <td>
                    <span className={`status-badge ${order.status.toLowerCase()}`}>
                      {order.status}
                    </span>
                  </td>
                  <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
