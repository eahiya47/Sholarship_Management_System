import React, { useState, useEffect } from 'react';
import { getAllScholarships, createScholarship, deleteScholarship } from '../services/scholarshipService';
import { applyForScholarship } from '../services/applicationService';
import { toast } from 'react-toastify';
import { Button, Form, Modal, Table, Pagination } from 'react-bootstrap';
import Loader from '../components/Loader';

const Scholarships = ({ isAdminView }) => {
  const [scholarships, setScholarships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  // States for Admin logic (Create)
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    title: '', description: '', minCgpa: '', maxIncome: '',
    category: '', amount: '', deadline: ''
  });

  useEffect(() => {
    fetchScholarships(page);
  }, [page]);

  const fetchScholarships = async (p) => {
    try {
      setLoading(true);
      const res = await getAllScholarships(p, 10);
      if (res.success && res.data) {
        setScholarships(res.data.content || []);
        setTotalPages(res.data.totalPages || 0);
      }
    } catch (err) {
      toast.error('Failed to load scholarships');
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async (id) => {
    try {
      await applyForScholarship(id);
      toast.success("Successfully applied!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Application failed");
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await createScholarship(formData);
      toast.success("Scholarship created!");
      setShowModal(false);
      fetchScholarships(0);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to create scholarship");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this scholarship?")) {
      try {
        await deleteScholarship(id);
        toast.success("Scholarship deleted!");
        fetchScholarships(0);
      } catch (err) {
        toast.error("Failed to delete scholarship");
      }
    }
  };

  if (loading && page === 0) return <Loader />;

  return (
    <div className="container-fluid py-2">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold m-0">{isAdminView ? 'Manage Scholarships' : 'All Scholarships'}</h2>
        {isAdminView && (
          <Button variant="primary" className="btn-primary-gradient shadow-sm" onClick={() => setShowModal(true)}>
            + Add New
          </Button>
        )}
      </div>

      <div className="custom-table-container">
        <Table hover responsive className="custom-table align-middle m-0">
          <thead>
            <tr>
              <th>Title</th>
              <th>Category</th>
              <th>Min CGPA</th>
              <th>Max Income ($)</th>
              <th>Amount ($)</th>
              <th>Deadline</th>
              <th className="text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {scholarships.map(s => (
              <tr key={s.id}>
                <td className="fw-semibold">{s.title}</td>
                <td>{s.category}</td>
                <td>{s.minCgpa}</td>
                <td>{s.maxIncome}</td>
                <td className="text-success fw-bold">{s.amount}</td>
                <td>{new Date(s.deadline).toLocaleDateString()}</td>
                <td className="text-center">
                  {isAdminView ? (
                    <Button variant="outline-danger" size="sm" onClick={() => handleDelete(s.id)}>Delete</Button>
                  ) : (
                    <Button variant="primary" size="sm" onClick={() => handleApply(s.id)}>Apply</Button>
                  )}
                </td>
              </tr>
            ))}
            {scholarships.length === 0 && (
              <tr><td colSpan="7" className="text-center py-4 text-muted">No scholarships available.</td></tr>
            )}
          </tbody>
        </Table>
      </div>

      {totalPages > 1 && (
        <Pagination className="mt-4 justify-content-center">
          <Pagination.Prev onClick={() => setPage(p => Math.max(0, p - 1))} disabled={page === 0} />
          <Pagination.Item active>{page + 1}</Pagination.Item>
          <Pagination.Next onClick={() => setPage(p => Math.min(totalPages - 1, p + 1))} disabled={page === totalPages - 1} />
        </Pagination>
      )}

      {/* Admin Create Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Form onSubmit={handleCreate}>
          <Modal.Header closeButton>
            <Modal.Title>Create Scholarship</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <Form.Group className="mb-3"><Form.Label>Title</Form.Label><Form.Control required onChange={e => setFormData({ ...formData, title: e.target.value })} /></Form.Group>
            <Form.Group className="mb-3"><Form.Label>Category</Form.Label><Form.Control required onChange={e => setFormData({ ...formData, category: e.target.value })} /></Form.Group>
            <Form.Group className="mb-3"><Form.Label>Min CGPA</Form.Label><Form.Control type="number" step="0.1" required onChange={e => setFormData({ ...formData, minCgpa: e.target.value })} /></Form.Group>
            <Form.Group className="mb-3"><Form.Label>Max Income</Form.Label><Form.Control type="number" step="0.01" required onChange={e => setFormData({ ...formData, maxIncome: e.target.value })} /></Form.Group>
            <Form.Group className="mb-3"><Form.Label>Amount ($)</Form.Label><Form.Control type="number" step="0.01" required onChange={e => setFormData({ ...formData, amount: e.target.value })} /></Form.Group>
            <Form.Group className="mb-3"><Form.Label>Deadline</Form.Label><Form.Control type="date" required onChange={e => setFormData({ ...formData, deadline: e.target.value })} /></Form.Group>
            <Form.Group className="mb-3"><Form.Label>Description</Form.Label><Form.Control as="textarea" required onChange={e => setFormData({ ...formData, description: e.target.value })} /></Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>Close</Button>
            <Button variant="primary" type="submit">Create</Button>
          </Modal.Footer>
        </Form>
      </Modal>

    </div>
  );
};

export default Scholarships;