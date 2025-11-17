import React from 'react';
import { ProgressBar } from 'react-bootstrap';

const ProgressSection = () => {
  return (
    <div>
      <h4>Overall Progress</h4>
      <ProgressBar now={75} label={`${75}%`} />
    </div>
  );
};

export default ProgressSection;