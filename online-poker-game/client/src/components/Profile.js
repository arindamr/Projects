import React, { useState, useEffect } from 'react';
import { database } from '../firebase';
import { ref, onValue } from "firebase/database";
import './Profile.css';

const Profile = ({ userId, onClose }) => {
  const [profileData, setProfileData] = useState(null);

  useEffect(() => {
    if (!userId) return;

    // Fetch user data (email) and stats
    const userRef = ref(database, `users/${userId}`);
    const statsRef = ref(database, `player_stats/${userId}`);

    const unsubscribeUser = onValue(userRef, (snapshot) => {
      const userData = snapshot.val();
      setProfileData(prev => ({ ...prev, ...userData }));
    });

    const unsubscribeStats = onValue(statsRef, (snapshot) => {
      const statsData = snapshot.val() || { gamesWon: 0, biggestPot: 0 };
      setProfileData(prev => ({ ...prev, ...statsData }));
    });

    return () => {
      unsubscribeUser();
      unsubscribeStats();
    };
  }, [userId]);

  return (
    <div className="profile-overlay">
      <div className="profile-modal">
        <button className="close-button" onClick={onClose}>X</button>
        <h2>Player Profile</h2>
        {profileData ? (
          <div className="profile-content">
            <p><strong>Email:</strong> {profileData.email}</p>
            <p><strong>Games Won:</strong> {profileData.gamesWon}</p>
            <p><strong>Biggest Pot Won:</strong> ${profileData.biggestPot}</p>
          </div>
        ) : (
          <p>Loading profile...</p>
        )}
      </div>
    </div>
  );
};

export default Profile;
