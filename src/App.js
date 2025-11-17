import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import NavbarComponent from './components/NavbarComponent';
import ProfileCard from './components/ProfileCard';
import ProgressSection from './components/ProgressSection';
import CourseList from './components/CourseList';
import './App.css';

function App() {
  return (
    <div className="App">
      <NavbarComponent />
      <Container className="mt-4">
        <Row>
          <Col md={4}>
            <ProfileCard />
          </Col>
          <Col md={8}>
            <ProgressSection />
            <hr />
            <CourseList />
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default App;
