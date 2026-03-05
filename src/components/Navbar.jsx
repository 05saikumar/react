import "bootstrap/dist/css/bootstrap.min.css";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { NavLink } from "react-router-dom";

function EmpNavbar() {
  return (
    <>
      <Navbar expand="lg" fixed="top" className="bg-body-tertiary">
        <Container fluid>
          <Navbar.Brand as={NavLink} to="/home">
            Hrms
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link as={NavLink} to="/home" end>
                Home
              </Nav.Link>
              <Nav.Link as={NavLink} to="/employees">
                Employees
              </Nav.Link>
              <Nav.Link as={NavLink} to="/find-employee">
                Find 🔎 👷‍♂️
              </Nav.Link>
              <Nav.Link as={NavLink} to="/logout">
                Logout
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}

export default EmpNavbar;
