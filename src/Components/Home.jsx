import React from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import {List} from "../ProductsList/List";
import { Templist } from "../ProductsList/Templist";  

const Home = ({cartItems,setCartItems}) => {

const addToCart = (item) => {

  if (!Array.isArray(cartItems)) {
    setCartItems([]);
    return;
  }

  const exist = cartItems.find((p) => p.id === item.id);

  if (exist) {
    const updated = cartItems.map((p) =>
      p.id === item.id ? { ...p, qty: (p.qty || 1) + 1 } : p
    );
    setCartItems(updated);
  } else {
    setCartItems([...cartItems, { ...item, qty: 1 }]);
  }
    alert(item.name + " added to cart");
};

  return (
    <div>

      {/* 🔷 Hero Section */}
      <div className="bg-success text-white text-center p-5">
        <h1>🛒 Welcome to Grocery App</h1>
        <p>Fresh groceries delivered to your doorstep</p>
        <Button variant="light">Shop Now</Button>
      </div>

      {/* 🔷 Categories Section */}
      <Container className="mt-5">
        <h2 className="text-center mb-4">Categories</h2>
        <Row className="g-4">
          {Templist.map((item) => (
            <Col md={4} key={item.id}>
              <Card className="shadow text-center">
                <Card.Body>
                  <Card.Title>{item.name}</Card.Title>
                  <Card.Text>{item.text}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}

          </Row>
      </Container>

      {/* 🔷 Featured Products */}
      <Container className="mt-5">
        <h2 className="text-center mb-4">Featured Products</h2>       
          <Row className="g-4">
             {List.map((item) => (
            <Col md={4} key={item.id} >
              <Card className="shadow">
                <Card.Img src={item.image} />
                <Card.Body className="text-center">
                  <Card.Title>{item.name}</Card.Title>
                  <Card.Text>{item.price}</Card.Text>
                   <Button  variant="success"  onClick={() => {    console.log("Clicked:", item);    addToCart(item);  }}>Add to Cart</Button>
                </Card.Body>
              </Card>
            </Col>
              ))}
          </Row>    

      </Container>

      {/* 🔷 Call To Action */}
      <div className="bg-dark text-white text-center p-4 mt-5">
        <h4>Start shopping now and save time!</h4>
        <Link to="/products">
          <Button variant="success">Explore Products</Button>
        </Link>
      </div>

    </div>
  );
};

export default Home;