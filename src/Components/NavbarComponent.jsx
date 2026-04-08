import React from 'react'
import { Container, Navbar,Nav  } from 'react-bootstrap'
import { Link } from 'react-router-dom'
const NavbarComponent = ({cartItems}) => {
  return (
     <Navbar bg="success" variant="dark" fixed="top" expand="lg">
      <Container>

        {/* Logo / Brand */}
        <Navbar.Brand>🛒 Grocery App</Navbar.Brand>

        {/* Toggle for Mobile */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        {/* Menu Items */}
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/products">Products</Nav.Link>
            <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
            <Nav.Link as={Link} to="/cart">Cart🛒 <b>({Array.isArray(cartItems) ? cartItems.length : 0})</b></Nav.Link>
          </Nav>
        </Navbar.Collapse>

      </Container>
    </Navbar>
  )
}

export default NavbarComponent