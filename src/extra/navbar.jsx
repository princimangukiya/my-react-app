import {
  BrowserRouter,
  NavLink,
  Link,
  Route,
  Routes,
  useParams,
} from "react-router-dom";
import Home from "./home";
import Contact from "./contact";
import About from "./about";
// import "./navbar.scss";

function CarProducts() {
  return (
    <div>
      <h2>Cars</h2>
      <ul>
        <li>Audi</li>
        <li>BMW</li>
        <li>Volvo</li>
      </ul>
    </div>
  );
}

function Employee() {
  const { name } = useParams();
  return <h1>Hello, {name}!</h1>;
}

const navLinkStyles = ({ isActive }) => ({
  color: isActive ? "#007bff" : "#333",
  textDecoration: isActive ? "none" : "underline",
  fontWeight: isActive ? "bold" : "normal",
  padding: "5px 10px",
});
function Navbar() {
  return (
    <BrowserRouter>
      <nav>
        <NavLink style={navLinkStyles} to="/">
          Home{" "}
        </NavLink>
        <NavLink style={navLinkStyles} to="/about">
          About{" "}
        </NavLink>
        <NavLink style={navLinkStyles} to="/contact">
          Contact{" "}
        </NavLink>
        {/* <Link to="/">Home </Link>
        <Link to="/about">About </Link>
        <Link to="/contact">Contact </Link> */}
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />}>
          <Route path="/about/company" element={<CarProducts />} />
          <Route path="/about/employee/:name" element={<Employee />} />
        </Route>
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default Navbar;
