import React, { useEffect, useState } from "react";
import { Container, Card } from "react-bootstrap";
import { useParams } from "react-router-dom";
import { getTripDetails } from "../../services/driverApi";
import "./TripDetails.css";

const TripDetails = () => {
  const { id } = useParams();
  const [trip, setTrip] = useState(null);

  useEffect(() => {
    getTripDetails(id).then(res => setTrip(res.data)).catch(console.error);
  }, [id]);

  if (!trip) return <Container className='tripdetails-page'><p>Loading...</p></Container>;

  return (
    <Container className='tripdetails-page'>
      <h2 className='page-title'>Trip Details</h2>
      <Card className='p-4'>
        <p><strong>ID:</strong> {trip.id}</p>
        <p><strong>Status:</strong> {trip.status}</p>
        <p><strong>Destination:</strong> {trip.destination}</p>
        {/* Add more fields as needed */}
      </Card>
    </Container>
  );
};

export default TripDetails;
