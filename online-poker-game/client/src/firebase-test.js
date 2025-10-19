import { initializeApp } from 'firebase/app';
import { getAuth, createUserWithEmailAndPassword } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyB0ZGVxH1aC3Ho6G0HUVWthBgV9zVE8O9Q",
  authDomain: "aroy-online-poker-game.firebaseapp.com",
  projectId: "aroy-online-poker-game",
  storageBucket: "aroy-online-poker-game.firebasestorage.app",
  messagingSenderId: "84205686847",
  appId: "1:84205686847:web:cd8ee55755c8abd37a688a",
  measurementId: "G-XXZG2D2S0X"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

async function testFirebase() {
  try {
    console.log('Attempting to create a test user...');
    const userCredential = await createUserWithEmailAndPassword(auth, 'test@example.com', 'password123');
    console.log('Successfully created test user:', userCredential.user.uid);
  } catch (error) {
    console.error('Error creating test user:', error.message);
  }
}

testFirebase();