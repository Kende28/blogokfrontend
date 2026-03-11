import { Container, Nav, Navbar } from "react-bootstrap";
import { Outlet } from "react-router";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <>
      <h1>Blogok</h1>
      <Navbar>
        <Container>
          <Nav.Link href="/blogs">Blogok</Nav.Link>
          <Nav.Link href="/admin">Adminisztrátor</Nav.Link>
          <Nav.Link href="/moderator">Moderátor</Nav.Link>
        </Container>
      </Navbar>
      <Outlet />
    </>
  );
}

export default App;
