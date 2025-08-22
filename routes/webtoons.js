// ./routes/webtoons.js

// Import necessary libraries
const express = require('express');
const router = express.Router();
const admin = require('firebase-admin');

// IMPORTANT: Initialize Firebase Admin SDK here
// It is crucial to use a try/catch block to handle potential initialization errors
try {
  // Use the service account key to authenticate with Firebase
  const serviceAccount = require('../serviceAccountKey.json');
  
  if (!admin.apps.length) {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    });
  }
} catch (error) {
  console.error('Failed to initialize Firebase Admin SDK:', error);
  console.error('Please ensure your serviceAccountKey.json file is correctly configured and located.');
}

// Get a reference to the Firestore database
const db = admin.firestore();

/* GET webtoons listing. */
router.get('/', async (req, res) => {
  try {
    const webtoonsRef = db.collection('webtoons');
    const snapshot = await webtoonsRef.get();
    const webtoons = [];
    snapshot.forEach(doc => {
      webtoons.push({ id: doc.id, ...doc.data() });
    });
    res.json(webtoons);
  } catch (error) {
    console.error('Error fetching webtoons:', error);
    res.status(500).send('Internal Server Error');
  }
});

module.exports = router;