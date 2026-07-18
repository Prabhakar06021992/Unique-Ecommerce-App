/* import React, { useEffect, useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Spinner,
  Form,
} from "react-bootstrap";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import { useCart } from "../Services/CartContext";
import AOS from "aos";
import "aos/dist/aos.css";

const Main = () => {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [categories, setCategories] = useState([]);
  const [selectedCat, setSelectedCat] = useState("all");
  const [loading, setLoading] = useState(true);

  const { addToCart } = useCart();

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch products
        const prodRes = await axios.get(
          "https://dummyjson.com/products?limit=0"
        );
        const productsData = prodRes.data.products;

        const categorySet = new Set(productsData.map((prod) => prod.category));
        const cleanCategories = Array.from(categorySet);

        setProducts(productsData);
        setFiltered(productsData);
        setCategories(["all", ...cleanCategories]);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching data:", err);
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

    if (selectedCat !== "all") {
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
       
        <Col md={12} className="mb-3">
          <h5>Categories</h5>
          <div
            style={{
              display: "flex",
              overflowX: "auto",
              gap: "10px",
              paddingBottom: "10px",
              whiteSpace: "nowrap",
            }}
          >
            {categories.map((cat, idx) => (
              <Button
                key={idx}
                variant={selectedCat === cat ? "primary" : "outline-primary"}
                onClick={() => setSelectedCat(cat)}
                style={{ textTransform: "capitalize", flex: "0 0 auto" }}
              >
                {cat}
              </Button>
            ))}
          </div>
        </Col>

    
        <Col md={12} className="mb-4">
          <Form>
            <Form.Control
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ maxWidth: "500px", margin: "0 auto" }}
            />
          </Form>
        </Col>

        
        <Col md={12}>
          {loading ? (
            <div className="text-center">
              <Spinner animation="border" />
              <p>Loading products...</p>
            </div>
          ) : filtered.length > 0 ? (
            <Row>
              {filtered.map((product) => (
                <Col
                  md={4}
                  sm={6}
                  className="mb-4"
                  key={product.id}
                  data-aos="fade-left"
                >
                  <Card className="h-100">
                    <Link
                      to={`/product/${product.id}`}
                      style={{ textDecoration: "none", color: "inherit" }}
                    >
                      <Card.Img
                        variant="top"
                        src={product.thumbnail}
                        alt={product.title}
                        style={{ height: "200px", objectFit: "contain" }}
                      />
                      <Card.Body>
                        <Card.Title>{product.title}</Card.Title>
                        <Card.Text>
                          {product.description.slice(0, 70)}...
                        </Card.Text>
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
              ))}
            </Row>
          ) : (
            <p className="text-muted text-center">No products found.</p>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default Main;
 */
/* import React, { useEffect, useState, useRef } from 'react';
import { Container, Spinner } from 'react-bootstrap';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import AOS from 'aos';
import 'aos/dist/aos.css';

const MainPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const scrollRef = useRef(null);

  // Auto scroll effect
  useEffect(() => {
    const scrollInterval = setInterval(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollBy({
          left: 250,
          behavior: 'smooth'
        });

        // If reached end → go back to start
        if (
          scrollRef.current.scrollLeft + scrollRef.current.clientWidth >=
          scrollRef.current.scrollWidth
        ) {
          scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
        }
      }
    }, 2000);

    return () => clearInterval(scrollInterval);
  }, []);

  useEffect(() => {
    AOS.init({ duration: 2000 });

    const fetchCategories = async () => {
      try {
        const prodRes = await axios.get('https://dummyjson.com/products?limit=0');
        const productsData = prodRes.data.products;

        // Map categories with an image from the first product in that category
        const categoryMap = {};
        productsData.forEach((prod) => {
          if (!categoryMap[prod.category]) {
            categoryMap[prod.category] = prod.thumbnail;
          }
        });

        setCategories(
          Object.entries(categoryMap).map(([name, img]) => ({ name, img }))
        );

        setLoading(false);
      } catch (err) {
        console.error('Error fetching categories:', err);
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <Container className="mt-5">
      <h2 className="mb-4">Shop by Category</h2>

      {loading ? (
        <Spinner animation="border" />
      ) : (
        <div
          ref={scrollRef}
          style={{
            display: 'flex',
            overflowX: 'auto',
            gap: '20px',
            padding: '10px 0',
            scrollbarWidth: 'none'
          }}
        >
          {categories.map((cat, idx) => (
            <div
              key={idx}
              onClick={() => navigate(`/category/${cat.name}`)}
              style={{
                minWidth: '250px',
                height: '250px',
                borderRadius: '15px',
                overflow: 'hidden',
                position: 'relative',
                cursor: 'pointer',
                flex: '0 0 auto',
                boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
              }}
              data-aos="zoom-in"
            >
              <img
                src={cat.img}
                alt={cat.name}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  filter: 'brightness(70%)'
                }}
              />
              <h4
                style={{
                  position: 'absolute',
                  bottom: '10px',
                  left: '10px',
                  color: 'white',
                  backgroundColor: 'rgba(0,0,0,0.5)',
                  padding: '5px 10px',
                  borderRadius: '8px',
                  textTransform: 'capitalize'
                }}
              >
                {cat.name}
              </h4>
            </div>
          ))}
        </div>
      )}
    </Container>
  );
};

export default MainPage; */
/* 
import React, { useEffect, useState, useRef } from 'react';
import { Spinner, Button } from 'react-bootstrap';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const MainPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [timer, setTimer] = useState(3); // countdown in seconds
  const navigate = useNavigate();
  const scrollRef = useRef(null);

  const slideDuration = 3000; // 3 seconds

  // Auto-scroll
  useEffect(() => {
    if (categories.length === 0) return;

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
  }, [categories, index]);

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

  // Fetch categories
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get('https://dummyjson.com/products?limit=0');
        const products = res.data.products;

        const uniqueCategories = {};
        products.forEach((p) => {
          if (!uniqueCategories[p.category]) {
            uniqueCategories[p.category] = p.thumbnail;
          }
        });

        setCategories(
          Object.entries(uniqueCategories).map(([name, img]) => ({
            name,
            img,
          }))
        );
        setLoading(false);
      } catch (error) {
        console.error('Error fetching categories:', error);
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return (
    <div
      style={{
        height: '100vh',
        width: '100vw',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: '#f0f0f0',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {loading ? (
        <Spinner animation="border" />
      ) : (
        <>
          
          <div
            ref={scrollRef}
            style={{
              display: 'flex',
              overflowX: 'hidden',
              scrollSnapType: 'x mandatory',
              height: '100%',
              width: '100%',
            }}
          >
            {categories.map((cat, idx) => (
              <div
                key={idx}
                onClick={() => navigate(`/category/${cat.name}`)}
                style={{
                  flex: '0 0 100%',
                  height: '100%',
                  width: '100%',
                  scrollSnapAlign: 'center',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <div
                  style={{
                    height: '50vh',
                    width: '50vw',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    background: 'white',
                    borderRadius: '12px',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
                    padding: '15px',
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
                    category :  {cat.name}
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
        </>
      )}
    </div>
  );
};

export default MainPage; */




