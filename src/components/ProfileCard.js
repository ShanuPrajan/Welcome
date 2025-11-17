import React from 'react';
import { Card } from 'react-bootstrap';

const ProfileCard = () => {
  return (
    <Card className="text-center">
      <Card.Img variant="top" src="https://via.placeholder.com/150" alt="Profile" />
      <Card.Body>
        <Card.Title>John Doe</Card.Title>
        <Card.Text>john.doe@example.com</Card.Text>
      </Card.Body>
    </Card>
  );
};

export default ProfileCard;