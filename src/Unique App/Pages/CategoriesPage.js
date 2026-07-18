import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button, Spinner } from 'react-bootstrap';
import axios from 'axios';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useCart } from '../Services/CartContext';
import AOS from 'aos';
import 'aos/dist/aos.css';
import '../CSS/ProductListing.css'

const CategoryPage = () => {
  const { categoryName } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategoryProducts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/products/get-Products');
        const allProducts = res.data;

        // Filter products by category (case-insensitive)
        const filtered = allProducts.filter(
          (product) =>
            product.category.toLowerCase() === decodeURIComponent(categoryName).toLowerCase()
        );

        setProducts(filtered);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching products:', err);
        setLoading(false);
      }
    };

    fetchCategoryProducts();
    AOS.init({ duration: 1000 });
  }, [categoryName]);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
        <p>Loading products in {categoryName}...</p>
      </div>
    );
  }

  return (
    <Container fluid className="mt-4 pt-4">
      <h2 className="mb-4 text-capitalize">Category: {categoryName}</h2>
      <Row>
        {products.length === 0 ? (
          <p>No products found in this category.</p>
        ) : (
          products.map((product) => (
            <Col md={4} sm={6} className="mb-4" key={product._id} data-aos="fade-left">
              <Card className="h-100 product-card">
                <Link
                  to={`/product/${product._id}`}
                  style={{ textDecoration: 'none', color: 'inherit' }}
                >
                  <Card.Img
                    variant="top"
                    src={product.image}
                    alt={product.name}
                    style={{ height: '200px', objectFit: 'contain' }}
                  />
                  <Card.Body>
                    <Card.Title>{product.name}</Card.Title>
                    <Card.Text>{product.description?.slice(0, 70)}...</Card.Text>
                    <h5>₹{product.price.toFixed(2)}</h5>
                   {/*  <Button
                      variant="primary"
                      onClick={(e) => {
                        e.preventDefault();
                        addToCart(product);
                      }}
                    >
                      Add to Cart
                    </Button> */}
                  </Card.Body>
                </Link>
              </Card>
            </Col>
          ))
        )}
      </Row>
    </Container>
  );
};

export default CategoryPage;


/* import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button, Spinner } from 'react-bootstrap';
import axios from 'axios';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../Services/CartContext';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useNavigate } from 'react-router-dom';

const CategoryPage = () => {
  const { categoryName } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
   const navigate = useNavigate();



  useEffect(() => {
    const fetchCategoryProducts = async () => {
      try {
        const res = await axios.get(`https://dummyjson.com/products/category/${encodeURIComponent(categoryName)}`);
        setProducts(res.data.products);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setLoading(false);
      }
    };
    fetchCategoryProducts();
    AOS.init({ duration: 1000 });
  }, [categoryName]);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
        <p>Loading products in {categoryName}...</p>
      </div>
    );
  }

       const handleAddToCart = (e) => {
        e.preventDefault();
        navigate('/cart');
    // You could update a cart context or local storage here
  };

  return (
    <Container fluid className="mt-4 pt-4">
      <h2 className="mb-4 text-capitalize">Category: {categoryName}</h2>
      <Row>
        {products.length === 0 ? (
          <p>No products found in this category.</p>
        ) : (
          products.map((product) => (
            <Col md={4} sm={6} className="mb-4" key={product.id} data-aos="fade-left">
              <Card className="h-100">
                <Link
                  to={`/product/${product.id}`}
                  style={{ textDecoration: 'none', color: 'inherit' }}
                >
                  <Card.Img
                    variant="top"
                    src={product.thumbnail}
                    alt={product.title}
                    style={{ height: '200px', objectFit: 'contain' }}
                  />
                  <Card.Body>
                    <Card.Title>{product.title}</Card.Title>
                    <Card.Text>{product.description.slice(0, 70)}...</Card.Text>
                    <h5>₹{(product.price * 10).toFixed(2)}</h5>
                    <Button
                      variant="primary"
                      onClick={(e) => {
                        e.preventDefault();
                        addToCart(product);
                      }}
                    >
                      Add to Cart
                    </Button>
                  </Card.Body>
                </Link>
              </Card>
            </Col>
          ))
        )}
      </Row>
    </Container>
  );
};

export default CategoryPage;
 */