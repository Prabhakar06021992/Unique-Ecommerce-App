import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import Slider from "react-slick";
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Dummy data for offers and categories
const offers = [
  { id: 1, image: 'https://img.freepik.com/premium-psd/black-friday-sale-social-media-post-instagram-post-web-banner-facebook-cover-template_220443-1071.jpg?w=2000', alt: 'Offer 1' },
  { id: 2, image: 'https://static.vecteezy.com/system/resources/previews/002/294/859/non_2x/flash-sale-web-banner-design-e-commerce-online-shopping-header-or-footer-banner-free-vector.jpg', alt: 'Offer 2' },
  { id: 3, image: 'https://static.vecteezy.com/system/resources/previews/004/299/835/original/online-shopping-on-phone-buy-sell-business-digital-web-banner-application-money-advertising-payment-ecommerce-illustration-search-free-vector.jpg', alt: 'Offer 3' },
];

const categories = [
  { id: 1, name: 'Electronics', image: 'https://static.vecteezy.com/system/resources/previews/029/783/763/large_2x/collection-of-makeup-products-and-brushes-glamorous-beauty-essentials-free-photo.jpg', route: '/category/electronics' },
  { id: 2, name: 'Clothing', image: 'https://via.placeholder.com/200?text=Clothing', route: '/category/clothing' },
  { id: 3, name: 'Home Appliances', image: 'https://via.placeholder.com/200?text=Home+Appliances', route: '/category/home-appliances' },
  { id: 4, name: 'Books', image: 'https://via.placeholder.com/200?text=Books', route: '/category/books' },
];

const Dashboard = () => {
  const navigate = useNavigate();

  // Settings for react-slick slider (offers slider)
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

  const handleCategoryClick = (route) => {
    navigate(route);
  };

  return (
    <Container className="mt-4">
      <h2>----</h2>
      <Slider {...sliderSettings}>
        {offers.map(offer => (
          <div key={offer.id}>
            <img
              src={offer.image}
              alt={offer.alt}
              style={{ width: '100%', maxHeight: '300px', objectFit: 'cover', borderRadius: 8 }}
            />
          </div>
        ))}
      </Slider>

      <h2 className="mt-5 mb-4">Categories</h2>
      <Row>
        {categories.map(cat => (
          <Col key={cat.id} xs={12} sm={6} md={4} lg={3} className="mb-4">
            <Card 
              onClick={() => handleCategoryClick(cat.route)} 
              style={{ cursor: 'pointer', transition: 'transform 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              <Card.Img variant="top" src={cat.image} style={{ height: '180px', objectFit: 'cover' }} />
              <Card.Body>
                <Card.Title>{cat.name}</Card.Title>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Dashboard;
