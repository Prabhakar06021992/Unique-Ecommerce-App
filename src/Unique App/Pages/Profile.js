// Profile.js
/* import React from 'react';
import { Form, Button, Container } from 'react-bootstrap';

const Profile = () => {
  return (
    <Container className="mt-4">
      <h2>Update Profile</h2>
      <Form>
        <Form.Group className="mb-3">
          <Form.Label>Full Name</Form.Label>
          <Form.Control type="text" placeholder="Enter name" />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Email address</Form.Label>
          <Form.Control type="email" placeholder="Enter email" />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Phone</Form.Label>
          <Form.Control type="text" placeholder="Phone number" />
        </Form.Group>

        <Button variant="primary" type="submit">Update Profile</Button>
      </Form>
    </Container>
  );
};

export default Profile;
 */


import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

import { Form, Button, Container, Card, Row, Col, Image } from 'react-bootstrap';

const Profile = () => {
  // Dummy profile data
  const [profile, setProfile] = useState({
    fullName: 'S.v.v.Prabhakar',
    email: 'johndoe@example.com',
    phone: '123-456-7890',
    address: '123 Main St, Springfield, USA',
    photo: 'https://via.placeholder.com/150',
  });

  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(profile);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdateClick = () => {
    setIsEditing(!isEditing); // Toggle edit mode
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setProfile(formData); // Update profile with form data
    setIsEditing(false); // Exit edit mode
  };

  return (
    <Container className="mt-4">
      <h2>User Profile</h2>
      <Card className="mb-4">
        <Card.Body>
          <Row>
            <Col md={3}>
              <Image src={profile.photo} roundedCircle fluid />
            </Col>
            <Col md={9}>
              <h4>{profile.fullName}</h4>
              <p><strong>Email:</strong> {profile.email}</p>
              <p><strong>Phone:</strong> {profile.phone}</p>
              <p><strong>Address:</strong> {profile.address}</p>
              <Button variant="secondary" onClick={handleUpdateClick}>
                {isEditing ? 'Cancel' : 'Update Profile'}
              </Button>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {isEditing && (
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Full Name</Form.Label>
            <Form.Control
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter name"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Email address</Form.Label>
            <Form.Control
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter email"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Phone</Form.Label>
            <Form.Control
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Phone number"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Address</Form.Label>
            <Form.Control
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Address"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Photo URL</Form.Label>
            <Form.Control
              type="text"
              name="photo"
              value={formData.photo}
              onChange={handleChange}
              placeholder="Photo URL"
            />
          </Form.Group>

          <Button variant="primary" type="submit">
            Save Changes
          </Button>
        </Form>
      )}
    </Container>
  );
};

export default Profile;
