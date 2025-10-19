import React, { useState, useEffect } from 'react';
import { database, auth } from '../firebase';
import { ref, onValue, set, remove } from "firebase/database";
import Profile from './Profile';
import './FriendsList.css';

const FriendsList = () => {
  const [requests, setRequests] = useState([]);
  const [friends, setFriends] = useState({});
  const [viewingProfile, setViewingProfile] = useState(null);
  const myUid = auth.currentUser.uid;

  useEffect(() => {
    const requestsRef = ref(database, `friend_requests/${myUid}`);
    const unsubscribeRequests = onValue(requestsRef, (snapshot) => {
      const data = snapshot.val();
      const requestList = data ? Object.entries(data).map(([uid, val]) => ({ uid, ...val })) : [];
      setRequests(requestList);
    });

    const friendsRef = ref(database, `friendships/${myUid}`);
    const unsubscribeFriends = onValue(friendsRef, (snapshot) => {
      const friendsData = snapshot.val() || {};
      // To get friend emails, we need another lookup
      const friendUids = Object.keys(friendsData);
      friendUids.forEach(uid => {
        const userRef = ref(database, `users/${uid}`);
        onValue(userRef, (userSnap) => {
          setFriends(prev => ({ ...prev, [uid]: userSnap.val()?.email || '...' }));
        }, { onlyOnce: true });
      });
    });

    return () => {
      unsubscribeRequests();
      unsubscribeFriends();
    };
  }, [myUid]);

  const handleAccept = (friendUid) => {
    const friendshipRef1 = ref(database, `friendships/${myUid}/${friendUid}`);
    const friendshipRef2 = ref(database, `friendships/${friendUid}/${myUid}`);
    set(friendshipRef1, true);
    set(friendshipRef2, true);
    remove(ref(database, `friend_requests/${myUid}/${friendUid}`));
  };

  const handleDecline = (friendUid) => {
    remove(ref(database, `friend_requests/${myUid}/${friendUid}`));
  };

  return (
    <>
      <div className="friends-list-container">
        <div className="requests-section">
          <h4>Incoming Requests</h4>
          {requests.length === 0 && <p>No new requests.</p>}
          {requests.map(req => (
            <div key={req.uid} className="list-item">
              <span>{req.from}</span>
              <div className="item-actions">
                <button onClick={() => handleAccept(req.uid)} className="accept">Accept</button>
                <button onClick={() => handleDecline(req.uid)} className="decline">Decline</button>
              </div>
            </div>
          ))}
        </div>
        <div className="friends-section">
          <h4>My Friends</h4>
          {Object.keys(friends).length === 0 && <p>No friends yet.</p>}
          {Object.entries(friends).map(([uid, email]) => (
            <div key={uid} className="list-item friend-item" onClick={() => setViewingProfile(uid)}>
              <span>{email}</span>
            </div>
          ))}
        </div>
      </div>
      {viewingProfile && <Profile userId={viewingProfile} onClose={() => setViewingProfile(null)} />}
    </>
  );
};

export default FriendsList;
