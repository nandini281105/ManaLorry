import React, { useState } from "react";
import { Container, Form, Button, Card } from "react-bootstrap";
import { addFuelEntry } from "../../services/driverApi";
import "../../styles/driver-theme.css";



const FuelEntry = () => {
  const [form, setForm] = useState({ amount: '', fuel_type: '', date: '' });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addFuelEntry(form);
      setStatus('Fuel entry saved successfully');
    } catch (err) {
      console.error(err);
      setStatus('Error saving fuel entry');
    }
  };

  return (
  <div className="page-container">
    <Container className='fuelentry-page'>
      <h2 className='page-title'>Fuel Entry</h2>
      <Card className='p-4'>
        <Form onSubmit={handleSubmit}>
          <Form.Group className='mb-3'>
            <Form.Label>Amount</Form.Label>
            <Form.Control name='amount' value={form.amount} onChange={handleChange} required />
          </Form.Group>
          <Form.Group className='mb-3'>
            <Form.Label>Fuel Type</Form.Label>
            <Form.Control name='fuel_type' value={form.fuel_type} onChange={handleChange} required />
          </Form.Group>
          <Form.Group className='mb-3'>
            <Form.Label>Date</Form.Label>
            <Form.Control type='date' name='date' value={form.date} onChange={handleChange} required />
          </Form.Group>
          <Button type='submit'>Save</Button>
        </Form>
        {status && <p className='mt-3'>{status}</p>}
      </Card>
    </Container></div>
  );
};

export default FuelEntry;
