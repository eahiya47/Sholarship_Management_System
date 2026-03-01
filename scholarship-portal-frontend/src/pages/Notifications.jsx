import React, { useState, useEffect } from 'react';
import { getMyNotifications, markNotificationAsRead } from '../services/notificationService';
import { toast } from 'react-toastify';
import { Card, Button, Badge } from 'react-bootstrap';
import Loader from '../components/Loader';
import { FaBell } from 'react-icons/fa';

const Notifications = () => {
    const [notifications, setNotifications] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchNotifs();
    }, []);

    const fetchNotifs = async () => {
        try {
            const res = await getMyNotifications();
            if (res.success && res.data) {
                setNotifications(res.data);
            }
        } catch (err) {
            toast.error('Failed to load notifications');
        } finally {
            setLoading(false);
        }
    };

    const handleRead = async (id) => {
        try {
            await markNotificationAsRead(id);
            setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
        } catch (err) {
            toast.error("Failed to mark as read");
        }
    };

    if (loading) return <Loader />;

    return (
        <div className="container-fluid py-2">
            <h2 className="fw-bold mb-4">
                <FaBell className="me-3 pb-1 text-primary" />
                Notifications
            </h2>

            {notifications.length === 0 ? (
                <p className="text-muted text-center mt-5">You are all caught up! No notifications.</p>
            ) : (
                notifications.map(n => (
                    <Card key={n.id} className={`mb-3 border-0 shadow-sm ${n.isRead ? 'bg-white' : 'border-start border-4 border-primary'}`} style={{ backgroundColor: n.isRead ? '#fff' : '#f4faff' }}>
                        <Card.Body className="d-flex justify-content-between align-items-center">
                            <div>
                                <p className={`mb-1 ${n.isRead ? 'text-muted' : 'fw-semibold text-dark'}`}>
                                    {n.message}
                                </p>
                                <small className="text-secondary">{new Date(n.createdAt).toLocaleString()}</small>
                            </div>
                            <div>
                                {!n.isRead && (
                                    <Button variant="outline-primary" size="sm" onClick={() => handleRead(n.id)}>
                                        Mark as Read
                                    </Button>
                                )}
                                {n.isRead && <Badge bg="light" text="dark">Read</Badge>}
                            </div>
                        </Card.Body>
                    </Card>
                ))
            )}
        </div>
    );
};

export default Notifications;
