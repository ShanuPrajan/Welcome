import React from 'react';
import { ListGroup } from 'react-bootstrap';

const CourseList = () => {
  const courses = [
    { name: 'React Basics', status: 'Completed' },
    { name: 'Advanced JavaScript', status: 'In Progress' },
    { name: 'Bootstrap Styling', status: 'Pending' },
    { name: 'Node.js Fundamentals', status: 'Completed' },
  ];

  return (
    <div>
      <h4>My Courses</h4>
      <ListGroup>
        {courses.map((course, index) => (
          <ListGroup.Item key={index}>
            {course.name} - <strong>{course.status}</strong>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
};

export default CourseList;