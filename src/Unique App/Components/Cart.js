/* // src/Pages/CartPage.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Table,
  Button,
  Form,
  Alert,
  Row,
  Col
} from 'react-bootstrap';
import { useCart } from '../Services/CartContext';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQty } = useCart();
  const navigate = useNavigate();
  const shipping = 49; // Flat shipping cost

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const total = subtotal + (cartItems.length ? shipping : 0);

  return (
    <Container className="mt-5 pt-4">
      <h3 className="mb-4">🛒 Your Cart</h3>

      {cartItems.length === 0 ? (
        <Alert variant="info">Your cart is empty.</Alert>
      ) : (
        <>
          <Table striped bordered responsive>
            <thead>
              <tr>
                <th>Product</th>
                <th style={{ width: '100px' }}>Qty</th>
                <th>Price</th>
                <th>Subtotal</th>
                <th>Remove</th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>
                    <Form.Control
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) =>
                        updateQty(item.id, parseInt(e.target.value) || 1)
                      }
                    />
                  </td>
                  <td>₹{item.price.toFixed(1)}</td>
                  <td>₹{(item.price * item.quantity).toFixed(1)}</td>
                  <td>
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => removeFromCart(item.id)}
                    >
                      ✖
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

          <Row className="mt-4">
            <Col md={6}>
              <h5>Subtotal: ₹{subtotal.toFixed(1)}</h5>
              <h6>Shipping: ₹{cartItems.length ? shipping : 0}</h6>
              <hr />
              <h4>Total: ₹{total.toFixed(1)}</h4>
              <Button variant="success" onClick={() => navigate('/checkout')}> Proceed to Checkout </Button>
            </Col>
          </Row>
        </>
      )}
    </Container>
  );
};

export default CartPage;
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Table,
  Button,
  Form,
  Alert,
  Row,
  Col
} from 'react-bootstrap';
import { useCart } from '../Services/CartContext';
import '../CSS/CartPage.css'; // <-- custom CSS

const CartPage = () => {
  const { cartItems, removeFromCart, updateQty } = useCart();
  const navigate = useNavigate();
  const shipping = 49; // Flat shipping cost

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const total = subtotal + (cartItems.length ? shipping : 0);

  return (
    <Container className="mt-5 pt-4 cart-container">
      <h3 className="mb-4 cart-title">🛒 Your Cart</h3>

      {cartItems.length === 0 ? (
        <Alert variant="info" className="cart-alert">Your cart is empty.</Alert>
      ) : (
        <>
          <div className="cart-table-wrapper">
            <Table bordered responsive className="cart-table shadow-lg">
              <thead>
                <tr>
                  <th>Product</th>
                  <th style={{ width: '100px' }}>Qty</th>
                  <th>Price</th>
                  <th>Subtotal</th>
                  <th>Remove</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr key={item.id} className="cart-row">
                    <td className="flip-card">
                      <div className="flip-card-inner">
                        <div className="flip-card-front">{item.name}</div>
                        <div className="flip-card-back">Great Choice!</div>
                      </div>
                    </td>
                    <td>
                      <Form.Control
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) =>
                          updateQty(item.id, parseInt(e.target.value) || 1)
                        }
                      />
                    </td>
                    <td>₹{item.price.toFixed(1)}</td>
                    <td>₹{(item.price * item.quantity).toFixed(1)}</td>
                    <td>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => removeFromCart(item.id)}
                        className="remove-btn"
                      >
                        ✖
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>

          <Row className="mt-4 summary-box shadow-lg">
            <Col md={6}>
              <h5>Subtotal: ₹{subtotal.toFixed(1)}</h5>
              <h6>Shipping: ₹{cartItems.length ? shipping : 0}</h6>
              <hr />
              <h4>Total: ₹{total.toFixed(1)}</h4>
              <Button
                variant="success"
                className="checkout-btn"
                onClick={() => navigate('/checkout')}
              >
                Proceed to Checkout
              </Button>
            </Col>
          </Row>
        </>
      )}
    </Container>
  );
};

export default CartPage;
