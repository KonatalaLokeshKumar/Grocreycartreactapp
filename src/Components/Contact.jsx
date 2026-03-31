import React, { useState } from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";

const Contact = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Message sent successfully!");
  };

  return (
    <Container className="mt-5">

      <h2 className="text-center mb-4">📞 Contact Us</h2>

      <Row>

        {/* 🔷 Contact Form */}
        <Col md={6}>
          <Card className="p-4 shadow">
            <Form onSubmit={handleSubmit}>

              <Form.Group className="mb-3">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Message</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={4}
                  name="message"
                  placeholder="Enter your message"
                  onChange={handleChange}
                  required
                />
              </Form.Group>

              <Button variant="success" type="submit">
                Send Message
              </Button>

            </Form>
          </Card>
        </Col>

        {/* 🔷 Contact Info */}
        <Col md={6}>
          <Card className="p-4 shadow">
            <h5>Contact Information</h5>
            <p>📍 Address: Hyderabad, India</p>
            <p>📞 Phone: +91 9876543210</p>
            <p>📧 Email: support@grocery.com</p>

            <hr />

            <h6>Business Hours</h6>
            <p>Mon - Sat: 9:00 AM - 9:00 PM</p>
            <p>Sunday: Closed</p>
          </Card>
        </Col>

      </Row>

    </Container>
  );
};

export default Contact;