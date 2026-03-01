import React, { useState, useEffect } from 'react';
import { getMyApplications } from '../services/applicationService';
import { toast } from 'react-toastify';
import { Table, Badge } from 'react-bootstrap';
import Loader from '../components/Loader';

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const res = await getMyApplications();
      if (res.success && res.data) {
        setApplications(res.data);
      }
    } catch (err) {
      toast.error('Failed to load applications');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="container-fluid py-2">
      <h2 className="fw-bold mb-4">My Applications</h2>
      <div className="custom-table-container">
        <Table hover responsive className="custom-table align-middle m-0">
          <thead>
            <tr>
              <th>ID</th>
              <th>Scholarship Title</th>
              <th>Applied Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {applications.map(app => (
              <tr key={app.id}>
                <td>APP-{app.id}</td>
                <td className="fw-semibold">{app.scholarship?.title}</td>
                <td>{new Date(app.appliedDate).toLocaleDateString()}</td>
                <td>
                  {app.status === 'PENDING' && <Badge bg="warning" text="dark">Pending</Badge>}
                  {app.status === 'APPROVED' && <Badge bg="success">Approved</Badge>}
                  {app.status === 'REJECTED' && <Badge bg="danger">Rejected</Badge>}
                </td>
              </tr>
            ))}
            {applications.length === 0 && (
              <tr><td colSpan="4" className="text-center py-4 text-muted">You have not applied for any scholarships yet.</td></tr>
            )}
          </tbody>
        </Table>
      </div>
    </div>
  );
};

export default MyApplications;