// src/Pages/HomePage.jsx
import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Spinner, Button } from 'react-bootstrap';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { FaHome } from 'react-icons/fa'; // Main page icon

import '../CSS/ProductListing.css'

const API_BASE = 'http://localhost:5000'; // Your local API

const HomePage = () => {
  const [categoryCards, setCategoryCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const offers = [
    {
      id: 1,
      image: 'https://img.freepik.com/premium-psd/black-friday-sale-social-media-post-instagram-post-web-banner-facebook-cover-template_220443-1071.jpg?w=2000',
      alt: 'Offer 1',
    },
    {
      id: 2,
      image: 'https://static.vecteezy.com/system/resources/previews/002/294/859/non_2x/flash-sale-web-banner-design-e-commerce-online-shopping-header-or-footer-banner-free-vector.jpg',
      alt: 'Offer 2',
    },
    {
      id: 3,
      image: 'https://static.vecteezy.com/system/resources/previews/004/299/835/original/online-shopping-on-phone-buy-sell-business-digital-web-banner-application-money-advertising-payment-ecommerce-illustration-search-free-vector.jpg',
      alt: 'Offer 3',
    },
  ];

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    fade: true,
    cssEase: 'linear',
  };

  useEffect(() => {
    const fetchCategoriesWithImages = async () => {
      try {
        const res = await axios.get(`${API_BASE}/products/get-Products`);
        const products = res.data;

        const categoryMap = new Map();

        products.forEach((product) => {
          const cat = product.category;
          if (cat && !categoryMap.has(cat)) {
            categoryMap.set(cat, product); // Use first product as thumbnail
          }
        });

        const cards = Array.from(categoryMap.entries()).map(([category, product]) => ({
          category,
          image: product.image,
        }));

        setCategoryCards(cards);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching categories:', err);
        setLoading(false);
      }
    };

    fetchCategoriesWithImages();
    AOS.init({ duration: 1000 });
  }, []);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
        <p>Loading categories...</p>
      </div>
    );
  }

  return (
    <div style={{ position: 'relative' }}>
      {/* Top-right Main Page Button */}
      <Button
        variant="light"
        onClick={() => navigate('/main')}
        style={{
          position: 'flex',
          top: 20,
          right: 20,
          zIndex: 999,
          boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
        }}
      >
        <FaHome />
        Main Page
      </Button>

      <Container fluid className="mt-5 pt-4">
        {/* Offers Slider */}
        <Slider {...sliderSettings}>
          {offers.map((offer) => (
            <div key={offer.id}>
              <img
                src={offer.image}
                alt={offer.alt}
                style={{
                  width: '100%',
                  maxHeight: '300px',
                  objectFit: 'cover',
                  borderRadius: 8,
                }}
              />
            </div>
          ))}
        </Slider>

        {/* Category Cards */}
        <Row className="justify-content-center mt-4">
          {categoryCards.map((cat) => (
            <Col key={cat.category} xs={6} sm={4} md={3} lg={2} className="mb-4">
              <Card
                onClick={() => navigate(`/category/${encodeURIComponent(cat.category)}`)}
                style={{ cursor: 'pointer', textTransform: 'capitalize' }}
                data-aos="fade-up"className="h-100 product-card"
                //className="text-center p-2 shadow-sm h-100 product-card"
              >
                <Card.Img
                  variant="top"
                  src={cat.image}
                  alt={cat.category}
                  style={{ height: '140px', objectFit: 'contain', padding: '10px' }}
                />
                <Card.Body>
                  <Card.Title style={{ fontSize: '1rem' }}>{cat.category}</Card.Title>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default HomePage;



/* import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button, Spinner, Form, ListGroup } from 'react-bootstrap';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';
import { useCart } from '../Services/CartContext';
import AOS from 'aos';
import 'aos/dist/aos.css';


const HomePage = () => {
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

        /* // Fetch categories
        const catRes = await axios.get('https://dummyjson.com/products/categories');
        let rawCategories = catRes.data;

        // Ensure categories are strings
        const cleanCategories = rawCategories.map((cat) => {
          if (typeof cat === 'string') return cat;
          if (typeof cat === 'object' && cat.name) return cat.name;
          return ''; // fallback if structure is unexpected
        }).filter(Boolean); // remove empty strings */

       /* const categorySet = new Set(productsData.map((prod) => prod.category));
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

export default HomePage;

 */

/* // HomePage.jsx
import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button, Spinner, Form, ListGroup } from 'react-bootstrap';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';
import { useCart } from '../Services/CartContext';
import AOS from 'aos';
import 'aos/dist/aos.css';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [categories, setCategories] = useState([]);
  const [selectedCat, setSelectedCat] = useState('all');
  const [loading, setLoading] = useState(true);

  const { addToCart } = useCart();

  // Helper function to safely render category strings
  const safeRender = (value) => {
    if (typeof value === 'string') return value;
    if (typeof value === 'object' && value !== null) {
      return value.name || value.slug || JSON.stringify(value);
    }
    return '';
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const prodRes = await axios.get('https://dummyjson.com/products?limit=0');
        const productsData = prodRes.data.products;

        // Extract unique categories safely
        const categorySet = new Set(productsData.map((prod) => safeRender(prod.category)));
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
      filteredItems = filteredItems.filter(
        (p) => safeRender(p.category) === selectedCat
      );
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
                {safeRender(cat)}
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
                          <Card.Text>
                            {product.description.slice(0, 70)}...
                          </Card.Text>
                          <h5>₹{(product.price * 10).toFixed(2)}</h5>
                          <Button
                            variant="primary"
                            onClick={(e) => {
                              e.preventDefault(); // Prevent navigating when clicking button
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
          </Container>
        </Col>
      </Row>
    </Container>
  );
};

export default HomePage; */

/* 
import React, { useEffect, useState } from 'react';
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Spinner,
  Form,
} from 'react-bootstrap';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';
import { useCart } from '../Services/CartContext';
import AOS from 'aos';
import 'aos/dist/aos.css';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [categories, setCategories] = useState([]);
  const [selectedCat, setSelectedCat] = useState('all');
  const [loading, setLoading] = useState(true);

  const { addToCart } = useCart();

  // Helper to safely render category strings
  const safeRender = (value) => {
    if (typeof value === 'string') return value;
    if (typeof value === 'object' && value !== null) {
      return value.name || value.slug || JSON.stringify(value);
    }
    return '';
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const prodRes = await axios.get(
          'https://dummyjson.com/products?limit=0'
        );
        const productsData = prodRes.data.products;

        // Extract unique categories safely
        const categorySet = new Set(
          productsData.map((prod) => safeRender(prod.category))
        );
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
      filteredItems = filteredItems.filter(
        (p) => safeRender(p.category) === selectedCat
      );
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
     
      <Row className="mb-4 justify-content-center">
        {categories.map((cat) => {
          const catName = safeRender(cat);
          const isSelected = selectedCat === catName;

          return (
            <Col key={catName} xs={6} sm={4} md={2} className="mb-3">
              <Card
                onClick={() => setSelectedCat(catName)}
                style={{
                  cursor: 'pointer',
                  border: isSelected ? '3px solid #007bff' : '1px solid #ddd',
                  backgroundColor: isSelected ? '#e7f1ff' : 'white',
                  textTransform: 'capitalize',
                  userSelect: 'none',
                  height: '100%',
                }}
                className="h-100 d-flex flex-column justify-content-center align-items-center"
              >
                <Card.Body className="text-center p-3">
                  <Card.Title>{catName}</Card.Title>
                </Card.Body>
              </Card>
            </Col>
          );
        })}
      </Row>

   
      <Row className="mb-4 justify-content-center">
        <Col xs={12} md={6}>
          <Form>
            <Form.Control
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </Form>
        </Col>
      </Row>

      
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
                        e.preventDefault(); // Prevent navigating when clicking button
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
    </Container>
  );
};

export default HomePage; */

// import React, { useEffect, useState } from 'react';
// import { Container, Row, Col, Card, Spinner } from 'react-bootstrap';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';
// import AOS from 'aos';
// import 'aos/dist/aos.css';
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// const HomePage = () => {
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   const offers = [
//   { id: 1, image: 'https://img.freepik.com/premium-psd/black-friday-sale-social-media-post-instagram-post-web-banner-facebook-cover-template_220443-1071.jpg?w=2000', alt: 'Offer 1' },
//   { id: 2, image: 'https://static.vecteezy.com/system/resources/previews/002/294/859/non_2x/flash-sale-web-banner-design-e-commerce-online-shopping-header-or-footer-banner-free-vector.jpg', alt: 'Offer 2' },
//   { id: 3, image: 'https://static.vecteezy.com/system/resources/previews/004/299/835/original/online-shopping-on-phone-buy-sell-business-digital-web-banner-application-money-advertising-payment-ecommerce-illustration-search-free-vector.jpg', alt: 'Offer 3' },
// ];

// const sliderSettings = {
//     dots: true,
//     infinite: true,
//     speed: 600,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 3000,
//     fade: true,
//     cssEase: 'linear',
//   };

//   // Helper to get string from category object or string
//   const safeRender = (value) => {
//     if (typeof value === 'string') return value;
//     if (typeof value === 'object' && value !== null) {
//       return value.name || value.slug || JSON.stringify(value);
//     }
//     return '';
//   };

//   useEffect(() => {
//     const fetchCategories = async () => {
//       try {
//         // Fetch products to extract categories (dummyjson doesn't have separate categories API)
//         const prodRes = await axios.get('https://dummyjson.com/products?limit=0');
//         const productsData = prodRes.data.products;
//         const categorySet = new Set(productsData.map((p) => safeRender(p.category)));
//         setCategories(Array.from(categorySet));
//         setLoading(false);
//       } catch (err) {
//         console.error(err);
//         setLoading(false);
//       }
//     };

//     fetchCategories();
//     AOS.init({ duration: 1000 });
//   }, []);

//   if (loading) {
//     return (
//       <div className="text-center mt-5">
//         <Spinner animation="border" />
//         <p>Loading categories...</p>
//       </div>
//     );
//   }

//   return (
//     <Container fluid className="mt-5 pt-4">

//        <Slider {...sliderSettings}>
//         {offers.map(offer => (
//           <div key={offer.id}>
//             <img
//               src={offer.image}
//               alt={offer.alt}
//               style={{ width: '100%', maxHeight: '300px', objectFit: 'cover', borderRadius: 8 }}
//             />
//           </div>
//         ))}
//       </Slider>

//       <Row className="justify-content-center">
//         {categories.map((cat) => {
//           const catName = safeRender(cat);
//           return (
//             <Col key={catName} xs={6} sm={4} md={3} lg={2} className="mb-4">
//               <Card
//                 onClick={() => navigate(`/category/${encodeURIComponent(catName)}`)}
//                 style={{ cursor: 'pointer', textTransform: 'capitalize' }}
//                 data-aos="fade-up"
//                 className="text-center p-3"
//               >
//                 <Card.Body>
//                   <Card.Title>{catName}</Card.Title>
//                 </Card.Body>
//               </Card>
//             </Col>
//           );
//         })}
//       </Row>
//     </Container>
//   );
// };

// export default HomePage;


// import React, { useEffect, useState } from 'react';
// import { Container, Row, Col, Card, Spinner } from 'react-bootstrap';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';
// import AOS from 'aos';
// import 'aos/dist/aos.css';
// import Slider from 'react-slick';
// import 'slick-carousel/slick/slick.css';
// import 'slick-carousel/slick/slick-theme.css';

// const HomePage = () => {
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   const offers = [
//     {
//       id: 1,
//       image:
//         'https://img.freepik.com/premium-psd/black-friday-sale-social-media-post-instagram-post-web-banner-facebook-cover-template_220443-1071.jpg?w=2000',
//       alt: 'Offer 1',
//     },
//     {
//       id: 2,
//       image:
//         'https://static.vecteezy.com/system/resources/previews/002/294/859/non_2x/flash-sale-web-banner-design-e-commerce-online-shopping-header-or-footer-banner-free-vector.jpg',
//       alt: 'Offer 2',
//     },
//     {
//       id: 3,
//       image:
//         'https://static.vecteezy.com/system/resources/previews/004/299/835/original/online-shopping-on-phone-buy-sell-business-digital-web-banner-application-money-advertising-payment-ecommerce-illustration-search-free-vector.jpg',
//       alt: 'Offer 3',
//     },
//   ];

//   const sliderSettings = {
//     dots: true,
//     infinite: true,
//     speed: 600,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 3000,
//     fade: true,
//     cssEase: 'linear',
//   };

//   const safeRender = (value) => {
//     if (typeof value === 'string') return value;
//     if (typeof value === 'object' && value !== null) {
//       return value.name || value.slug || JSON.stringify(value);
//     }
//     return '';
//   };

//   // Map categories to icons (customize based on your actual categories)
//   const categoryImages = {
//     smartphones: '',
//     laptops: '/Assets/Images/p',
//     fragrances: '/icons/fragrances.png',
//     skincare: '',
//     groceries: '/icons/groceries.png',
//     'home-decoration': '/icons/home-decoration.png',
//     furniture: '/icons/furniture.png',
//     tops: '/icons/tops.png',
//     'womens-dresses': '/icons/womens-dresses.png',
//     'womens-shoes': '/icons/womens-shoes.png',
//     'mens-shirts': '/icons/mens-shirts.png',
//     'mens-shoes': '/icons/mens-shoes.png',
//     'mens-watches': '/icons/mens-watches.png',
//     'womens-watches': '/icons/womens-watches.png',
//     'womens-bags': '/icons/womens-bags.png',
//     'womens-jewellery': '/icons/womens-jewellery.png',
//     sunglasses: '/icons/sunglasses.png',
//     automotive: '/icons/automotive.png',
//     motorcycle: '/icons/motorcycle.png',
//     lighting: '/icons/lighting.png',
//   };

//   useEffect(() => {
//     const fetchCategories = async () => {
//       try {
//         const prodRes = await axios.get('https://dummyjson.com/products?limit=0');
//         const productsData = prodRes.data.products;
//         const categorySet = new Set(productsData.map((p) => safeRender(p.category)));
//         setCategories(Array.from(categorySet));
//         setLoading(false);
//       } catch (err) {
//         console.error(err);
//         setLoading(false);
//       }
//     };

//     fetchCategories();
//     AOS.init({ duration: 1000 });
//   }, []);

//   if (loading) {
//     return (
//       <div className="text-center mt-5">
//         <Spinner animation="border" />
//         <p>Loading categories...</p>
//       </div>
//     );
//   }

//   return (
//     <Container fluid className="mt-5 pt-4">
//       {/* Offer Slider */}
//       <Slider {...sliderSettings}>
//         {offers.map((offer) => (
//           <div key={offer.id}>
//             <img
//               src={offer.image}
//               alt={offer.alt}
//               style={{ width: '100%', maxHeight: '300px', objectFit: 'cover', borderRadius: 8 }}
//             />
//           </div>
//         ))}
//       </Slider>

//       {/* Category Cards */}
//       <Row className="justify-content-center mt-4">
//         {categories.map((cat) => {
//           const catName = safeRender(cat);
//           const imagePath = categoryImages[catName] || '/icons/default.png';
//           return (
//             <Col key={catName} xs={6} sm={4} md={3} lg={2} className="mb-4">
//               <Card
//                 onClick={() => navigate(`/category/${encodeURIComponent(catName)}`)}
//                 style={{ cursor: 'pointer', textTransform: 'capitalize', minHeight: 200 }}
//                 data-aos="fade-up"
//                 className="text-center p-3"
//               >
//                 <Card.Body>
//                   <img
//                     src={imagePath}
//                     alt={catName}
//                     style={{
//                       width: '60px',
//                       height: '60px',
//                       objectFit: 'contain',
//                       marginBottom: '10px',
//                     }}
//                   />
//                   <Card.Title style={{ fontSize: '1rem' }}>{catName}</Card.Title>
//                 </Card.Body>
//               </Card>
//             </Col>
//           );
//         })}
//       </Row>
//     </Container>
//   );
// };

// export default HomePage;

// // src/Pages/HomePage.jsx
// import React, { useEffect, useState } from 'react';
// import { Container, Row, Col, Card, Spinner } from 'react-bootstrap';
// import axios from 'axios';
// import { useNavigate } from 'react-router-dom';
// import AOS from 'aos';
// import 'aos/dist/aos.css';
// import Slider from 'react-slick';
// import 'slick-carousel/slick/slick.css';
// import 'slick-carousel/slick/slick-theme.css';

// const HomePage = () => {
//   const [categoryCards, setCategoryCards] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   const offers = [
//     {
//       id: 1,
//       image:
//         'https://img.freepik.com/premium-psd/black-friday-sale-social-media-post-instagram-post-web-banner-facebook-cover-template_220443-1071.jpg?w=2000',
//       alt: 'Offer 1',
//     },
//     {
//       id: 2,
//       image:
//         'https://static.vecteezy.com/system/resources/previews/002/294/859/non_2x/flash-sale-web-banner-design-e-commerce-online-shopping-header-or-footer-banner-free-vector.jpg',
//       alt: 'Offer 2',
//     },
//     {
//       id: 3,
//       image:
//         'https://static.vecteezy.com/system/resources/previews/004/299/835/original/online-shopping-on-phone-buy-sell-business-digital-web-banner-application-money-advertising-payment-ecommerce-illustration-search-free-vector.jpg',
//       alt: 'Offer 3',
//     },
//   ];

//   const sliderSettings = {
//     dots: true,
//     infinite: true,
//     speed: 600,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 3000,
//     fade: true,
//     cssEase: 'linear',
//   };

//   useEffect(() => {
//     const fetchCategoriesWithImages = async () => {
//       try {
//         const res = await axios.get('https://dummyjson.com/products?limit=0');
//         const products = res.data.products;

//         // Create a map: category -> first product
//         const categoryMap = new Map();

//         products.forEach((product) => {
//           const cat = product.category;
//           if (!categoryMap.has(cat)) {
//             categoryMap.set(cat, product); // first product for that category
//           }
//         });

//         // Convert Map to Array of objects
//         const cards = Array.from(categoryMap.entries()).map(([category, product]) => ({
//           category,
//           thumbnail: product.thumbnail,
//         }));

//         setCategoryCards(cards);
//         setLoading(false);
//       } catch (err) {
//         console.error(err);
//         setLoading(false);
//       }
//     };

//     fetchCategoriesWithImages();
//     AOS.init({ duration: 1000 });
//   }, []);

//   if (loading) {
//     return (
//       <div className="text-center mt-5">
//         <Spinner animation="border" />
//         <p>Loading categories...</p>
//       </div>
//     );
//   }

//   return (
//     <Container fluid className="mt-5 pt-4">
//       {/* Slider */}
//       <Slider {...sliderSettings}>
//         {offers.map((offer) => (
//           <div key={offer.id}>
//             <img
//               src={offer.image}
//               alt={offer.alt}
//               style={{
//                 width: '100%',
//                 maxHeight: '300px',
//                 objectFit: 'cover',
//                 borderRadius: 8,
//               }}
//             />
//           </div>
//         ))}
//       </Slider>

//       {/* Category Cards */}
//       <Row className="justify-content-center mt-4">
//         {categoryCards.map((cat) => (
//           <Col key={cat.category} xs={6} sm={4} md={3} lg={2} className="mb-4">
//             <Card
//               onClick={() => navigate(`/category/${encodeURIComponent(cat.category)}`)}
//               style={{ cursor: 'pointer', textTransform: 'capitalize' }}
//               data-aos="fade-up"
//               className="text-center p-2 shadow-sm h-100"
//             >
//               <Card.Img
//                 variant="top"
//                 src={cat.thumbnail}
//                 alt={cat.category}
//                 style={{ height: '140px', objectFit: 'contain', padding: '10px' }}
//               />
//               <Card.Body>
//                 <Card.Title style={{ fontSize: '1rem' }}>{cat.category}</Card.Title>
//               </Card.Body>
//             </Card>
//           </Col>
//         ))}
//       </Row>
//     </Container>
//   );
// };

// export default HomePage;

