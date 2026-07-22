import React from "react";
import { Container, Table } from "react-bootstrap";
import { FaListAlt } from "react-icons/fa";
import './MyTrips.css';
import "../../styles/driver-theme.css";

const MyTrips = () => {
 return (
 <div className="page-container">
 <Container fluid className='mytrips-page'>
 <h2 className='page-title'><FaListAlt className='me-2'/>My Trips</h2>
 <Table striped bordered hover className='mt-3'>
 <thead>
 <tr>
 <th>#</th>
 <th>Trip ID</th>
 <th>Status</th>
 <th>Destination</th>
 <th>Distance</th>
 </tr>
 </thead>
 <tbody>
 <tr>
 <td>1</td>
 <td>TRIP001</td>
 <td>Completed</td>
 <td>City A ? City B</td>
 <td>120 km</td>
 </tr>
 <tr>
 <td>2</td>
 <td>TRIP002</td>
 <td>Upcoming</td>
 <td>City B ? City C</td>
 <td>85 km</td>
 </tr>
 </tbody>
 </Table>
 </Container>
 </div>
 );
};

export default MyTrips;
