import { Navbar, Nav, Container, Button } from 'react-bootstrap';

const Header = () => (
  <Navbar bg="white" expand="lg" className="py-3 shadow-sm">
    <Container>
      <Navbar.Brand href="#">
        <img src="images/logo.png" alt="FPT Aptech" height="40"/>
      </Navbar.Brand>
      <Nav className="mx-auto fw-bold">
        <Nav.Link href="#" className="px-3">About Us</Nav.Link>
        <Nav.Link href="#" className="px-3">Products</Nav.Link>
        <Nav.Link href="#" className="px-3">Booking</Nav.Link>
        <Nav.Link href="#" className="px-3">Locations</Nav.Link>
      </Nav>
      <Button variant="warning" className="me-2 text-white fw-bold" style={{backgroundColor: '#f58020', border: 'none'}}>Sign In</Button>
      <Button variant="outline-primary">Sign Up</Button>
    </Container>
  </Navbar>
);
export default Header;