const express = require('express');
const cors = require('cors');
const app = express();
const port = 3001;

app.use(express.urlencoded({ extended: true }));
app.use(express.json()); // Good practice to have both
app.use(cors());

// 1. Simulate the "Google Login Page"
// Now handling by external React App on port 5174
// app.get('/mock-google-auth', ...) - REMOVED


// 2. Simulate the Callback from Google
// Google sends a POST request with the 'credential' (ID token) 
app.post('/api/auth/callback', (req, res) => {
  const { credential } = req.body;
  console.log('Received credential from Google:', credential);

  // In a real app, you would verify the token here using google-auth-library
  // const payload = await client.verifyIdToken({ ... });

  // 3. Authenticate the user and redirect back to Frontend
  // We can set a cookie (Session Pattern) or pass it in the URL (Echo Pattern)
  // Here we'll simulate setting a "session" via query param for visibility in the frontend
  
  // Note: For a real session, you'd do:
  // res.cookie('session_id', 'xyz', { httpOnly: true });
  // res.redirect('http://localhost:5173/dashboard');

  res.redirect(`http://localhost:5173/dashboard?token=${credential}`);
});

app.listen(port, () => {
  console.log(`Backend listening on port ${port}`);
});
