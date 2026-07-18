// src/Pages/UserOrdersPage.js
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

const UserOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deleting, setDeleting] = useState(null);
  const [statusUpdating, setStatusUpdating] = useState(null);

  const API_BASE = "http://localhost:5000";

  const user = JSON.parse(localStorage.getItem('user'));
  const userEmail = user?.email;

  useEffect(() => {
    if (userEmail) {
      fetchUserOrders();
    }
  }, [userEmail]);

  const fetchUserOrders = async () => {
    try {
      const res = await axios.get(`${API_BASE}/orders/user/${userEmail}`);
      setOrders(res.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching user orders:', err);
      setError('Failed to load your orders.');
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirm = window.confirm('Are you sure you want to cancel/delete this order?');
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
      <h3 className="mb-4">🧾 Your Orders</h3>

      {loading && (
        <div className="text-center my-5">
          <Spinner animation="border" variant="primary" />
        </div>
      )}

      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && orders.length === 0 && (
        <Alert variant="info">You have no orders yet.</Alert>
      )}

      {!loading && orders.length > 0 && (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Status</th>
              <th>Total</th>
              <th>Items</th>
              <th>Ordered At</th>
              <th>Update Status</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <tr key={order._id}>
                <td>{order.status}</td>
                <td>₹{order.totalPrice.toFixed(2)}</td>
                <td>
                  <ul>
                    {order.items.map((item, idx) => (
                      <li key={idx}>
                        {item.productId?.name || item.productId?._id} × {item.quantity}
                      </li>
                    ))}
                  </ul>
                </td>
                <td>{new Date(order.createdAt).toLocaleString()}</td>

                {/* ✅ Update Status Dropdown */}
                <td>
                  {order.status === 'processing' ? (
                    <Form.Select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order._id, e.target.value)}
                      disabled={statusUpdating === order._id}
                      size="sm"
                    >
                      <option value="processing">Processing</option>
                      <option value="cancelled">Cancelled</option>
                    </Form.Select>
                  ) : (
                    <span>-</span>
                  )}
                </td>

                {/* ✅ Delete Option */}
                <td>
                  {order.status === 'processing' ? (
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => handleDelete(order._id)}
                      disabled={deleting === order._id}
                    >
                      {deleting === order._id ? 'Deleting...' : 'Delete'}
                    </Button>
                  ) : (
                    <span>-</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </Container>
  );
};

export default UserOrdersPage;
