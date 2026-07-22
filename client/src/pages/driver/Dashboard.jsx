/* eslint-disable */
import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaTachometerAlt } from 'react-icons/fa';
import './Dashboard.css';

const Dashboard = () => {
  return (
    <div className="page-container">
  <Container fluid className='driver-dashboard'>
    <Row className='mt-4'>
      <Col>
        <h2 className='page-title'><FaTachometerAlt className='me-2'/>Driver Dashboard</h2>
        <Card className='p-4 mt-3'>
          <p>Welcome to the driver portal. Use the navigation menu to access trips, fuel entries, vehicle inspections, and more.</p>
        </Card>
      </Col>
    </Row>
  </Container>
</div>
  );
};

export default Dashboard;
