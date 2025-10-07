import {
  Button,
  Col,
  Container,
  InputGroup,
  Row,
  Table,
  Form,
} from "react-bootstrap";
import { dateUtil } from "../utils";
import { useLogoutHook, useDashboardHook } from "../hooks";

function Dashboard() {
  const { logout } = useLogoutHook();
  const {
    handleChange,
    handleClick,
    handleDeleteClick,
    handleEditClick,
    handleFileChange,
    handleSearch,
    name,
    inputs,
    fileInputRef,
    selectedFile,
    data,
  } = useDashboardHook();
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
        <Row className="mb-5">
          <Col lg={6}>
            <h4>Welcome to Dashboard {name}🎉 </h4>
          </Col>
          <Col lg={6}>
            <Button variant="danger" type="button" onClick={logout}>
              Logout
            </Button>
          </Col>
        </Row>
        <Row className="justify-content-center">
          <Col lg={6} className="mb-5">
            <h4>Create Post</h4>
            <Form method="post" onSubmit={handleClick}>
              <Form.Group className="mb-3">
                <Form.Label htmlFor="name">Image: </Form.Label>
                <Form.Control
                  type="file"
                  name="image"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  required={!selectedFile}
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label htmlFor="name">Title: </Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  value={inputs?.name || ""}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label htmlFor="note">Note </Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  name="note"
                  value={inputs?.note || ""}
                  onChange={handleChange}
                  required
                />
              </Form.Group>
              <Button variant="primary" type="submit">
                Submit
              </Button>
            </Form>
          </Col>
          <Col md={12}>
            <Row className="mb-3">
              <Col className="d-flex justify-content-end">
                <InputGroup style={{ maxWidth: "250px" }}>
                  <Form.Control
                    type="text"
                    name="search"
                    placeholder="Search here"
                    value={inputs?.search || ""}
                    onChange={handleSearch}
                  />
                </InputGroup>
              </Col>
            </Row>
            <div
              style={{
                maxHeight: "300px",
                overflowY: "auto",
                overflowX: "auto",
              }}
            >
              <Table striped bordered hover responsive className="mb-0">
                <thead className="table-light sticky-header">
                  <tr>
                    <th>id</th>
                    <th>Image</th>
                    <th>Name</th>
                    <th>Note</th>
                    <th>Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {data?.map((user, index) => {
                    const {
                      _id,
                      prospect: { name, note },
                      image_url,
                      createdAt,
                    } = user;
                    return (
                      <tr key={_id}>
                        <td>{index + 1}</td>
                        <td>
                          <img
                            src={image_url}
                            alt="image"
                            style={{
                              width: "50px",
                              height: "50px",
                              objectFit: "cover",
                              borderRadius: "8px",
                            }}
                          />
                        </td>
                        <td>{name}</td>
                        <td>{note}</td>
                        <td>{dateUtil.formatDate(createdAt)}</td>
                        <td>
                          <Button
                            size="sm"
                            className="me-2"
                            variant="outline-primary"
                            type="button"
                            onClick={() => handleEditClick(user, _id)}
                          >
                            Edit
                          </Button>
                          <Button
                            size="sm"
                            variant="outline-danger"
                            type="button"
                            onClick={() => handleDeleteClick(_id)}
                          >
                            Delete
                          </Button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </Table>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Dashboard;
