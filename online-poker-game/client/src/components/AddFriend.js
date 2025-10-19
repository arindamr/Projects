import React, { useState } from 'react';
import { database, auth } from '../firebase';
import { ref, query, orderByChild, equalTo, get, set } from "firebase/database";
import './AddFriend.css';

const AddFriend = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSendRequest = async () => {
    if (email.trim() === '' || email === auth.currentUser.email) {
      setMessage('Invalid email.');
      return;
    }

    try {
      // 1. Find the user by email
      const usersRef = ref(database, 'users');
      const q = query(usersRef, orderByChild('email'), equalTo(email));
      const snapshot = await get(q);

      if (!snapshot.exists()) {
        setMessage('User not found.');
        return;
      }

      const [targetUid] = Object.keys(snapshot.val());
      const myUid = auth.currentUser.uid;

      // 2. Create the friend request
      const requestRef = ref(database, `friend_requests/${targetUid}/${myUid}`);
      await set(requestRef, { from: auth.currentUser.email, status: 'pending' });

      setMessage('Friend request sent!');
      setEmail('');
    } catch (error) {
      setMessage('Error sending request.');
      console.error(error);
    }
  };

  return (
    <div className="add-friend-container">
      <h4>Add a Friend</h4>
      <div className="add-friend-form">
        <input 
          type="email" 
          placeholder="Enter friend's email" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button onClick={handleSendRequest}>Send Request</button>
      </div>
      {message && <p className="add-friend-message">{message}</p>}
    </div>
  );
};

export default AddFriend;
