import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert, Card } from 'react-bootstrap';
import { useCart } from '../Services/CartContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../CSS/CheckoutPage.css'; // <-- custom styles

const CheckoutPage = () => {
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();
  const API_BASE = "http://localhost:5000";

  const [form, setForm] = useState({
    name: '',
    email: '',
    address: '',
    phone: '',
    city: '',
    zip: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const shippingCost = 49;
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const total = subtotal + (cartItems.length ? shippingCost : 0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const isFilled = Object.values(form).every((val) => val.trim() !== '');
    if (!isFilled || cartItems.length === 0) {
      setError('Please fill out all fields and make sure your cart is not empty.');
      return;
    }

    const orderPayload = {
      customerName: form.name,
      email: form.email,
      contact: form.phone,
      items: cartItems.map(item => ({
        productId: item.id,
        quantity: item.quantity
      })),
      totalPrice: total,
      status: 'processing'
    };

    try {
      await axios.post(`${API_BASE}/orders/add`, orderPayload);
      setSubmitted(true);
      setError('');
      clearCart();

      setTimeout(() => {
        navigate('/orders');
      }, 1500);
    } catch (err) {
      console.error(err);
      setError('Failed to place order. Please try again.');
    }
  };

  return (
    <Container className="mt-5 pt-4 checkout-container">
      <h3 className="mb-4 checkout-title">🧾 Checkout</h3>

      {submitted && (
        <Alert variant="success" className="checkout-alert">✅ Order placed successfully!</Alert>
      )}

      {error && <Alert variant="danger" className="checkout-alert">{error}</Alert>}

      <Row>
        {/* Checkout Form */}
        <Col md={7}>
          <Form onSubmit={handleSubmit} className="checkout-form shadow-lg">
            <Form.Group className="mb-3">
              <Form.Label>Full Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email Address</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Phone Number</Form.Label>
              <Form.Control
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Shipping Address</Form.Label>
              <Form.Control
                type="text"
                name="address"
                value={form.address}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>City</Form.Label>
                  <Form.Control
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>ZIP Code</Form.Label>
                  <Form.Control
                    type="text"
                    name="zip"
                    value={form.zip}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>

            <Button type="submit" variant="success" className="w-100 pay-btn">
              Pay ₹{total.toFixed(2)} & Place Order
            </Button>
          </Form>
        </Col>

        {/* Order Summary with flip animation */}
        <Col md={5} className="order-summary-container">
          <div className="flip-card">
            <div className="flip-card-inner">
              <div className="flip-card-front shadow-lg">
                <Card>
                  <Card.Header>Order Summary</Card.Header>
                  <Card.Body>
                    <p>Items: {cartItems.length}</p>
                    <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
                    <p>Shipping: ₹{shippingCost}</p>
                    <hr />
                    <h5>Total: ₹{total.toFixed(2)}</h5>
                  </Card.Body>
                </Card>
              </div>
              <div className="flip-card-back shadow-lg">
                <Card>
                  <Card.Header>Ready to Confirm?</Card.Header>
                  <Card.Body>
                    <p>Almost done! Review your order before paying.</p>
                    <Button
                      variant="success"
                      className="w-100 confirm-btn"
                      onClick={handleSubmit}
                    >
                      Confirm & Pay
                    </Button>
                  </Card.Body>
                </Card>
              </div>
            </div>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default CheckoutPage;


/* // src/Pages/CheckoutPage.js
import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert, Card } from 'react-bootstrap';
import { useCart } from '../Services/CartContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const CheckoutPage = () => {
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();
  const API_BASE = "http://localhost:5000";

  const [form, setForm] = useState({
    name: '',
    email: '',
    address: '',
    phone: '',
    city: '',
    zip: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const shippingCost = 49;
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const total = subtotal + (cartItems.length ? shippingCost : 0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const isFilled = Object.values(form).every((val) => val.trim() !== '');
    if (!isFilled || cartItems.length === 0) {
      setError('Please fill out all fields and make sure your cart is not empty.');
      return;
    }

    const orderPayload = {
      customerName: form.name,
      email: form.email,
      contact: form.phone,
      items: cartItems.map(item => ({
        productId: item.id,
        quantity: item.quantity
      })),
      totalPrice: total,
      status: 'processing'
    };

    try {
      //await axios.post('/orders/add', orderPayload);
      await axios.post(`${API_BASE}/orders/add`, orderPayload);
      setSubmitted(true);
      setError('');
      clearCart(); // clear cart after placing the order

      // Optional: navigate to orders list or success page
      setTimeout(() => {
        navigate('/orders');
      }, 1500);
    } catch (err) {
      console.error(err);
      setError('Failed to place order. Please try again.');
    }
  };

  return (
    <Container className="mt-5 pt-4">
      <h3 className="mb-4">🧾 Checkout</h3>

      {submitted && (
        <Alert variant="success">✅ Order placed successfully!</Alert>
      )}

      {error && <Alert variant="danger">{error}</Alert>}

      <Row>
        <Col md={7}>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Full Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email Address</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Phone Number</Form.Label>
              <Form.Control
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Shipping Address</Form.Label>
              <Form.Control
                type="text"
                name="address"
                value={form.address}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>City</Form.Label>
                  <Form.Control
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>ZIP Code</Form.Label>
                  <Form.Control
                    type="text"
                    name="zip"
                    value={form.zip}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>

            <Button type="submit" variant="success" className="w-100">
              Pay ₹{total.toFixed(2)} & Place Order
            </Button>
          </Form>
        </Col>

        
        <Col md={5}>
          <Card>
            <Card.Header>Order Summary</Card.Header>
            <Card.Body>
              <p>Items: {cartItems.length}</p>
              <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
              <p>Shipping: ₹{shippingCost}</p>
              <hr />
              <h5>Total: ₹{total.toFixed(2)}</h5>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default CheckoutPage; */

/* import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert, Card } from 'react-bootstrap';
import { useCart } from '../Services/CartContext';

const CheckoutPage = () => {
  const { cartItems } = useCart();

  const [form, setForm] = useState({
    name: '',
    email: '',
    address: '',
    phone: '',
    city: '',
    zip: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const shippingCost = 49;
  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity * 4,
    0
  );
  const total = subtotal + (cartItems.length ? shippingCost : 0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Simple validation
    const isFilled = Object.values(form).every((val) => val.trim() !== '');
    if (!isFilled) {
      alert('Please fill out all fields.');
      return;
    }

    setSubmitted(true);

    // Simulate payment (you can integrate Stripe/PayPal here)
    setTimeout(() => {
      alert('Payment Successful! Order placed.');
    }, 1000);
  };

  return (
    <Container className="mt-5 pt-4">
      <h3 className="mb-4">🧾 Checkout</h3>

      {submitted && (
        <Alert variant="success">Shipping details submitted successfully.</Alert>
      )}

      <Row>
        <Col md={7}>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Full Name</Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email Address</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Phone Number</Form.Label>
              <Form.Control
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Shipping Address</Form.Label>
              <Form.Control
                type="text"
                name="address"
                value={form.address}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>City</Form.Label>
                  <Form.Control
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>ZIP Code</Form.Label>
                  <Form.Control
                    type="text"
                    name="zip"
                    value={form.zip}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>
            </Row>

            <Button type="submit" variant="success" className="w-100">
              Pay ₹{total.toFixed(2)} & Place Order
            </Button>
          </Form>
        </Col>

        
        <Col md={5}>
          <Card>
            <Card.Header>Order Summary</Card.Header>
            <Card.Body>
              <p>Items: {cartItems.length}</p>
              <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
              <p>Shipping: ₹{shippingCost}</p>
              <hr />
              <h5>Total: ₹{total.toFixed(2)}</h5>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default CheckoutPage; */
