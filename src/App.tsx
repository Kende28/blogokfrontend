import { Container, Nav, Navbar } from "react-bootstrap";
import { Outlet } from "react-router";

function App() {
  return (
    <>
      <h1>Blogok</h1>
      <Navbar>
        <Container>
          <Nav.Link href="/blogs">Blogok</Nav.Link>
          <Nav.Link href="/admin">Admin</Nav.Link>
        </Container>
      </Navbar>
      <Outlet />
    </>
  );
}

export default App;
