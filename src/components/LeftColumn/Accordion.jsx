import React, { useState } from 'react';

const Accordion = () => {
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <div className="w3-card w3-round">
      <div className="w3-white">
        <button 
          onClick={() => toggleSection('groups')}
          className="w3-button w3-block w3-theme-l1 w3-left-align"
        >
          <i className="fa fa-circle-o-notch fa-fw w3-margin-right"></i> 
          My Groups
        </button>
        {openSection === 'groups' && (
          <div className="w3-container">
            <p>Some text..</p>
          </div>
        )}
        
        <button 
          onClick={() => toggleSection('events')}
          className="w3-button w3-block w3-theme-l1 w3-left-align"
        >
          <i className="fa fa-calendar-check-o fa-fw w3-margin-right"></i> 
          My Events
        </button>
        {openSection === 'events' && (
          <div className="w3-container">
            <p>Some other text..</p>
          </div>
        )}
        
        <button 
          onClick={() => toggleSection('photos')}
          className="w3-button w3-block w3-theme-l1 w3-left-align"
        >
          <i className="fa fa-users fa-fw w3-margin-right"></i> 
          My Photos
        </button>
        {openSection === 'photos' && (
          <div className="w3-container">
            <div className="w3-row-padding">
              <br />
              <div className="w3-half">
                <img src="https://www.w3schools.com/w3images/lights.jpg" style={{width: '100%'}} className="w3-margin-bottom" alt="lights" />
              </div>
              <div className="w3-half">
                <img src="https://www.w3schools.com/w3images/nature.jpg" style={{width: '100%'}} className="w3-margin-bottom" alt="nature" />
              </div>
              <div className="w3-half">
                <img src="https://www.w3schools.com/w3images/mountains.jpg" style={{width: '100%'}} className="w3-margin-bottom" alt="mountains" />
              </div>
              <div className="w3-half">
                <img src="https://www.w3schools.com/w3images/forest.jpg" style={{width: '100%'}} className="w3-margin-bottom" alt="forest" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Accordion;