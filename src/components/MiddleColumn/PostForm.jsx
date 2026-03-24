import React, { useState } from 'react';

const PostForm = ({ onAddPost }) => {
  const [status, setStatus] = useState('');

  const handleSubmit = () => {
    if (status.trim()) {
      const newPost = {
        id: Date.now(),
        name: 'Current User',
        avatar: 'https://www.w3schools.com/w3images/avatar3.png',
        time: 'just now',
        content: status,
        images: [],
        likes: 0
      };
      onAddPost(newPost);
      setStatus('');
    }
  };

  return (
    <div className="w3-card w3-round w3-white">
      <div className="w3-container w3-padding">
        <h6 className="w3-opacity">Social Media template by w3.css</h6>
        <p 
          contentEditable="true" 
          className="w3-border w3-padding"
          onBlur={(e) => setStatus(e.target.innerText)}
          suppressContentEditableWarning={true}
        >
          Status: Feeling Blue
        </p>
        <button 
          onClick={handleSubmit} 
          className="w3-button w3-theme"
        >
          <i className="fa fa-pencil"></i>  Post
        </button>
      </div>
    </div>
  );
};

export default PostForm;