import React, { useEffect, useState } from "react";
import { Container, Table, Card } from "react-bootstrap";
import { getExpenses } from "../../services/driverApi";
import "./Expenses.css";
import "../../styles/driver-theme.css";

const Expenses = () => {
 const [expenses, setExpenses] = useState([]);

 useEffect(() => {
 // Assume driverId is stored in localStorage user object
 const user = JSON.parse(localStorage.getItem('user'));
 const driverId = user?.id;
 if (driverId) {
 getExpenses(driverId).then(res => setExpenses(res.data)).catch(console.error);
 }
 }, []);

 return (
 <Container className='expenses-page'>
 <h2 className='page-title'>Expenses</h2>
 <Card className='p-4'>
 <Table striped bordered hover>
 <thead>
 <tr>
 <th>#</th>
 <th>Category</th>
 <th>Amount</th>
 <th>Date</th>
 </tr>
 </thead>
 <tbody>
 {expenses.map((e, idx) => (
 <tr key={e.id}>
 <td>{idx + 1}</td>
 <td>{e.category}</td>
 <td>{e.amount}</td>
 <td>{e.expense_date?.split('T')[0]}</td>
 </tr>
 ))}
 </tbody>
 </Table>
 </Card>
 </Container>
 );
};

export default Expenses;
