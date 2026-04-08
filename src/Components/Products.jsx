import React, { useState } from 'react'
import { Container, Row, Col, Card, Button, Form } from 'react-bootstrap'
import { newcartproducts } from '../ProductsList/List'

const Products = ({cartItems, setCartItems}) =>
   {
  const [search, setSearch] = useState("");  
  const filteredProducts = newcartproducts.filter(product =>
    product.name.toLowerCase().includes(search.toLowerCase())    

  );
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
  <Container className="mt-5">
  
    <Row className="mb-4">
      <Col md={6}>
        <Form.Control
          type="text"
          placeholder="Search products..."
          onChange={(e) => setSearch(e.target.value)}
        />
      </Col>
    </Row>

    <Row>

      {/* 🔷 Sidebar (Categories) */}
      <Col md={3}>
        <h5>Categories</h5>
        <ul className="list-unstyled">
          <li>🍎 Fruits</li>
          <li>🥦 Vegetables</li>
          <li>🥛 Dairy</li>
          <li>🍞 Bakery</li>
        </ul>
      </Col>

      {/* 🔷 Products Grid */}
      <Col md={9}>
        <Row className="g-4">

          {filteredProducts.map((item) => (
            <Col md={4} key={item.id}>
              <Card className="shadow h-100">

                <Card.Img
                  src={item.image}
                  style={{ height: "200px", objectFit: "cover" }}
                />

                <Card.Body className="text-center">
                  <Card.Title>{item.name}</Card.Title>
                  <Card.Text>{item.price}</Card.Text>

                <Button  variant="success"  onClick={() => {    console.log("Clicked:", item);    addToCart(item);  }}>
                  Add to Cart
                </Button>
                </Card.Body>

              </Card>
            </Col>
          ))}

        </Row>
      </Col>

    </Row>

  </Container>

)
}

export default Products