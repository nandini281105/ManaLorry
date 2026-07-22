
import { Container, Row, Col } from 'react-bootstrap';
import { Outlet } from 'react-router-dom';
import DriverSidebar from '../components/DriverSidebar';
import './DriverLayout.css';

const DriverLayout = () => (
  <Container fluid className='driver-layout'>
    <Row>
      <Col xs={2} className='p-0'>
        <DriverSidebar />
      </Col>
      <Col xs={10} className='p-4'>
        <Outlet />
      </Col>
    </Row>
  </Container>
);

export default DriverLayout;
