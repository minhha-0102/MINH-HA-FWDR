import React from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';

const Header = () => (
  <Navbar bg="light" expand="lg" className="shadow-sm mb-4">
    <Container>
      <Navbar.Brand href="#" className="d-flex align-items-center">
        <span style={{color: '#ff4d4d', fontSize: '24px', marginRight: '10px'}}>♫</span>
        <strong style={{color: '#333'}}>Musical</strong>
      </Navbar.Brand>
      <Nav className="mx-auto fw-bold">
        <Nav.Link href="#" className="px-3">About Us</Nav.Link>
        <Nav.Link href="#" className="px-3 text-primary">Music</Nav.Link>
        <Nav.Link href="#" className="px-3">Albums</Nav.Link>
      </Nav>
      <Button variant="primary" className="me-2 px-4" style={{backgroundColor: '#4d4dff'}}>Sign In</Button>
      <Button variant="outline-primary" className="px-4">Sign Up</Button>
    </Container>
  </Navbar>
);
export default Header;