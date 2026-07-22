import React, { useEffect, useState } from "react";
import { Container, Table, Button, Spinner, Card } from "react-bootstrap";
import { getNotifications, markAllRead } from "../../services/driverApi";
import "./Notifications.css";

const Notifications = () => {
 const [notifications, setNotifications] = useState([]);
 const [loading, setLoading] = useState(true);

 const fetch = async () => {
 const user = JSON.parse(localStorage.getItem('user'));
 const driverId = user?.id;
 if (driverId) {
 try {
 const res = await getNotifications(driverId);
 setNotifications(res.data);
 } catch (err) {
 console.error(err);
 } finally {
 setLoading(false);
 }
 }
 };

 useEffect(() => {
 fetch();
 }, []);

 const handleMarkAll = async () => {
 const user = JSON.parse(localStorage.getItem('user'));
 const driverId = user?.id;
 if (driverId) {
 await markAllRead(driverId);
 fetch();
 }
 };

 return (
 <Container className='notifications-page'>
 <h2 className='page-title'>Notifications</h2>
 <Card className='p-4'>
 <Button variant='secondary' className='mb-3' onClick={handleMarkAll}>Mark All as Read</Button>
 {loading ? (
 <Spinner animation='border' />
 ) : (
 <Table striped bordered hover>
 <thead>
 <tr>
 <th>#</th>
 <th>Message</th>
 <th>Date</th>
 <th>Status</th>
 </tr>
 </thead>
 <tbody>
 {notifications.map((n, idx) => (
 <tr key={n.id} className={n.is_read ? '' : 'table-primary'}>
 <td>{idx + 1}</td>
 <td>{n.message}</td>
 <td>{n.created_at?.split('T')[0]}</td>
 <td>{n.is_read ? 'Read' : 'Unread'}</td>
 </tr>
 ))}
 </tbody>
 </Table>
 )}
 </Card>
 </Container>
 );
};

export default Notifications;
