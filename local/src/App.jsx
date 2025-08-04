import { useState } from 'react';
import './App.css';
import { Container, Form, Button, Row, Col } from 'react-bootstrap';

function App() {
  const array = JSON.parse(localStorage.getItem("array")) || [];
  const [count, setCount] = useState({
    name: "",
    email: "",
    password: "",
    gender: "",
    city: ""
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setCount({ ...count, [name]: value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    array.push(count);
    localStorage.setItem("array", JSON.stringify(array));
    console.log(array);
  }

  return (
    <Container className="my-5">
      <Form onSubmit={handleSubmit}>
        <h2 className="mb-4">User Registration</h2>
        <Form.Group className="mb-3" controlId="formName">
          <Form.Label>Name</Form.Label>
          <Form.Control
            type="text"
            placeholder="Enter name"
            name="name"
            onChange={handleChange}
            value={count.name}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formEmail">
          <Form.Label>Email address</Form.Label>
          <Form.Control
            type="email"
            placeholder="Enter email"
            name="email"
            onChange={handleChange}
            value={count.email}
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formPassword">
          <Form.Label>Password</Form.Label>
          <Form.Control
            type="password"
            placeholder="Password"
            name="password"
            onChange={handleChange}
            value={count.password}
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Gender</Form.Label>
          <Row>
            <Col>
              <Form.Check
                type="radio"
                label="Male"
                name="gender"
                value="male"
                onChange={handleChange}
                checked={count.gender === "male"}
                id="radio-male"
              />
            </Col>
            <Col>
              <Form.Check
                type="radio"
                label="Female"
                name="gender"
                value="female"
                onChange={handleChange}
                checked={count.gender === "female"}
                id="radio-female"
              />
            </Col>
          </Row>
        </Form.Group>

        <Form.Group className="mb-3" controlId="formCity">
          <Form.Label>City</Form.Label>
          <Form.Select name="city" value={count.city} onChange={handleChange}>
            <option>-- Select City --</option>
            <option value="rajkot">Rajkot</option>
            <option value="ahmedabad">Ahmedabad</option>
          </Form.Select>
        </Form.Group>

        <Button variant="primary" type="submit" className="w-100">
          Submit
        </Button>
      </Form>
    </Container>
  );
}

export default App;