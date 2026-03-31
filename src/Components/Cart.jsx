import React, { useState } from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import {newcartproducts} from '../ProductsList/List' 

const Cart = () => {

  // ✅ Cart State (temporary)
  const [cart, setCart] = useState(newcartproducts);

  // ➕ Increase Quantity
  const increaseQty = (id) => {
    const updated = cart.map((item) =>
      item.id === id ? { ...item, qty: (item.qty || 1) + 1 } : item
    );
    setCart(updated);
  };

  // ➖ Decrease Quantity
  const decreaseQty = (id) => {
    const updated = cart.map((item) =>
      item.id === id && item.qty > 1
        ? { ...item, qty: item.qty - 1 }
        : item
    );
    setCart(updated);
  };

  // ❌ Remove Item
  const removeItem = (id) => {
    const updated = cart.filter((item) => item.id !== id);
    setCart(updated);
  };

  // 💰 Total Price
  const getTotal = () => {
    return cart.reduce((total, item) => {
      const price = parseInt(item.price.replace(/[^0-9]/g, ""));
      return total + price * (item.qty || 1);
    }, 0);
  };

  return (
    <Container className="mt-5">

      <h2 className="text-center mb-4">🛒 Your Cart</h2>

      <Row>
        <Col md={8}>

          {cart.map((item) => (
            <Card className="mb-3 shadow" key={item.id}>
              <Row className="g-0 align-items-center">

                <Col md={3}>
                  <Card.Img
                    src={item.image}
                    style={{ height: "120px", objectFit: "cover" }}
                  />
                </Col>

                <Col md={6}>
                  <Card.Body>
                    <Card.Title>{item.name}</Card.Title>
                    <Card.Text>{item.price}</Card.Text>

                    {/* Quantity Controls */}
                    <div>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => decreaseQty(item.id)}
                      >
                        -
                      </Button>

                      <span className="mx-3">
                        {item.qty || 1}
                      </span>

                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => increaseQty(item.id)}
                      >
                        +
                      </Button>
                    </div>

                  </Card.Body>
                </Col>

                <Col md={3} className="text-center">
                  <Button
                    variant="danger"
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </Button>
                </Col>

              </Row>
            </Card>
          ))}

        </Col>

        {/* 🔷 Total Section */}
        <Col md={4}>
          <Card className="shadow p-3">
            <h4>Total</h4>
            <h5>₹{getTotal()}</h5>
            <Button variant="success" className="w-100 mt-3">
              Checkout
            </Button>
          </Card>
        </Col>
      </Row>

    </Container>
  );
};

export default Cart;