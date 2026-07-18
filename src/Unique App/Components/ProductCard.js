// src/Pages/ProductDetail.js
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Spinner, Form } from 'react-bootstrap';
import axios from 'axios';
import { useCart } from '../Services/CartContext';
import { useNavigate } from 'react-router-dom';

const ProductDetail = () => {
  const { id } = useParams(); // Get product ID from URL
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);

  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get('http://localhost:5000/products/get-Products');
        const products = res.data;

        // Find the product by _id (not id)
        const foundProduct = products.find(p => p._id === id);

        setProduct(foundProduct);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching product:', error);
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;

    alert(`Added ${qty} of "${product.name}" to cart.`);
    addToCart(product, qty);
    navigate('/cart');
  };

  if (loading) {
    return (
      <div className="text-center my-5">
        <Spinner animation="border" variant="primary" />
        <p>Loading product details...</p>
      </div>
    );
  }

  if (!product) return <p className="text-center mt-5">Product not found.</p>;

  return (
    <Container className="mt-5 pt-4">
      <Row>
        <Col md={6}>
          <Card>
            <Card.Img
              src={product.image}
              alt={product.name}
              style={{ maxHeight: '400px', objectFit: 'contain' }}
            />
          </Card>
        </Col>
        <Col md={6}>
          <h3>{product.name}</h3>
          <h4 className="text-success">₹{product.price.toFixed(2)}</h4>
          <p><strong>Category:</strong> {product.category}</p>
          <p>{product.description}</p>

          <Form.Group className="mb-3" controlId="quantity">
            <Form.Label>Quantity</Form.Label>
            <Form.Control
              type="number"
              value={qty}
              onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 1))}
              style={{ width: '100px' }}
              min={1}
            />
          </Form.Group>

          <Button variant="primary" onClick={handleAddToCart}>
            Add to Cart
          </Button>
        </Col>
      </Row>
    </Container>
  );
};

export default ProductDetail;


/* // src/Pages/ProductDetail.js
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Spinner, Form } from 'react-bootstrap';
import axios from 'axios';
import { useCart } from '../Services/CartContext'
import { useNavigate } from 'react-router-dom';

const ProductDetail = () => {
  const { id } = useParams(); // get product ID from URL
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);

  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        //const res = await axios.get(`https://fakestoreapi.com/products/${id}`);
        const res = await axios.get(`https://dummyjson.com/products/${id}`);
        setProduct(res.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching product:', error);
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    
    alert(`Added ${qty} of "${product.title}" to cart.`);
    addToCart(product, qty);
    navigate('/cart');
    // You could update a cart context or local storage here
  };

  if (loading) {
    return (
      <div className="text-center my-5">
        <Spinner animation="border" variant="primary" />
        <p>Loading product details...</p>
      </div>
    );
  }

  if (!product) return <p>Product not found.</p>;

  return (
    <Container className="mt-5 pt-4">
      <Row>
        <Col md={6}>
          <Card>
            <Card.Img
              src={product.thumbnail}
              alt={product.title}
              style={{ maxHeight: '400px', objectFit: 'contain' }}
            />
          </Card>
        </Col>
        <Col md={6}>
          <h3>{product.title}</h3>
          <h4 className="text-success">${product.price.toFixed(2)}</h4>
          <p><strong>Category:</strong> {product.category}</p>
          <p>{product.description}</p>

          <Form.Group className="mb-3" controlId="quantity">
            <Form.Label>Quantity</Form.Label>
            <Form.Control
              type="number"
              value={qty}
              onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 1))}
              style={{ width: '100px' }}
              min={1}
            />
          </Form.Group>

          <Button variant="primary" onClick={handleAddToCart}>
            Add to Cart
          </Button>

          
          {product.rating && (
            <div className="mt-3">
              <strong>Rating:</strong> ⭐ {product.rating.rate} ({product.rating.count} reviews)
            </div>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default ProductDetail;
 */