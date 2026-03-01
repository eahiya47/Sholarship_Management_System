import React, { useState, useEffect } from 'react';
import { getAllApplications, updateApplicationStatus } from '../services/applicationService';
import { toast } from 'react-toastify';
import { Table, Button, Badge, Pagination } from 'react-bootstrap';
import Loader from '../components/Loader';

const ApplicationsManagement = () => {
    const [applications, setApplications] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    useEffect(() => {
        fetchApps(page);
    }, [page]);

    const fetchApps = async (p) => {
        setLoading(true);
        try {
            const res = await getAllApplications(p, 10);
            if (res.success && res.data) {
                setApplications(res.data.content || []);
                setTotalPages(res.data.totalPages || 0);
            }
        } catch (err) {
            toast.error('Failed to load applications');
        } finally {
            setLoading(false);
        }
    };

    const handleUpdate = async (id, status) => {
        if (window.confirm(`Are you sure you want to ${status.toLowerCase()} this application?`)) {
            try {
                await updateApplicationStatus(id, status);
                toast.success(`Application ${status}`);
                fetchApps(page);
            } catch (err) {
                toast.error("Status update failed");
            }
        }
    };

    if (loading && page === 0) return <Loader />;

    return (
        <div className="container-fluid py-2">
            <h2 className="fw-bold mb-4">Manage Applications</h2>

            <div className="custom-table-container">
                <Table hover responsive className="custom-table align-middle m-0">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Student Name</th>
                            <th>Student CGPA</th>
                            <th>Scholarship</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th className="text-center">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {applications.map(app => (
                            <tr key={app.id}>
                                <td>APP-{app.id}</td>
                                <td className="fw-semibold">{app.student?.name}</td>
                                <td>{app.student?.cgpa}</td>
                                <td>{app.scholarship?.title}</td>
                                <td>{new Date(app.appliedDate).toLocaleDateString()}</td>
                                <td>
                                    {app.status === 'PENDING' && <Badge bg="warning" text="dark">Pending</Badge>}
                                    {app.status === 'APPROVED' && <Badge bg="success">Approved</Badge>}
                                    {app.status === 'REJECTED' && <Badge bg="danger">Rejected</Badge>}
                                </td>
                                <td className="text-center">
                                    {app.status === 'PENDING' && (
                                        <div className="btn-group">
                                            <Button variant="outline-success" size="sm" onClick={() => handleUpdate(app.id, 'APPROVED')}>Approve</Button>
                                            <Button variant="outline-danger" size="sm" onClick={() => handleUpdate(app.id, 'REJECTED')}>Reject</Button>
                                        </div>
                                    )}
                                    {app.status !== 'PENDING' && <span className="text-muted">Reviewed</span>}
                                </td>
                            </tr>
                        ))}
                        {applications.length === 0 && (
                            <tr><td colSpan="7" className="text-center py-4 text-muted">No applications found.</td></tr>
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
        </div>
    );
};

export default ApplicationsManagement;
