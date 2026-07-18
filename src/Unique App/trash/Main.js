/* import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button, Spinner, Form, ListGroup } from 'react-bootstrap';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';
import { useCart } from '../Services/CartContext';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Main = () => {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [categories, setCategories] = useState([]);
  const [selectedCat, setSelectedCat] = useState('all');
  const [loading, setLoading] = useState(true);

  const { addToCart } = useCart();

  // Fetch all products and categories
  useEffect(() => {
    const fetchData = async () => {
      try {
        const prodRes = await axios.get('https://fakestoreapi.com/products');
        const catRes = await axios.get('https://fakestoreapi.com/products/categories');

        setProducts(prodRes.data);
        setFiltered(prodRes.data);
        setCategories(['all', ...catRes.data]);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching data:', err);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

    useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);
  // Filter products by search and category
  useEffect(() => {
    let filteredItems = [...products];

    if (selectedCat !== 'all') {
      filteredItems = filteredItems.filter((p) => p.category === selectedCat);
    }

    if (search.trim()) {
      const searchLower = search.toLowerCase();
      filteredItems = filteredItems.filter((p) =>
        p.title.toLowerCase().includes(searchLower)
      );
    }

    setFiltered(filteredItems);
  }, [search, selectedCat, products]);

  return (
    <Container fluid className="mt-5 pt-4">
      <Row>
        
        <Col md={2} className="bg-light pt-3">
          <h5>Categories</h5>
          <ListGroup variant="flush">
            {categories.map((cat, idx) => (
              <ListGroup.Item
                key={idx}
                action
                active={selectedCat === cat}
                onClick={() => setSelectedCat(cat)}
                style={{ textTransform: 'capitalize', cursor: 'pointer' }}
              >
                {cat}
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Col>

      
        <Col md={10}>
          <Container>
            <h2 className="mb-3">✨ Products</h2>

           
            <Form className="mb-4">
              <Form.Control
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ maxWidth: '500px', margin: '0 auto' }}
              />
            </Form>

            
            {loading ? (
              <div className="text-center">
                <Spinner animation="border" />
                <p>Loading products...</p>
              </div>
            ) : filtered.length > 0 ? (
              <Row>
                {filtered.map((product) => (
                  <Col md={4} sm={6} className="mb-4" key={product.id} data-aos="fade-left">
                    <Card className="h-100">
                        <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                      <Card.Img
                        variant="top"
                        src={product.image}
                        alt={product.title}
                        style={{ height: '200px', objectFit: 'contain' }}
                      />
                      <Card.Body>
                        <Card.Title>{product.title}</Card.Title>
                        <Card.Text>
                          {product.description.slice(0, 70)}...
                        </Card.Text>
                        <h5>₹{(product.price * 10).toFixed(2)}</h5>
                        <Button variant="primary" onClick={() => addToCart(product)} >Add to Cart</Button>
                      </Card.Body>
                      </Link>
                    </Card>
                  </Col>
                ))}
              </Row>
            ) : (
              <p className="text-muted text-center">No products found.</p>
            )}
          </Container>
        </Col>
      </Row>
    </Container>
  );
};

export default Main; */

import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button, Spinner, Form, ListGroup } from 'react-bootstrap';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';
import { useCart } from '../Services/CartContext';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Main = () => {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [categories, setCategories] = useState([]);
  const [selectedCat, setSelectedCat] = useState('all');
  const [loading, setLoading] = useState(true);

  const { addToCart } = useCart();

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch products
        const prodRes = await axios.get('https://dummyjson.com/products?limit=0');
        const productsData = prodRes.data.products;

        // Fetch categories
        /* const catRes = await axios.get('https://dummyjson.com/products/categories');
        let rawCategories = catRes.data;
        // Ensure categories are strings
        const cleanCategories = rawCategories.map((cat) => {
          if (typeof cat === 'string') return cat;
          if (typeof cat === 'object' && cat.name) return cat.name;
          return ''; // fallback if structure is unexpected
        }).filter(Boolean); // remove empty strings */

        const categorySet = new Set(productsData.map((prod) => prod.category));
       const cleanCategories = Array.from(categorySet);


        setProducts(productsData);
        setFiltered(productsData);
        setCategories(['all', ...cleanCategories]);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching data:', err);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  useEffect(() => {
    let filteredItems = [...products];

    if (selectedCat !== 'all') {
      filteredItems = filteredItems.filter((p) => p.category === selectedCat);
    }

    if (search.trim()) {
      const searchLower = search.toLowerCase();
      filteredItems = filteredItems.filter((p) =>
        p.title.toLowerCase().includes(searchLower)
      );
    }

    setFiltered(filteredItems);
  }, [search, selectedCat, products]);

  return (
    <Container fluid className="mt-5 pt-4">
      <Row>
        {/* Sidebar */}
        <Col md={2} className="bg-light pt-3">
          <h5>Categories</h5>
          <ListGroup variant="flush">
            {categories.map((cat, idx) => (
              <ListGroup.Item
                key={idx}
                action
                active={selectedCat === cat}
                onClick={() => setSelectedCat(cat)}
                style={{ textTransform: 'capitalize', cursor: 'pointer' }}
              >
                {cat}
              </ListGroup.Item>
            ))}
          </ListGroup>
        </Col>

        {/* Main Content */}
        <Col md={10}>
          <Container>
            <h2 className="mb-3">✨ Products</h2>

            {/* Search */}
            <Form className="mb-4">
              <Form.Control
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ maxWidth: '500px', margin: '0 auto' }}
              />
            </Form>

            {/* Loading Spinner */}
            {loading ? (
              <div className="text-center">
                <Spinner animation="border" />
                <p>Loading products...</p>
              </div>
            ) : filtered.length > 0 ? (
              <Row>
                {filtered.map((product) => (
                  <Col md={4} sm={6} className="mb-4" key={product.id} data-aos="fade-left">
                    <Card className="h-100">
                      <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                        <Card.Img
                          variant="top"
                          src={product.thumbnail}
                          alt={product.title}
                          style={{ height: '200px', objectFit: 'contain' }}
                        />
                        <Card.Body>
                          <Card.Title>{product.title}</Card.Title>
                          <Card.Text>
                            {product.description.slice(0, 70)}...
                          </Card.Text>
                          <h5>₹{(product.price * 10).toFixed(2)}</h5>
                          <Button variant="primary" onClick={() => addToCart(product)}>Add to Cart</Button>
                        </Card.Body>
                      </Link>
                    </Card>
                  </Col>
                ))}
              </Row>
            ) : (
              <p className="text-muted text-center">No products found.</p>
            )}
          </Container>
        </Col>
      </Row>
    </Container>
  );
};

export default Main;

