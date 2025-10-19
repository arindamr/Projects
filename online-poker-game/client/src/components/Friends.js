import React from 'react';
import AddFriend from './AddFriend';
import FriendsList from './FriendsList';
import './Friends.css';

const Friends = ({ onClose }) => {
  return (
    <div className="friends-overlay">
      <div className="friends-modal">
        <button className="close-button" onClick={onClose}>X</button>
        <h2>Friends</h2>
        <AddFriend />
        <FriendsList />
      </div>
    </div>
  );
};

export default Friends;
