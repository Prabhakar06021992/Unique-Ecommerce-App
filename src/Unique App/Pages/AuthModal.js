import React, { useState } from 'react';
import { Modal, Button, Form, Alert, Spinner } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../CSS/AuthModal.css'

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
    onClose();
  };

  const handleLoginRedirect = (role) => {
    if (role === 'admin') {
      navigate('/admin');
    } else {
      navigate('/main');
    }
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
            handleLoginRedirect(user.role); // 👈 Redirect based on role
            handleClose();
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
            handleClose();
          }, 1200);
        } else {
          setError(res.data?.message || 'Signup failed');
          setFormData(prev => ({ ...prev, password: '' }));
        }
      }

    } catch (err) {
      console.error('Auth error:', err);
      setError(err.response?.data?.message || 'Server error. Please try again later.');
      setFormData(prev => ({ ...prev, password: '' }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={show} onHide={handleClose} centered className="auth-modal">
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
