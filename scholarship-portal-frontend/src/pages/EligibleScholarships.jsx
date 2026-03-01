import React, { useState, useEffect } from 'react';
import { getEligibleScholarships } from '../services/scholarshipService';
import { applyForScholarship } from '../services/applicationService';
import { toast } from 'react-toastify';
import { Table, Button } from 'react-bootstrap';
import Loader from '../components/Loader';

const EligibleScholarships = () => {
  const [scholarships, setScholarships] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEligible();
  }, []);

  const fetchEligible = async () => {
    try {
      const res = await getEligibleScholarships();
      if (res.success && res.data) {
        setScholarships(res.data);
      }
    } catch (err) {
      if (err.response?.status === 404) {
        toast.error("Please complete your profile first.");
      } else {
        toast.error('Failed to check eligibility');
      }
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

  if (loading) return <Loader />;

  return (
    <div className="container-fluid py-2">
      <h2 className="fw-bold mb-4">Eligible Scholarships</h2>
      <p className="text-muted mb-4">Scholarships tailored for you based on your completed profile.</p>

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
                  <Button variant="success" size="sm" onClick={() => handleApply(s.id)}>Apply Now</Button>
                </td>
              </tr>
            ))}
            {scholarships.length === 0 && (
              <tr><td colSpan="7" className="text-center py-4 text-muted">No eligible scholarships found at this time. Note: your profile must be complete!</td></tr>
            )}
          </tbody>
        </Table>
      </div>

    </div>
  );
};

export default EligibleScholarships;