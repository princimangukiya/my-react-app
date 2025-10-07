import { Link, Outlet } from "react-router-dom";
function About() {
  return (
    <>
      <h1>About Page</h1>
      <nav style={{ marginBottom: "20px" }}>
        <Link to="/about/company">Company</Link> |{" "}
        <Link to="/about/employee/princi">Employee</Link>
      </nav>
      <Outlet />
    </>
  );
}

export default About;
