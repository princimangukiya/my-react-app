import { Button, Col, Container, Row, Form } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useRegistrationHook } from "../../hooks";

const Registration = () => {
  const { inputs, handleChange, handleSubmit } = useRegistrationHook();
  return (
    <div
      style={{
        backgroundColor: "#becadcff",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
      }}
    >
      <Container className="py-4">
        <Row className="justify-content-center">
          <Col lg={6} className="mb-5">
            <Form method="post" onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Label htmlFor="name">Name: </Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  value={inputs.name || ""}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label htmlFor="email">Email: </Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={inputs.email || ""}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label htmlFor="password">Password </Form.Label>
                <Form.Control
                  type="password"
                  name="password"
                  value={inputs.password || ""}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
              <Button variant="primary" type="submit">
                Submit
              </Button>
            </Form>
            <p className="mt-3">
              Already have an account? <Link to="/">Login here</Link>
            </p>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Registration;
