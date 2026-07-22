import React, { useState } from 'react';
import { Container, Row, Col, Card, Form, Button, Image, Dropdown } from 'react-bootstrap';
import { FaArrowLeft, FaUserCog, FaEdit, FaSignOutAlt } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import '../../styles/driver-theme.css';
import './Settings.css';

// Reusable component for a settings card
const SettingsCard = ({ title, children }) => (
  <Card className="settings-card mb-4 shadow-sm">
    <Card.Body>
      {title && <h4 className="card-title mb-3">{title}</h4>}
      {children}
    </Card.Body>
  </Card>
);

const DriverSettings = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const [profile, setProfile] = useState({
    photo: 'https://via.placeholder.com/120',
    name: 'John Doe',
    phone: '+1 234 567 890',
    email: 'john.doe@example.com',
    address: '123 Main St, City',
    emergencyContact: 'Jane Doe (555) 123‑4567',
  });

  const [account, setAccount] = useState({ username: 'johndoe', password: '', confirmPassword: '' });
  const [language, setLanguage] = useState('en');
  const [notifications, setNotifications] = useState({ trip: true, payment: false, maintenance: true });
  const [appearance, setAppearance] = useState('system'); // light | dark | system

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleAccountChange = (e) => {
    const { name, value } = e.target;
    setAccount((prev) => ({ ...prev, [name]: value }));
  };

  const toggleNotification = (key) => {
    setNotifications((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSaveAccount = (e) => {
    e.preventDefault();
    alert('Account changes saved (demo)');
  };

  const handleSaveAppearance = (e) => {
    e.preventDefault();
    alert('Appearance preference saved (demo)');
  };

  return (
    <div className="driver-settings-page">
      {/* Hero Section */}
      <div className="hero-section py-4 mb-4">
        <Container fluid>
          <Row className="align-items-center">
            <Col xs={12} md={6} className="d-flex align-items-center">
              <Button variant="link" className="back-btn me-3 p-0" href="/driver">
                <FaArrowLeft size={24} />
              </Button>
              <h2 className="hero-title d-inline-flex align-items-center mb-0">
                <FaUserCog className="me-2" /> Driver Settings
              </h2>
            </Col>
            <Col xs={12} md={6} className="text-md-end mt-3 mt-md-0">
              <p className="hero-subtitle mb-0">Manage your profile, language and account settings.</p>
            </Col>
          </Row>
        </Container>
      </div>

      <Container>
        {/* Profile Settings */}
        <SettingsCard title="Profile Settings">
          <Row className="g-3 align-items-center">
            <Col xs={12} md={3} className="text-center">
              <Image src={profile.photo} roundedCircle width={120} height={120} alt="Driver" />
            </Col>
            <Col xs={12} md={9}>
              <Form>
                <Row className="g-2">
                  <Col md={6}>
                    <Form.Group controlId="driverName" className="mb-2">
                      <Form.Label>Driver Name</Form.Label>
                      <Form.Control name="name" value={profile.name} onChange={handleProfileChange} />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group controlId="driverPhone" className="mb-2">
                      <Form.Label>Phone Number</Form.Label>
                      <Form.Control name="phone" value={profile.phone} onChange={handleProfileChange} />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group controlId="driverEmail" className="mb-2">
                      <Form.Label>Email Address</Form.Label>
                      <Form.Control name="email" type="email" value={profile.email} onChange={handleProfileChange} />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group controlId="driverAddress" className="mb-2">
                      <Form.Label>Address</Form.Label>
                      <Form.Control name="address" value={profile.address} onChange={handleProfileChange} />
                    </Form.Group>
                  </Col>
                  <Col md={12}>
                    <Form.Group controlId="driverEmergency" className="mb-2">
                      <Form.Label>Emergency Contact</Form.Label>
                      <Form.Control name="emergencyContact" value={profile.emergencyContact} onChange={handleProfileChange} />
                    </Form.Group>
                  </Col>
                </Row>
                <Button variant="primary" className="mt-3">
                  <FaEdit className="me-2" /> Edit Profile
                </Button>
              </Form>
            </Col>
          </Row>
        </SettingsCard>

        {/* Account Settings */}
        <SettingsCard title="Account Settings">
          <Form onSubmit={handleSaveAccount}>
            <Row className="g-2">
              <Col md={4}>
                <Form.Group controlId="username">
                  <Form.Label>Username</Form.Label>
                  <Form.Control name="username" value={account.username} onChange={handleAccountChange} />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group controlId="newPassword">
                  <Form.Label>New Password</Form.Label>
                  <Form.Control type="password" name="password" value={account.password} onChange={handleAccountChange} />
                </Form.Group>
              </Col>
              <Col md={4}>
                <Form.Group controlId="confirmPassword">
                  <Form.Label>Confirm Password</Form.Label>
                  <Form.Control type="password" name="confirmPassword" value={account.confirmPassword} onChange={handleAccountChange} />
                </Form.Group>
              </Col>
            </Row>
            <Button type="submit" variant="success" className="mt-3">
              Save Changes
            </Button>
          </Form>
        </SettingsCard>

        {/* Language Settings */}
        <SettingsCard title="Language Settings">
          <Form.Group controlId="languageSelect" className="w-50">
            <Form.Label>Preferred Language</Form.Label>
            <Form.Select value={language} onChange={(e) => setLanguage(e.target.value)}>
              <option value="en">English</option>
              <option value="te">తెలుగు</option>
            </Form.Select>
          </Form.Group>
        </SettingsCard>

        {/* Notification Settings */}
        <SettingsCard title="Notification Settings">
          <Form>
            <Form.Check type="switch" id="notif-trip" label="Receive Trip Notifications" checked={notifications.trip} onChange={() => toggleNotification('trip')} />
            <Form.Check type="switch" id="notif-payment" label="Receive Payment Notifications" checked={notifications.payment} onChange={() => toggleNotification('payment')} />
            <Form.Check type="switch" id="notif-maintenance" label="Receive Maintenance Alerts" checked={notifications.maintenance} onChange={() => toggleNotification('maintenance')} />
          </Form>
        </SettingsCard>

        {/* Appearance Settings */}
        <SettingsCard title="Appearance">
          <Form onSubmit={handleSaveAppearance}>
            <Form.Check type="radio" name="appearance" id="appearance-light" label="Light Theme" value="light" checked={appearance === 'light'} onChange={(e) => setAppearance(e.target.value)} />
            <Form.Check type="radio" name="appearance" id="appearance-dark" label="Dark Theme (future support)" value="dark" checked={appearance === 'dark'} onChange={(e) => setAppearance(e.target.value)} />
            <Form.Check type="radio" name="appearance" id="appearance-system" label="System Theme" value="system" checked={appearance === 'system'} onChange={(e) => setAppearance(e.target.value)} />
            <Button type="submit" variant="secondary" className="mt-2">Save Appearance</Button>
          </Form>
        </SettingsCard>

        {/* Privacy Settings */}
        <SettingsCard title="Privacy">
          <Row className="g-2">
            <Col md={6}><p><strong>Login History:</strong> 12 entries</p></Col>
            <Col md={6}><p><strong>Last Login Time:</strong> 2026-07-19 10:15 AM</p></Col>
            <Col md={12}><p><strong>Current Device:</strong> Chrome on Windows 10</p></Col>
          </Row>
        </SettingsCard>

        {/* Logout Card */}
        <Card className="logout-card text-center py-4 border-0" bg="light">
          <Card.Body>
            <FaSignOutAlt size={48} className="mb-3 text-danger" />
            <Card.Title>Logout</Card.Title>
            <Card.Text>Sign out of the driver portal.</Card.Text>
            <Button variant="danger" size="lg" onClick={handleLogout}>Logout</Button>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
};

export default DriverSettings;
