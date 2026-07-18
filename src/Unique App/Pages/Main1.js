import React, { useEffect, useState, useRef } from 'react';
import { Spinner, Button, Form, Container, Row, Col, Card } from 'react-bootstrap';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const MainPage = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [timer, setTimer] = useState(3);
  const navigate = useNavigate();
  const scrollRef = useRef(null);

  const slideDuration = 3000;

  // Handle search
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredProducts([]);
    } else {
      const term = searchTerm.toLowerCase();
      const results = allProducts.filter((product) =>
        product.name.toLowerCase().includes(term)
      );
      setFilteredProducts(results);
    }
  }, [searchTerm, allProducts]);

  // Auto-slide logic
  useEffect(() => {
    if (categories.length === 0 || searchTerm.trim()) return;

    const interval = setInterval(() => {
      handleNext();
    }, slideDuration);

    const countdown = setInterval(() => {
      setTimer((prev) => (prev > 1 ? prev - 1 : 3));
    }, 1000);

    return () => {
      clearInterval(interval);
      clearInterval(countdown);
    };
  }, [categories, index, searchTerm]);

  const handleNext = () => {
    const newIndex = (index + 1) % categories.length;
    setIndex(newIndex);
    scrollToIndex(newIndex);
    setTimer(3);
  };

  const handlePrev = () => {
    const newIndex = (index - 1 + categories.length) % categories.length;
    setIndex(newIndex);
    scrollToIndex(newIndex);
    setTimer(3);
  };

  const scrollToIndex = (idx) => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        left: idx * scrollRef.current.clientWidth,
        behavior: 'smooth',
      });
    }
  };

  // Fetch data from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('http://localhost:5000/products/get-Products');
        const products = res.data;

        setAllProducts(products);

        const uniqueCategories = {};
        products.forEach((product) => {
          if (product.category && !uniqueCategories[product.category]) {
            uniqueCategories[product.category] = product.image;
          }
        });

        const catList = Object.entries(uniqueCategories).map(([name, img]) => ({
          name,
          img,
        }));

        setCategories(catList);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching products:', error);
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div
      style={{
        height: '100vh',
        width: '100vw',
        display: 'flex',
        flexDirection: 'column',
        background: '#f8f9fa',
        overflow: 'hidden',
        padding:'40px',
      }}
    >
      <Container className="mt-3"   style={{   width: '40vw'}}>
        <Form.Control
          type="text"
          placeholder="🔍 Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </Container>

      {loading ? (
        <div className="d-flex justify-content-center align-items-center flex-grow-1">
          <Spinner animation="border" />
        </div>
      ) : searchTerm.trim() !== '' ? (
        <Container className="mt-4">
          <Row>
            {filteredProducts.length === 0 ? (
              <Col><p>No matching products found.</p></Col>
            ) : (
              filteredProducts.map((product) => (
                <Col key={product._id} md={4} sm={6} className="mb-4">
                  <Card
                    onClick={() => navigate(`/product/${product._id}`)}
                    style={{ cursor: 'pointer' }}
                  >
                    <Card.Img
                      variant="top"
                      src={product.image}
                      alt={product.name}
                      style={{ height: '200px', objectFit: 'contain' }}
                    />
                    <Card.Body>
                      <Card.Title>{product.name}</Card.Title>
                      <Card.Text>₹{product.price.toFixed(2)}</Card.Text>
                    </Card.Body>
                  </Card>
                </Col>
              ))
            )}
          </Row>
        </Container>
      ) : (
        <div
          style={{
            flexGrow: 1,
            display: 'flex',
            alignItems: 'center',
            position: 'relative',
          }}
        >
          <div
            ref={scrollRef}
            style={{
              display: 'flex',
              overflowX: 'hidden',
              scrollSnapType: 'x mandatory',
              width: '100%',
              height: '100%',
            }}
          >
            {categories.map((cat, idx) => (
              <div
                key={idx}
                onClick={() => navigate(`/category/${encodeURIComponent(cat.name)}`)}
                style={{
                  flex: '0 0 100%',
                  scrollSnapAlign: 'center',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  cursor: 'pointer',
                }}
              >
                <div
                  style={{
                    height: '50vh',
                    width: '50vw',
                    background: 'white',
                    borderRadius: '12px',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
                    padding: '15px',
                    textAlign: 'center',
                  }}
                >
                  <img
                    src={cat.img}
                    alt={cat.name}
                    style={{
                      width: '100%',
                      height: '80%',
                      objectFit: 'contain',
                    }}
                  />
                  <h2
                    style={{
                      marginTop: '10px',
                      fontSize: '1.5rem',
                      fontWeight: 'bold',
                      textTransform: 'capitalize',
                    }}
                  >
                    Category: {cat.name}
                  </h2>
                </div>
              </div>
            ))}
          </div>

          <Button
            variant="dark"
            onClick={handlePrev}
            style={{
              position: 'absolute',
              left: '20px',
              top: '50%',
              transform: 'translateY(-50%)',
            }}
          >
            ◀
          </Button>
          <Button
            variant="dark"
            onClick={handleNext}
            style={{
              position: 'absolute',
              right: '20px',
              top: '50%',
              transform: 'translateY(-50%)',
            }}
          >
            ▶
          </Button>

          <div
            style={{
              position: 'absolute',
              bottom: '20px',
              background: 'rgba(0,0,0,0.6)',
              color: '#fff',
              padding: '5px 15px',
              borderRadius: '20px',
              fontSize: '1rem',
            }}
          >
            Next slide in {timer}s
          </div>
        </div>
      )}
    </div>
  );
};

export default MainPage;
