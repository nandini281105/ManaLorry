import React, { useEffect, useState } from "react";
import { Container, Form, Button, Card } from "react-bootstrap";
import { getProfile, updateProfile } from "../../services/driverApi";
import "./Profile.css";

const Profile = () => {
 const [profile, setProfile] = useState({ name: '', email: '' });
 const [status, setStatus] = useState(null);

 useEffect(() => {
 const user = JSON.parse(localStorage.getItem('user'));
 const driverId = user?.id;
 if (driverId) {
 getProfile(driverId).then(res => setProfile(res.data)).catch(console.error);
 }
 }, []);

 const handleChange = (e) => {
 setProfile({ ...profile, [e.target.name]: e.target.value });
 };

 const handleSubmit = async (e) => {
 e.preventDefault();
 const user = JSON.parse(localStorage.getItem('user'));
 const driverId = user?.id;
 try {
 await updateProfile(driverId, profile);
 setStatus('Profile updated');
 } catch (err) {
 console.error(err);
 setStatus('Error updating profile');
 }
 };

 return (
 <Container className='profile-page'>
 <h2 className='page-title'>Profile</h2>
 <Card className='p-4'>
 <Form onSubmit={handleSubmit}>
 <Form.Group className='mb-3'>
 <Form.Label>Name</Form.Label>
 <Form.Control name='name' value={profile.name} onChange={handleChange} required />
 </Form.Group>
 <Form.Group className='mb-3'>
 <Form.Label>Email</Form.Label>
 <Form.Control type='email' name='email' value={profile.email} onChange={handleChange} required />
 </Form.Group>
 <Button type='submit'>Save</Button>
 </Form>
 {status && <p className='mt-3'>{status}</p>}
 </Card>
 </Container>
 );
};

export default Profile;
