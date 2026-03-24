import React from 'react';

const Interests = () => {
  const interests = [
    'News', 'W3Schools', 'Labels', 'Games', 'Friends', 
    'Games', 'Friends', 'Food', 'Design', 'Art', 'Photos'
  ];
  
  const themeClasses = [
    'w3-theme-d5', 'w3-theme-d4', 'w3-theme-d3', 'w3-theme-d2', 'w3-theme-d1',
    'w3-theme', 'w3-theme-l1', 'w3-theme-l2', 'w3-theme-l3', 'w3-theme-l4', 'w3-theme-l5'
  ];

  return (
    <div className="w3-card w3-round w3-white w3-hide-small">
      <div className="w3-container">
        <p>Interests</p>
        <p>
          {interests.map((interest, index) => (
            <span 
              key={index} 
              className={`w3-tag w3-small ${themeClasses[index % themeClasses.length]} w3-margin-bottom`}
            >
              {interest}
            </span>
          ))}
        </p>
      </div>
    </div>
  );
};

export default Interests;