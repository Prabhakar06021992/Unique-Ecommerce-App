import React, { useState, useEffect } from 'react';
import { Card, Button, Container, Row, Col, Pagination, Spinner, Form } from 'react-bootstrap';
import axios from 'axios';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import '../CSS/ProductListing.css'

const API_BASE = "http://localhost:5000/products/get-Products";
const itemsPerPage = 6;

const ProductListing = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [paginatedProducts, setPaginatedProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  // Fetch products from your own API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(API_BASE);
        setProducts(response.data);
        setFilteredProducts(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching products:', error);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Search functionality
  useEffect(() => {
    const lowerSearch = searchTerm.toLowerCase();
    const filtered = products.filter(product =>
      product.name.toLowerCase().includes(lowerSearch)
    );
    setFilteredProducts(filtered);
    setCurrentPage(1);
  }, [searchTerm, products]);

  // Pagination logic
  useEffect(() => {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    setPaginatedProducts(filteredProducts.slice(start, end));
  }, [filteredProducts, currentPage]);

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  if (loading) {
    return (
      <div className="text-center my-5">
        <Spinner animation="border" variant="primary" />
        <p>Loading products...</p>
      </div>
    );
  }

  return (
    <Container className="my-4">
      <h2 className="mb-4">All Products</h2>

      {/* Search Bar */}
      <Form className="mb-4">
        <Form.Control
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ maxWidth: '400px', margin: '0 auto' }}
        />
      </Form>

      <Row>
        {paginatedProducts.map(product => (
          <Col key={product._id} md={4} sm={6} className="mb-4" data-aos="fade-up">
            
              <Card className="h-100 product-card">
              <Link to={`/product/${product._id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <Card.Img
                  variant="top"
                  src={product.image}
                  alt={product.name}
                  style={{ height: '200px', objectFit: 'contain' }}
                />
                <Card.Body>
                  <Card.Title>{product.name}</Card.Title>
                  <Card.Text>
                    {product.description.slice(0, 80)}...
                  </Card.Text>
                  <h5>₹{product.price.toFixed(2)}</h5>
                  <Button variant="primary">Add to Cart</Button>
                </Card.Body>
              </Link>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Pagination */}
      <Pagination className="justify-content-center">
        <Pagination.First onClick={() => setCurrentPage(1)} disabled={currentPage === 1} />
        <Pagination.Prev onClick={() => setCurrentPage(p => Math.max(p - 1, 1))} />
        {[...Array(totalPages)].map((_, idx) => (
          <Pagination.Item
            key={idx + 1}
            active={idx + 1 === currentPage}
            onClick={() => setCurrentPage(idx + 1)}
          >
            {idx + 1}
          </Pagination.Item>
        ))}
        <Pagination.Next onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))} />
        <Pagination.Last onClick={() => setCurrentPage(totalPages)} disabled={currentPage === totalPages} />
      </Pagination>
    </Container>
  );
};

export default ProductListing;




/* import React, { useState, useEffect } from 'react';
import { Card, Button, Container, Row, Col, Pagination, Spinner } from 'react-bootstrap';
import axios from 'axios';
import { Link } from 'react-router-dom';

const itemsPerPage = 6;

const ProductListing = () => {
  const [products, setProducts] = useState([]);
  const [paginatedProducts, setPaginatedProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('https://fakestoreapi.com/products');
        setProducts(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching products:', error);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Paginate whenever currentPage or products change
  useEffect(() => {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    setPaginatedProducts(products.slice(start, end));
  }, [products, currentPage]);

  const totalPages = Math.ceil(products.length / itemsPerPage);

  if (loading) {
    return (
      <div className="text-center my-5">
        <Spinner animation="border" variant="primary" />
        <p>Loading products...</p>
      </div>
    );
  }

  return (
    <Container className="my-4">
      <h2 className="mb-4">All Products</h2>
      <Row>
        {paginatedProducts.map(product => (
          <Col key={product.id} md={4} sm={6} className="mb-4">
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
                  {product.description.slice(0, 80)}...
                </Card.Text>
                <h5>₹{(product.price * 10).toFixed(2)}</h5>
                <Button variant="primary">Add to Cart</Button>
              </Card.Body>
              </Link>
            </Card>
          </Col>
        ))}
      </Row>

      
      <Pagination className="justify-content-center">
        <Pagination.First onClick={() => setCurrentPage(1)} disabled={currentPage === 1} />
        <Pagination.Prev onClick={() => setCurrentPage(p => Math.max(p - 1, 1))} />
        {[...Array(totalPages)].map((_, idx) => (
          <Pagination.Item
            key={idx + 1}
            active={idx + 1 === currentPage}
            onClick={() => setCurrentPage(idx + 1)}
          >
            {idx + 1}
          </Pagination.Item>
        ))}
        <Pagination.Next onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))} />
        <Pagination.Last onClick={() => setCurrentPage(totalPages)} disabled={currentPage === totalPages} />
      </Pagination>
    </Container>
  );
};

export default ProductListing;
 */

/* import React, { useState, useEffect } from 'react';
import { Card, Button, Container, Row, Col, Pagination, Spinner, Form } from 'react-bootstrap';
import axios from 'axios';
import { Link } from 'react-router-dom';

import AOS from 'aos';
import 'aos/dist/aos.css';

const itemsPerPage = 6;

const ProductListing = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]); // filtered products based on search
  const [paginatedProducts, setPaginatedProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState(''); // new state for search
  const [loading, setLoading] = useState(true);

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('https://fakestoreapi.com/products');
        setProducts(response.data);
        setFilteredProducts(response.data); // initially all
        setLoading(false);
      } catch (error) {
        console.error('Error fetching products:', error);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Filter products based on searchTerm
  useEffect(() => {
    const lowerSearch = searchTerm.toLowerCase();
    const filtered = products.filter(product =>
      product.title.toLowerCase().includes(lowerSearch)
    );
    setFilteredProducts(filtered);
    setCurrentPage(1); // reset to page 1 after search
  }, [searchTerm, products]);

  // Paginate whenever currentPage or filteredProducts change
  useEffect(() => {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    setPaginatedProducts(filteredProducts.slice(start, end));
  }, [filteredProducts, currentPage]);

    useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  if (loading) {
    return (
      <div className="text-center my-5">
        <Spinner animation="border" variant="primary" />
        <p>Loading products...</p>
      </div>
    );
  }

  return (
    <Container className="my-4">
      <h2 className="mb-4">All Products</h2>

      <Form className="mb-4">
        <Form.Control
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ maxWidth: '400px', margin: '0 auto' }}
        />
      </Form>

      <Row>
        {paginatedProducts.map(product => (
          <Col key={product.id} md={4} sm={6} className="mb-4"  data-aos="fade-up">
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
                    {product.description.slice(0, 80)}...
                  </Card.Text>
                  <h5>₹{(product.price * 10).toFixed(2)}</h5>
                  <Button variant="primary">Add to Cart</Button>
                </Card.Body>
              </Link>
            </Card>
          </Col>
        ))}
      </Row>

  
      <Pagination className="justify-content-center">
        <Pagination.First onClick={() => setCurrentPage(1)} disabled={currentPage === 1} />
        <Pagination.Prev onClick={() => setCurrentPage(p => Math.max(p - 1, 1))} />
        {[...Array(totalPages)].map((_, idx) => (
          <Pagination.Item
            key={idx + 1}
            active={idx + 1 === currentPage}
            onClick={() => setCurrentPage(idx + 1)}
          >
            {idx + 1}
          </Pagination.Item>
        ))}
        <Pagination.Next onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))} />
        <Pagination.Last onClick={() => setCurrentPage(totalPages)} disabled={currentPage === totalPages} />
      </Pagination>
    </Container>
  );
};

export default ProductListing;
 */


// import React, { useState, useEffect } from 'react';
// import { Card, Button, Container, Row, Col, Pagination, Spinner, Form } from 'react-bootstrap';
// import axios from 'axios';
// import { Link } from 'react-router-dom';
// import AOS from 'aos';
// import 'aos/dist/aos.css';

// const itemsPerPage = 6;

// const ProductListing = () => {
//   const [products, setProducts] = useState([]);
//   const [filteredProducts, setFilteredProducts] = useState([]);
//   const [paginatedProducts, setPaginatedProducts] = useState([]);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [loading, setLoading] = useState(true);

//   // Fetch products from DummyJSON
//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const response = await axios.get('https://dummyjson.com/products?limit=40');
//         const productsData = response.data.products;
//         setProducts(productsData);
//         setFilteredProducts(productsData);
//         setLoading(false);
//       } catch (error) {
//         console.error('Error fetching products:', error);
//         setLoading(false);
//       }
//     };
//     fetchProducts();
//   }, []);

//   // Filter by search term
//   useEffect(() => {
//     const lowerSearch = searchTerm.toLowerCase();
//     const filtered = products.filter(product =>
//       product.title.toLowerCase().includes(lowerSearch)
//     );
//     setFilteredProducts(filtered);
//     setCurrentPage(1);
//   }, [searchTerm, products]);

//   // Paginate
//   useEffect(() => {
//     const start = (currentPage - 1) * itemsPerPage;
//     const end = start + itemsPerPage;
//     setPaginatedProducts(filteredProducts.slice(start, end));
//   }, [filteredProducts, currentPage]);

//   useEffect(() => {
//     AOS.init({ duration: 1000 });
//   }, []);

//   const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

//   if (loading) {
//     return (
//       <div className="text-center my-5">
//         <Spinner animation="border" variant="primary" />
//         <p>Loading products...</p>
//       </div>
//     );
//   }

//   return (
//     <Container className="my-4">
//       <h2 className="mb-4">All Products</h2>

//       {/* Search Bar */}
//       <Form className="mb-4">
//         <Form.Control
//           type="text"
//           placeholder="Search products..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           style={{ maxWidth: '400px', margin: '0 auto' }}
//         />
//       </Form>

//       <Row>
//         {paginatedProducts.map(product => (
//           <Col key={product.id} md={4} sm={6} className="mb-4" data-aos="fade-up">
//             <Card className="h-100">
//               <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
//                 <Card.Img
//                   variant="top"
//                   src={product.thumbnail}
//                   alt={product.title}
//                   style={{ height: '200px', objectFit: 'contain' }}
//                 />
//                 <Card.Body>
//                   <Card.Title>{product.title}</Card.Title>
//                   <Card.Text>
//                     {product.description.slice(0, 80)}...
//                   </Card.Text>
//                   <h5>₹{(product.price * 10).toFixed(2)}</h5>
//                   <Button variant="primary">Add to Cart</Button>
//                 </Card.Body>
//               </Link>
//             </Card>
//           </Col>
//         ))}
//       </Row>

//       {/* Pagination */}
//       <Pagination className="justify-content-center">
//         <Pagination.First onClick={() => setCurrentPage(1)} disabled={currentPage === 1} />
//         <Pagination.Prev onClick={() => setCurrentPage(p => Math.max(p - 1, 1))} />
//         {[...Array(totalPages)].map((_, idx) => (
//           <Pagination.Item
//             key={idx + 1}
//             active={idx + 1 === currentPage}
//             onClick={() => setCurrentPage(idx + 1)}
//           >
//             {idx + 1}
//           </Pagination.Item>
//         ))}
//         <Pagination.Next onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))} />
//         <Pagination.Last onClick={() => setCurrentPage(totalPages)} disabled={currentPage === totalPages} />
//       </Pagination>
//     </Container>
//   );
// };

// export default ProductListing;

