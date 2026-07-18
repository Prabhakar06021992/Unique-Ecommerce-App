import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Container, Spinner, Button, Form } from 'react-bootstrap';
import { useCart } from '../Services/CartContext';
import AuthModal from '../Pages/AuthModal';
import '../CSS/ProductDetails.css';

const Products = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token')); // ✅ Persisted login check

  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    e.preventDefault();

    if (!isLoggedIn) {
      setShowAuthModal(true);  // Show AuthModal if not logged in
      return;
    }

    addToCart(product, qty);
    navigate('/cart');
  };

  const handleLoginSuccess = (token, role) => {
    localStorage.setItem('token', token); // Persist token
    setIsLoggedIn(true);                 // Set login state
    setShowAuthModal(false);
  };

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get('http://localhost:5000/products/get-Products');
        const products = res.data;

        const foundProduct = products.find((p) => p._id === productId);
        setProduct(foundProduct);
      } catch (err) {
        console.error('Failed to fetch product', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
        <p>Loading product...</p>
      </div>
    );
  }

  if (!product) return <p className="text-center mt-5">Product not found.</p>;

  return (
    <Container className="mt-5 d-flex flex-column align-items-center">

      <div className="product-card flip-card shadow-lg">
        <div className="flip-card-inner">

          <div className="flip-card-front d-flex flex-column align-items-center justify-content-center p-3">
            <img src={product.image} alt={product.name} className="product-img" />
            <h4 className="mt-3">{product.name}</h4>
            <h5 className="text-success">₹{product.price.toFixed(2)}</h5>
          </div>

          <div className="flip-card-back d-flex flex-column justify-content-between p-3">
            <div>
              <h4>{product.name}</h4>
              <p className="text-muted">{product.description}</p>
              <Form.Group className="mb-3">
                <Form.Label>Quantity</Form.Label>
                <Form.Control
                  type="number"
                  min="1"
                  value={qty}
                  onChange={(e) => setQty(parseInt(e.target.value) || 1)}
                  className="qty-input"
                />
              </Form.Group>
            </div>

            <Button variant="primary" className="w-100 add-btn" onClick={handleAddToCart}>
              Add {qty} to Cart 🛒
            </Button>
          </div>
        </div>
      </div>

      <AuthModal
        show={showAuthModal}
        type="login"
        onClose={() => setShowAuthModal(false)}
        onLoginSuccess={handleLoginSuccess}
      />
    </Container>
  );
};

export default Products;



/* import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Container, Spinner, Button, Form } from 'react-bootstrap';
import { useCart } from '../Services/CartContext';
import '../CSS/ProductDetails.css'; // <-- custom styles

const Products = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);

  const { addToCart } = useCart();
  const navigate = useNavigate();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product, qty);
    navigate('/cart');
  };

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get('http://localhost:5000/products/get-Products');
        const products = res.data;

        const foundProduct = products.find((p) => p._id === productId);
        setProduct(foundProduct);
      } catch (err) {
        console.error('Failed to fetch product', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
        <p>Loading product...</p>
      </div>
    );
  }

  if (!product) return <p className="text-center mt-5">Product not found.</p>;

  return (
    <Container className="mt-5 d-flex justify-content-center">
      <div className="product-card flip-card shadow-lg">
        <div className="flip-card-inner">
          
          <div className="flip-card-front d-flex flex-column align-items-center justify-content-center p-3">
            <img
              src={product.image}
              alt={product.name}
              className="product-img"
            />
            <h4 className="mt-3">{product.name}</h4>
            <h5 className="text-success">₹{product.price.toFixed(2)}</h5>
          </div>

          
          <div className="flip-card-back d-flex flex-column justify-content-between p-3">
            <div>
              <h4>{product.name}</h4>
              <p className="text-muted">{product.description}</p>
              <Form.Group className="mb-3">
                <Form.Label>Quantity</Form.Label>
                <Form.Control
                  type="number"
                  min="1"
                  value={qty}
                  onChange={(e) => setQty(parseInt(e.target.value) || 1)}
                  className="qty-input"
                />
              </Form.Group>
            </div>
            <Button variant="primary" className="w-100 add-btn" onClick={handleAddToCart}>
              Add {qty} to Cart 🛒
            </Button>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default Products; */


// // components/ProductDetails.jsx
// import React, { useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import axios from 'axios';
// import { Container, Spinner, Button } from 'react-bootstrap';
// import { useCart } from '../Services/CartContext';
// import { useNavigate } from 'react-router-dom';

// import '../CSS/ProductListing.css'

// const Products = () => {
//   const { productId } = useParams();
//   const [product, setProduct] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [qty, setQty] = useState(1);

//   const { addToCart } = useCart();
//   const navigate = useNavigate();

//   const handleAddToCart = (e) => {
//     e.preventDefault();
//     alert(`Added ${qty} of "${product.name}" to cart.`);
//     addToCart(product, qty);
//     navigate('/cart');
//   };

//   useEffect(() => {
//     const fetchProduct = async () => {
//       try {
//         const res = await axios.get('http://localhost:5000/products/get-Products');
//         const products = res.data;

//         // Find product by _id
//         const foundProduct = products.find((p) => p._id === productId);

//         setProduct(foundProduct);
//         setLoading(false);
//       } catch (err) {
//         console.error('Failed to fetch product', err);
//         setLoading(false);
//       }
//     };

//     fetchProduct();
//   }, [productId]);

//   if (loading) {
//     return (
//       <div className="text-center mt-5">
//         <Spinner animation="border" />
//         <p>Loading product...</p>
//       </div>
//     );
//   }

//   if (!product) return <p className="text-center mt-5">Product not found.</p>;

//   return (
//     <Container className="mt-5 product-card">
//       <h2>{product.name}</h2>
//       <p>{product.description}</p>
//       <img
//         src={product.image}
//         alt={product.name}
//         style={{ width: '300px', height: 'auto', objectFit: 'contain' }}
//       />
//       <h4>Price: ₹{product.price.toFixed(2)}</h4>
//       <Button variant="primary" onClick={handleAddToCart}>
//         Add to Cart
//       </Button>
//     </Container>
//   );
// };

// export default Products;


/* // components/ProductDetails.jsx
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Container, Spinner ,Button } from 'react-bootstrap';
import { useCart } from '../Services/CartContext';
import { useNavigate } from 'react-router-dom';


const Products = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);

 const { addToCart } = useCart();
  const navigate = useNavigate();

   const handleAddToCart = (e) => {
    
    alert(`Added ${qty} of "${product.title}" to cart.`);
     e.preventDefault();
    addToCart(product, qty);
    navigate('/cart');
    // You could update a cart context or local storage here
  };
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`https://dummyjson.com/products/${productId}`);
        setProduct(res.data);
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch product', err);
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" />
        <p>Loading product...</p>
      </div>
    );
  }

  if (!product) return <p>Product not found.</p>;

  return (
    <Container className="mt-5">
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <img
        src={product.thumbnail}
        alt={product.title}
        style={{ width: '300px', height: 'auto', objectFit: 'contain' }}
      />
      <h4>Price: ₹{(product.price * 10).toFixed(2)}</h4>
       <Button
                      variant="primary"
                      onClick={(e) => {
                        handleAddToCart(e)
                      }}
                    >Add to Cart</Button>
    </Container>
  );
};

export default Products;

 */