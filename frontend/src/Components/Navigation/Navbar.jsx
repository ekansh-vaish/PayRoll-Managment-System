import axios from 'axios';
import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { useNavigate } from 'react-router-dom';

function NavbarBox() {

  const User = JSON.parse(localStorage.getItem("UserAuth"));
  const navigate = useNavigate();

 async function Logout() {
  await axios.post("http://localhost:8080/auth/logout",{},{ withCredentials: true }  )
    localStorage.removeItem("UserAuth");
    localStorage.removeItem("token");
    navigate("/login");
  }

  // Decide brand link based on role
  const brandLink =
    User?.role === "admin"
      ? "/admin-dashboard"
      : User?.role === "employee"
      ? "/employee-dashboard"
      : "/login";

  const brandText =
    User?.role === "admin"
      ? "Admin Dashboard"
      : User?.role === "employee"
      ? "Employee Dashboard"
      : "PayRoll Management";

  return (
    <div>
      <Navbar bg="dark" data-bs-theme="dark" style={{height:"80px"}}>
        <Container>
          <Navbar.Brand href={brandLink}>{brandText}</Navbar.Brand>

          <Nav className="me-auto">
            {User?.role === "employee" && (
              <Nav.Link href="/employee-dashboard">Home</Nav.Link>
            )}
            {User?.role === "admin" && (
              <Nav.Link href="/admin-dashboard">Home</Nav.Link>
            )}
            {!User && <Nav.Link href="/login">Login</Nav.Link>}
            {User && <Nav.Link onClick={Logout}>Logout</Nav.Link>}
          </Nav>
        </Container>
      </Navbar>
    </div>
  )
}

export default NavbarBox
