import React from 'react';

const Post = ({ post, onLike }) => {
  return (
    <div className="w3-container w3-card w3-white w3-round w3-margin">
      <br />
      <img 
        src={post.avatar} 
        alt="Avatar" 
        className="w3-left w3-circle w3-margin-right" 
        style={{width: '60px'}} 
      />
      <span className="w3-right w3-opacity">{post.time}</span>
      <h4>{post.name}</h4>
      <br />
      <hr className="w3-clear" />
      <p>{post.content}</p>
      
      {post.images.length > 0 && (
        <div className="w3-row-padding" style={{margin: '0 -16px'}}>
          {post.images.map((image, index) => (
            <div key={index} className={post.images.length > 1 ? "w3-half" : "w3-col"}>
              <img 
                src={`https://www.w3schools.com/w3images/${image}`} 
                style={{width: '100%'}} 
                alt={`post ${index}`} 
                className="w3-margin-bottom" 
              />
            </div>
          ))}
        </div>
      )}
      
      <button 
        onClick={() => onLike(post.id)} 
        className="w3-button w3-theme-d1 w3-margin-bottom"
      >
        <i className="fa fa-thumbs-up"></i>  Like {post.likes > 0 && `(${post.likes})`}
      </button>
      <button className="w3-button w3-theme-d2 w3-margin-bottom">
        <i className="fa fa-comment"></i>  Comment
      </button>
    </div>
  );
};

export default Post;