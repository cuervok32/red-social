import React, { useState } from 'react';
import PostForm from './PostForm';
import Post from './Post';
import './MiddleColumn.css';

const MiddleColumn = () => {
  const [posts, setPosts] = useState([
    {
      id: 1,
      name: 'John Doe',
      avatar: 'https://www.w3schools.com/w3images/avatar2.png',
      time: '1 min',
      content: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      images: ['lights.jpg', 'nature.jpg'],
      likes: 0
    },
    {
      id: 2,
      name: 'Jane Doe',
      avatar: 'https://www.w3schools.com/w3images/avatar5.png',
      time: '16 min',
      content: 'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      images: [],
      likes: 0
    },
    {
      id: 3,
      name: 'Angie Jane',
      avatar: 'https://www.w3schools.com/w3images/avatar6.png',
      time: '32 min',
      content: 'Have you seen this?',
      images: ['nature.jpg'],
      likes: 0
    }
  ]);

  const addPost = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  const handleLike = (postId) => {
    setPosts(posts.map(post => 
      post.id === postId ? {...post, likes: post.likes + 1} : post
    ));
  };

  return (
    <div className="middle-column">
      <PostForm onAddPost={addPost} />
      {posts.map(post => (
        <Post 
          key={post.id} 
          post={post} 
          onLike={handleLike}
        />
      ))}
    </div>
  );
};

export default MiddleColumn;