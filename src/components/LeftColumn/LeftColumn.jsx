import React from 'react';
import Profile from './Profile';
import Accordion from './Accordion';
import Interests from './Interests';
import AlertBox from './AlertBox';
import './LeftColumn.css';

const LeftColumn = () => {
  return (
    <div className="left-column">
      <Profile />
      <Accordion />
      <Interests />
      <AlertBox />
    </div>
  );
};

export default LeftColumn;