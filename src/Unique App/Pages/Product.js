import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Spinner } from 'react-bootstrap';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useCart } from '../Services/CartContext';
import '../CSS/ProductListing.css'

const ProductDetail = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        // UPDATED API URL
        const res = await axios.get(`http://localhost:5000/products/get-Products/${productId}`);
        setProduct(res.data);
      } catch (error) {
        console.error('Error fetching product:', error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [productId]);

  if (loading) {
    return (
      <Container className="text-center mt-5 pt-4">
        <Spinner animation="border" />
        <p>Loading product details...</p>
      </Container>
    );
  }

  if (!product) {
    return (
      <Container className="text-center mt-5 pt-4">
        <p>Product not found.</p>
        <Link to="/">Back to Home</Link>
      </Container>
    );
  }

  // Helper function to safely get string from object or string
  const getString = (value) => {
    if (typeof value === 'string') return value;
    if (typeof value === 'object' && value !== null) {
      return value.name || value.slug || JSON.stringify(value);
    }
    return '';
  };

  return (
    <Container className="mt-5 pt-4">
      <Row>
        <Col md={6}>
          <Card className='product-card'>
            <Card.Img
              variant="top"
              src={product.thumbnail}
              alt={product.title}
              style={{ height: '400px', objectFit: 'contain' }}
            />
          </Card>
          <Row className="mt-3">
            {product.images && product.images.map((img, idx) => (
              <Col xs={3} key={idx} className="mb-2">
                <img
                  src={img}
                  alt={`${product.title} ${idx + 1}`}
                  style={{ width: '100%', height: '80px', objectFit: 'contain', cursor: 'pointer' }}
                  onClick={() => setProduct((prev) => ({ ...prev, thumbnail: img }))}
                />
              </Col>
            ))}
          </Row>
        </Col>

        <Col md={6}>
          <h2>{product.title}</h2>
          <p className="text-muted" style={{ textTransform: 'capitalize' }}>
            {getString(product.category)}
          </p>
          <h4>₹{(product.price * 10).toFixed(2)}</h4>
          <p>{product.description}</p>

          <p><strong>Brand:</strong> {getString(product.brand)}</p>
          <p><strong>Rating:</strong> {product.rating} / 5</p>
          <p><strong>Stock:</strong> {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}</p>

          <Button
            variant="primary"
            disabled={product.stock === 0}
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </Button>

          <div className="mt-4">
            <Link to="/">← Back to Home</Link>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default ProductDetail;


/* import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Spinner } from 'react-bootstrap';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useCart } from '../Services/CartContext';

const ProductDetail = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`https://dummyjson.com/products/${productId}`);
        setProduct(res.data);
      } catch (error) {
        console.error('Error fetching product:', error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [productId]);

  if (loading) {
    return (
      <Container className="text-center mt-5 pt-4">
        <Spinner animation="border" />
        <p>Loading product details...</p>
      </Container>
    );
  }

  if (!product) {
    return (
      <Container className="text-center mt-5 pt-4">
        <p>Product not found.</p>
        <Link to="/">Back to Home</Link>
      </Container>
    );
  }

  // Helper function to safely get string from object or string
  const getString = (value) => {
    if (typeof value === 'string') return value;
    if (typeof value === 'object' && value !== null) {
      // Try common keys
      return value.name || value.slug || JSON.stringify(value);
    }
    return '';
  };

  return (
    <Container className="mt-5 pt-4">
      <Row>
        <Col md={6}>
          <Card>
            <Card.Img
              variant="top"
              src={product.thumbnail}
              alt={product.title}
              style={{ height: '400px', objectFit: 'contain' }}
            />
          </Card>
          <Row className="mt-3">
            {product.images && product.images.map((img, idx) => (
              <Col xs={3} key={idx} className="mb-2">
                <img
                  src={img}
                  alt={`${product.title} ${idx + 1}`}
                  style={{ width: '100%', height: '80px', objectFit: 'contain', cursor: 'pointer' }}
                  onClick={() => setProduct((prev) => ({ ...prev, thumbnail: img }))}
                />
              </Col>
            ))}
          </Row>
        </Col>

        <Col md={6}>
          <h2>{product.title}</h2>
          <p className="text-muted" style={{ textTransform: 'capitalize' }}>{getString(product.category)}</p>
          <h4>₹{(product.price * 10).toFixed(2)}</h4>
          <p>{product.description}</p>

          <p><strong>Brand:</strong> {getString(product.brand)}</p>
          <p><strong>Rating:</strong> {product.rating} / 5</p>
          <p><strong>Stock:</strong> {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}</p>

          <Button
            variant="primary"
            disabled={product.stock === 0}
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </Button>

          <div className="mt-4">
            <Link to="/">← Back to Home</Link>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default ProductDetail;
 */