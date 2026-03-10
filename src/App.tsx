import { Nav } from "react-bootstrap";
import { NavLink, Outlet } from "react-router";

function App() {
  return (
    <>
      <h1>Blogok</h1>
      <Nav>
        <NavLink to="/blogs">Blogok</NavLink>
      </Nav>
      <Outlet />
    </>
  );
}

export default App;
