import { useState } from "react";
import { Container, Form, Button, Card } from "react-bootstrap";
import API from "../services/api";

function AdminPanel() {
  const [data, setData] = useState({
    name: "",
    description: "",
    minCgpa: "",
    minTenthMarks: "",
    minTwelfthMarks: "",
    maxIncome: "",
    amount: "",
    deadline: "",
  });

  const handleChange = (e) => {
    setData({...data, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/scholarships", data);
    alert("Scholarship Created!");
  };

  return (
    <Container className="py-4">
      <Card className="p-4 shadow rounded-4">
        <h3>Create Scholarship</h3>
        <Form onSubmit={handleSubmit}>
          <Form.Control className="mb-2" name="name" placeholder="Name" onChange={handleChange}/>
          <Form.Control className="mb-2" name="description" placeholder="Description" onChange={handleChange}/>
          <Form.Control className="mb-2" name="minCgpa" placeholder="Min CGPA" type="number" onChange={handleChange}/>
          <Form.Control className="mb-2" name="minTenthMarks" placeholder="Min 10th Marks" type="number" onChange={handleChange}/>
          <Form.Control className="mb-2" name="minTwelfthMarks" placeholder="Min 12th Marks" type="number" onChange={handleChange}/>
          <Form.Control className="mb-2" name="maxIncome" placeholder="Max Income" type="number" onChange={handleChange}/>
          <Form.Control className="mb-2" name="amount" placeholder="Amount" type="number" onChange={handleChange}/>
          <Form.Control className="mb-2" name="deadline" type="date" onChange={handleChange}/>
          <Button type="submit">Create</Button>
        </Form>
      </Card>
    </Container>
  );
}

export default AdminPanel;