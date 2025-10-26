import React from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Link } from "react-router-dom";
function NavigationBar() {
  return (
    <Navbar bg="dark" data-bs-theme="dark">
      <Container>
        <Nav
          style={{
            display: "flex",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <Nav.Link><Link to={"/"}>Home</Link></Nav.Link>
          <Nav.Link><Link to ={"/about"}>About</Link></Nav.Link>
          <Nav.Link> <Link to={"/products"}>Products</Link></Nav.Link>
          <Nav.Link><Link to={"/customer"}>Customer</Link></Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default NavigationBar;
