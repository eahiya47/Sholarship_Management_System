import React, { useState, useEffect } from 'react';
import { getProfile, createOrUpdateProfile } from '../services/studentService';
import { toast } from 'react-toastify';
import { Card, Form, Button, Row, Col } from 'react-bootstrap';
import Loader from '../components/Loader';

const Profile = () => {
  const [profile, setProfile] = useState({
    name: '', tenthMarks: '', twelfthMarks: '', cgpa: '',
    annualIncome: '', category: '', disability: false, sports: false, exService: false
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await getProfile();
      if (res.success && res.data) {
        setProfile(res.data);
      }
    } catch (err) {
      if (err.response?.status !== 404) {
        toast.error("Could not fetch profile");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProfile({
      ...profile,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await createOrUpdateProfile(profile);
      if (res.success) {
        toast.success("Profile saved successfully!");
        setProfile(res.data);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save profile");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="container-fluid py-2">
      <h2 className="mb-4 fw-bold">My Profile</h2>
      <Card className="custom-card p-4">
        <Form onSubmit={handleSubmit}>
          <h4 className="border-bottom pb-2 mb-4 text-primary fw-semibold">Personal & Academic Details</h4>

          <Row className="mb-3">
            <Col md={6}>
              <Form.Group>
                <Form.Label>Full Name</Form.Label>
                <Form.Control type="text" name="name" value={profile.name} onChange={handleChange} required />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group>
                <Form.Label>Category</Form.Label>
                <Form.Control type="text" name="category" value={profile.category} onChange={handleChange} required />
              </Form.Group>
            </Col>
          </Row>

          <Row className="mb-3">
            <Col md={4}>
              <Form.Group>
                <Form.Label>10th Marks (%)</Form.Label>
                <Form.Control type="number" step="0.1" name="tenthMarks" value={profile.tenthMarks} onChange={handleChange} required />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group>
                <Form.Label>12th Marks (%)</Form.Label>
                <Form.Control type="number" step="0.1" name="twelfthMarks" value={profile.twelfthMarks} onChange={handleChange} required />
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group>
                <Form.Label>CGPA (0 - 10)</Form.Label>
                <Form.Control type="number" step="0.1" max="10" name="cgpa" value={profile.cgpa} onChange={handleChange} required />
              </Form.Group>
            </Col>
          </Row>

          <Row className="mb-4">
            <Col md={12}>
              <Form.Group>
                <Form.Label>Annual Family Income ($)</Form.Label>
                <Form.Control type="number" step="0.01" name="annualIncome" value={profile.annualIncome} onChange={handleChange} required />
              </Form.Group>
            </Col>
          </Row>

          <h4 className="border-bottom pb-2 mb-4 text-primary fw-semibold">Special Categories</h4>

          <Row className="mb-4">
            <Col md={4}>
              <Form.Check type="switch" id="disability" label="Person with Disability" name="disability" checked={profile.disability} onChange={handleChange} />
            </Col>
            <Col md={4}>
              <Form.Check type="switch" id="sports" label="Sports Quota" name="sports" checked={profile.sports} onChange={handleChange} />
            </Col>
            <Col md={4}>
              <Form.Check type="switch" id="exService" label="Ex-Servicemen Child" name="exService" checked={profile.exService} onChange={handleChange} />
            </Col>
          </Row>

          <Button type="submit" className="btn-primary-gradient px-4" disabled={saving}>
            {saving ? 'Saving...' : 'Save Profile'}
          </Button>
        </Form>
      </Card>
    </div>
  );
};

export default Profile;