import React, { useState } from 'react';
import { Modal, Button, Form, Alert, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_BASE = 'http://localhost:5000'; // Adjust if needed

const AuthModal = ({ show, type, onClose, onLoginSuccess }) => {
  const isLogin = type === 'login';
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const resetMessages = () => {
    setError('');
    setSuccess('');
  };

  const handleClose = () => {
    setFormData({ name: '', email: '', password: '' });
    setError('');
    setSuccess('');
    setLoading(false);
    onClose(); // ✅ properly call parent to hide modal
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    resetMessages();
    setLoading(true);

    try {
      if (isLogin) {
        // 👉 Login
        const res = await axios.post(`${API_BASE}/user/login`, {
          email: formData.email,
          password: formData.password
        });

        if (res.data && res.data.success) {
          const { token, user } = res.data;
          localStorage.setItem('token', token);
          localStorage.setItem('user', JSON.stringify(user));

          setSuccess(`Welcome back, ${user.name}!`);

          setTimeout(() => {
            if (onLoginSuccess) onLoginSuccess(token, user.role);
            navigate('/main');
            handleClose(); // ✅ Close modal after login
          }, 800);
        } else {
          setError(res.data?.message || 'Invalid credentials');
          setFormData(prev => ({ ...prev, password: '' }));
        }

      } else {
        // 👉 Signup
        const res = await axios.post(`${API_BASE}/user/add-user`, {
          name: formData.name,
          email: formData.email,
          password: formData.password
        });

        if (res.data && res.data.success) {
          setSuccess('Signup successful! You can now log in.');
          setFormData({ name: '', email: formData.email, password: '' });

          setTimeout(() => {
            handleClose(); // ✅ Close modal after signup
          }, 1200);
        } else {
          setError(res.data?.message || 'Signup failed');
          setFormData(prev => ({ ...prev, password: '' }));
        }
      }

    } catch (err) {
      console.error('Auth error:', err);
      if (err.response?.data?.message) {
        setError(err.response.data.message);
      } else {
        setError('Server error. Please try again later.');
      }
      setFormData(prev => ({ ...prev, password: '' }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>{isLogin ? 'Login' : 'Sign Up'}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {error && <Alert variant="danger">{error}</Alert>}
        {success && <Alert variant="success">{success}</Alert>}

        <Form onSubmit={handleSubmit}>
          {!isLogin && (
            <Form.Group className="mb-3" controlId="formName">
              <Form.Label>Full Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter full name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </Form.Group>
          )}

          <Form.Group className="mb-3" controlId="formEmail">
            <Form.Label>Email address</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="Password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              disabled={loading}
            />
          </Form.Group>

          <Button
            variant={isLogin ? 'primary' : 'success'}
            type="submit"
            className="w-100"
            disabled={loading}
          >
            {loading ? (
              <>
                <Spinner animation="border" size="sm" role="status" className="me-2" />
                Processing...
              </>
            ) : (
              isLogin ? 'Login' : 'Sign Up'
            )}
          </Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default AuthModal;





/* // AuthModal.js
import React from 'react';
import { Modal, Button, Form } from 'react-bootstrap';

const AuthModal = ({ show, type, onClose }) => {
  return (
    <Modal show={show} onHide={onClose}>
      <Modal.Header closeButton>
        <Modal.Title>
          {type === 'login' && 'Login'}
          {type === 'signup' && 'Sign Up'}
          {type === 'cart' && 'Confirm Checkout'}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {type === 'cart' ? (
          <p>Are you sure you want to place the order for items in your cart?</p>
        ) : (
          <Form>
            {type === 'signup' && (
              <Form.Group className="mb-3">
                <Form.Label>Full Name</Form.Label>
                <Form.Control type="text" placeholder="Enter full name" />
              </Form.Group>
            )}
            <Form.Group className="mb-3">
              <Form.Label>Email address</Form.Label>
              <Form.Control type="email" placeholder="Enter email" />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control type="password" placeholder="Password" />
            </Form.Group>
            {type === 'signup' && (
              <Form.Group className="mb-3">
                <Form.Label>Confirm Password</Form.Label>
                <Form.Control type="password" placeholder="Confirm Password" />
              </Form.Group>
            )}
          </Form>
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>Close</Button>
        <Button variant="primary">{type === 'cart' ? 'Place Order' : 'Submit'}</Button>
      </Modal.Footer>
    </Modal>
  );
};

export default AuthModal; */


// import React, { useState } from 'react';
// import { Modal, Button, Form, Alert } from 'react-bootstrap';
// import { useNavigate } from 'react-router-dom';

// const AuthModal = ({ show, type, onClose ,onLoginSuccess  }) => {
//   const isLogin = type === 'login';
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     email: '',
//     password: '',
//     name: ''
//   });

//   const [error, setError] = useState('');
//   const [success, setSuccess] = useState('');

//   // 🔐 Temporary hardcoded credentials
//   const tempUsers = [
//     { email: 'admin@example.com', password: 'admin123', name: 'Admin' },
//     { email: 'user@example.com', password: 'user123', name: 'User' }
//   ];

//   const handleChange = (e) => {
//     setFormData(prev => ({
//       ...prev,
//       [e.target.name]: e.target.value
//     }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setError('');
//     setSuccess('');

//     if (isLogin) {
//       const user = tempUsers.find(
//         u => u.email === formData.email && u.password === formData.password
//       );
//       if (user) {
//         setSuccess(`Welcome back, ${user.name}!`);
//         // Optionally store user info locally
//         localStorage.setItem('user', JSON.stringify(user));
//         setTimeout(() => {
//           if (onLoginSuccess) {
//            onLoginSuccess(); // ✅ tell App.js we're logged in
//         }
         
//           navigate('/main'); // 🔁 Redirect to home page
//         }, 1000);
//       } else {
//         setError('Invalid email or password');
//       }
//     } else {
//       // Basic signup logic (you can expand this)
//       const exists = tempUsers.find(u => u.email === formData.email);
//       if (exists) {
//         setError('Email already registered.');
//       } else {
//         setSuccess('Signup successful! You can now log in.');
//         // In real use, you'd send this data to a backend
//         setTimeout(() => {
//           onClose();
//         }, 1500);
//       }
//     }
//   };

//   return (
//     <Modal show={show} onHide={onClose} centered>
//       <Modal.Header closeButton>
//         <Modal.Title>{isLogin ? 'Login' : 'Sign Up'}</Modal.Title>
//       </Modal.Header>
//       <Modal.Body>
//         {error && <Alert variant="danger">{error}</Alert>}
//         {success && <Alert variant="success">{success}</Alert>}
//         <Form onSubmit={handleSubmit}>
//           {!isLogin && (
//             <Form.Group className="mb-3" controlId="formName">
//               <Form.Label>Full Name</Form.Label>
//               <Form.Control
//                 type="text"
//                 placeholder="Enter full name"
//                 name="name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 required
//               />
//             </Form.Group>
//           )}

//           <Form.Group className="mb-3" controlId="formEmail">
//             <Form.Label>Email address</Form.Label>
//             <Form.Control
//               type="email"
//               placeholder="Enter email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               required
//             />
//           </Form.Group>

//           <Form.Group className="mb-3" controlId="formPassword">
//             <Form.Label>Password</Form.Label>
//             <Form.Control
//               type="password"
//               placeholder="Password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               required
//             />
//           </Form.Group>

//           <Button variant={isLogin ? 'primary' : 'success'} type="submit" className="w-100">
//             {isLogin ? 'Login' : 'Sign Up'}
//           </Button>
//         </Form>
//       </Modal.Body>
//     </Modal>
//   );
// };

// export default AuthModal;


// import React, { useState } from 'react';
// import { Modal, Button, Form, Alert } from 'react-bootstrap';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';

// const AuthModal = ({ show, type, onClose, onLoginSuccess }) => {
//   const isLogin = type === 'login';
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     email: '',
//     password: '',
//     name: ''
//   });

//   const [error, setError] = useState('');
//   const [success, setSuccess] = useState('');

//   const handleChange = (e) => {
//     setFormData(prev => ({
//       ...prev,
//       [e.target.name]: e.target.value
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
//     setSuccess('');

//     try {
//       if (isLogin) {
//         // Example login endpoint
//         const res = await axios.post('http://localhost:5000/user/login', {
//           email: formData.email,
//           password: formData.password
//         });

//         if (res.data.success) {
//           setSuccess(`Welcome back, ${res.data.user.name}!`);
//           localStorage.setItem('user', JSON.stringify(res.data.user));
//           setTimeout(() => {
//             if (onLoginSuccess) onLoginSuccess();
//             navigate('/main');
//           }, 1000);
//         } else {
//           setError(res.data.message || 'Invalid credentials');
//         }

//       } else {
//         // Signup endpoint
//         const res = await axios.post('http://localhost:5000/user/add-user', {
//           name: formData.name,
//           email: formData.email,
//           password: formData.password
//         });

//         if (res.data.success) {
//           setSuccess('Signup successful! You can now log in.');
//           setTimeout(() => {
//             onClose();
//           }, 1500);
//         } else {
//           setError(res.data.message || 'Signup failed');
//         }
//       }

//     } catch (err) {
//       console.error(err);
//       setError('Server error. Please try again later.');
//     }
//   };

//   return (
//     <Modal show={show} onHide={onClose} centered>
//       <Modal.Header closeButton>
//         <Modal.Title>{isLogin ? 'Login' : 'Sign Up'}</Modal.Title>
//       </Modal.Header>
//       <Modal.Body>
//         {error && <Alert variant="danger">{error}</Alert>}
//         {success && <Alert variant="success">{success}</Alert>}
//         <Form onSubmit={handleSubmit}>
//           {!isLogin && (
//             <Form.Group className="mb-3" controlId="formName">
//               <Form.Label>Full Name</Form.Label>
//               <Form.Control
//                 type="text"
//                 placeholder="Enter full name"
//                 name="name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 required
//               />
//             </Form.Group>
//           )}

//           <Form.Group className="mb-3" controlId="formEmail">
//             <Form.Label>Email address</Form.Label>
//             <Form.Control
//               type="email"
//               placeholder="Enter email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               required
//             />
//           </Form.Group>

//           <Form.Group className="mb-3" controlId="formPassword">
//             <Form.Label>Password</Form.Label>
//             <Form.Control
//               type="password"
//               placeholder="Password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               required
//             />
//           </Form.Group>

//           <Button variant={isLogin ? 'primary' : 'success'} type="submit" className="w-100">
//             {isLogin ? 'Login' : 'Sign Up'}
//           </Button>
//         </Form>
//       </Modal.Body>
//     </Modal>
//   );
// };

// export default AuthModal;


// import React, { useState } from 'react';
// import { Modal, Button, Form, Alert, Spinner } from 'react-bootstrap';
// import { useNavigate } from 'react-router-dom';
// import axios from 'axios';

// const API_BASE = 'http://localhost:5000'; // change if needed

// const AuthModal = ({ show, type, onClose, onLoginSuccess }) => {
//   const isLogin = type === 'login';
//   const navigate = useNavigate();

//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     password: ''
//   });

//   const [error, setError] = useState('');
//   const [success, setSuccess] = useState('');
//   const [loading, setLoading] = useState(false);

//   const handleChange = (e) => {
//     setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
//   };

//   const resetMessages = () => {
//     setError('');
//     setSuccess('');
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     resetMessages();
//     setLoading(true);

//     try {
//       if (isLogin) {
//         const res = await axios.post(`${API_BASE}/user/login`, {
//           email: formData.email,
//           password: formData.password
//         });

//         // Debug: uncomment to inspect response during development
//         // console.log('login res', res.data);

//         if (res.data && res.data.success) {
//           setSuccess(`Welcome back, ${res.data.user.name}!`);
//           // store safe user data (never store raw password)
//           localStorage.setItem('user', JSON.stringify(res.data.user));
//           setTimeout(() => {
//             if (onLoginSuccess) onLoginSuccess(res.data.user);
//             navigate('/main');
//           }, 800);
//         } else {
//           setError(res.data?.message || 'Invalid credentials');
//           // clear password on failure
//           setFormData(prev => ({ ...prev, password: '' }));
//         }

//       } else {
//         // signup
//         const res = await axios.post(`${API_BASE}/user/add-user`, {
//           name: formData.name,
//           email: formData.email,
//           password: formData.password
//         });

//         // console.log('signup res', res.data);

//         if (res.data && res.data.success) {
//           setSuccess('Signup successful! You can now log in.');
//           // clear inputs (except maybe email to allow quick login)
//           setFormData({ name: '', email: formData.email, password: '' });

//           setTimeout(() => {
//             onClose();
//           }, 1200);
//         } else {
//           setError(res.data?.message || 'Signup failed');
//           // clear password to be safe
//           setFormData(prev => ({ ...prev, password: '' }));
//         }
//       }
//     } catch (err) {
//       console.error('Auth error:', err);

//       // If server returned an error payload with message
//       if (err.response && err.response.data && err.response.data.message) {
//         setError(err.response.data.message);
//       } else {
//         setError('Server error. Please try again later.');
//       }
//       setFormData(prev => ({ ...prev, password: '' }));
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Modal show={show} onHide={onClose} centered>
//       <Modal.Header closeButton>
//         <Modal.Title>{isLogin ? 'Login' : 'Sign Up'}</Modal.Title>
//       </Modal.Header>
//       <Modal.Body>
//         {error && <Alert variant="danger">{error}</Alert>}
//         {success && <Alert variant="success">{success}</Alert>}

//         <Form onSubmit={handleSubmit}>
//           {!isLogin && (
//             <Form.Group className="mb-3" controlId="formName">
//               <Form.Label>Full Name</Form.Label>
//               <Form.Control
//                 type="text"
//                 placeholder="Enter full name"
//                 name="name"
//                 value={formData.name}
//                 onChange={handleChange}
//                 required={!isLogin}
//                 disabled={loading}
//               />
//             </Form.Group>
//           )}

//           <Form.Group className="mb-3" controlId="formEmail">
//             <Form.Label>Email address</Form.Label>
//             <Form.Control
//               type="email"
//               placeholder="Enter email"
//               name="email"
//               value={formData.email}
//               onChange={handleChange}
//               required
//               disabled={loading}
//             />
//           </Form.Group>

//           <Form.Group className="mb-3" controlId="formPassword">
//             <Form.Label>Password</Form.Label>
//             <Form.Control
//               type="password"
//               placeholder="Password"
//               name="password"
//               value={formData.password}
//               onChange={handleChange}
//               required
//               disabled={loading}
//             />
//           </Form.Group>

//           <Button variant={isLogin ? 'primary' : 'success'} type="submit" className="w-100" disabled={loading}>
//             {loading ? (
//               <>
//                 <Spinner animation="border" size="sm" role="status" className="me-2" /> Processing...
//               </>
//             ) : (isLogin ? 'Login' : 'Sign Up')}
//           </Button>
//         </Form>
//       </Modal.Body>
//     </Modal>
//   );
// };

// export default AuthModal;



