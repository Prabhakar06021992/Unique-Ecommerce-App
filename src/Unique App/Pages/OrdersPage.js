// src/Pages/OrdersPage.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Container,
  Table,
  Alert,
  Spinner,
  Button,
  Form
} from 'react-bootstrap';

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusUpdating, setStatusUpdating] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const API_BASE = "http://localhost:5000"; // Your backend API base URL

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get(`${API_BASE}/orders/get`);
      setOrders(res.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching orders:', err);
      setError('Failed to load orders.');
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirm = window.confirm('Are you sure you want to delete this order?');
    if (!confirm) return;

    try {
      setDeleting(id);
      await axios.delete(`${API_BASE}/orders/del/${id}`);
      setOrders(prev => prev.filter(order => order._id !== id));
    } catch (err) {
      console.error('Error deleting order:', err);
      alert('Failed to delete order.');
    } finally {
      setDeleting(null);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      setStatusUpdating(id);
      await axios.put(`${API_BASE}/orders/upd/${id}`, { status: newStatus });
      setOrders(prev =>
        prev.map(order =>
          order._id === id ? { ...order, status: newStatus } : order
        )
      );
    } catch (err) {
      console.error('Error updating status:', err);
      alert('Failed to update status.');
    } finally {
      setStatusUpdating(null);
    }
  };

  return (
    <Container className="mt-5 pt-4">
      <h3 className="mb-4">📦 Orders List</h3>

      {loading && (
        <div className="text-center my-5">
          <Spinner animation="border" variant="primary" />
        </div>
      )}

      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && orders.length === 0 && (
        <Alert variant="info">No orders found.</Alert>
      )}

      {!loading && orders.length > 0 && (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Customer</th>
              <th>Email</th>
              <th>Contact</th>
              <th>Status</th>
              <th>Total</th>
              <th>Items</th>
              <th>Ordered At</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order._id}>
                <td>{order.customerName}</td>
                <td>{order.email}</td>
                <td>{order.contact}</td>
                <td>
                  <Form.Select
                    value={order.status}
                    onChange={(e) => handleStatusChange(order._id, e.target.value)}
                    disabled={statusUpdating === order._id}
                    size="sm"
                  >
                    <option value="processing">Processing</option>
                    <option value="shipped">Shipped</option>
                    <option value="delivered">Delivered</option>
                    <option value="success">Success</option>
                  </Form.Select>
                </td>
                <td>₹{order.totalPrice.toFixed(2)}</td>
                <td>
                  <ul>
                    {order.items.map((item, idx) => (
                      <li key={idx}>
                        {/* Render product name if populated, else productId */}
                        {item.productId && typeof item.productId === 'object'
                          ? item.productId.name || item.productId._id
                          : item.productId
                        } × {item.quantity}
                      </li>
                    ))}
                  </ul>
                </td>
                <td>{new Date(order.createdAt).toLocaleString()}</td>
                <td>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(order._id)}
                    disabled={deleting === order._id}
                  >
                    {deleting === order._id ? 'Deleting...' : 'Delete'}
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
};

export default OrdersPage;
