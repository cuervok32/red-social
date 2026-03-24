import React from 'react';
import UpcomingEvents from './UpcomingEvents';
import FriendRequest from './FriendRequest';
import Ads from './Ads';
import './RightColumn.css';

const RightColumn = () => {
  return (
    <div className="right-column">
      <UpcomingEvents />
      <FriendRequest />
      <Ads />
    </div>
  );
};

export default RightColumn;