import React, { useEffect, useState } from "react";
import { Container, Table, Form, Button, Card } from "react-bootstrap";
import { getInspections, submitInspection } from "../../services/driverApi";
import "./VehicleInspection.css";

const VehicleInspection = () => {
 const [inspections, setInspections] = useState([]);
 const [form, setForm] = useState({ date: '', notes: '' });
 const [status, setStatus] = useState(null);

 const fetchInspections = () => {
 const user = JSON.parse(localStorage.getItem('user'));
 const driverId = user?.id;
 if (driverId) {
 getInspections(driverId).then(res => setInspections(res.data)).catch(console.error);
 }
 };

 useEffect(() => {
 fetchInspections();
 }, []);

 const handleChange = (e) => {
 setForm({ ...form, [e.target.name]: e.target.value });
 };

 const handleSubmit = async (e) => {
 e.preventDefault();
 try {
 await submitInspection(form);
 setStatus('Inspection submitted');
 fetchInspections();
 } catch (err) {
 console.error(err);
 setStatus('Error submitting inspection');
 }
 };

 return (
 <Container className='vehicleinspection-page'>
 <h2 className='page-title'>Vehicle Inspection</h2>
 <Card className='p-4 mb-4'>
 <Form onSubmit={handleSubmit}>
 <Form.Group className='mb-3'>
 <Form.Label>Date</Form.Label>
 <Form.Control type='date' name='date' value={form.date} onChange={handleChange} required />
 </Form.Group>
 <Form.Group className='mb-3'>
 <Form.Label>Notes</Form.Label>
 <Form.Control as='textarea' rows={3} name='notes' value={form.notes} onChange={handleChange} />
 </Form.Group>
 <Button type='submit'>Submit</Button>
 </Form>
 {status && <p className='mt-2'>{status}</p>}
 </Card>
 <Card className='p-4'>
 <h4>Past Inspections</h4>
 <Table striped bordered hover>
 <thead>
 <tr>
 <th>#</th>
 <th>Date</th>
 <th>Notes</th>
 </tr>
 </thead>
 <tbody>
 {inspections.map((ins, idx) => (
 <tr key={ins.id}>
 <td>{idx + 1}</td>
 <td>{ins.date?.split('T')[0]}</td>
 <td>{ins.notes}</td>
 </tr>
 ))}
 </tbody>
 </Table>
 </Card>
 </Container>
 );
};

export default VehicleInspection;
