import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [path, setPath] = useState(window.location.pathname);
  const [token, setToken] = useState(null);

  useEffect(() => {
    // Check for token in URL parameters (sent from backend redirect)
    const params = new URLSearchParams(window.location.search);
    const tokenParam = params.get('token');
    
    if (tokenParam) {
        setToken(tokenParam);
        // Optional: Clean up URL for nicer UX
        window.history.replaceState({}, '', '/dashboard'); 
        setPath('/dashboard');
    } else {
        setPath(window.location.pathname);
    }

    // Handle browser back/forward buttons
    const handlePopState = () => setPath(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleLogin = () => {
      // Redirect to our "Mock Google" React App (External Provider)
      window.location.href = 'http://localhost:5174/';
  };

  const handleLogout = () => {
      setToken(null);
      setPath('/');
      window.history.pushState({}, '', '/');
  };

  if (path === '/dashboard' || (path === '/dashboard/' && token)) {
      return (
          <div className="App">
              <h1>Dashboard</h1>
              <div className="card">
                  <h2>Welcome!</h2>
                  <p>You have successfully authenticated via the Redirect Flow.</p>
                  <div style={{
                      background: '#f4f4f4', 
                      padding: '10px', 
                      borderRadius: '4px', 
                      wordBreak: 'break-all', 
                      textAlign: 'left',
                      margin: '15px 0'
                  }}>
                      <strong>ID Token:</strong><br/>
                      <code style={{fontSize: '0.8em'}}>{token || 'No token found (did you refresh?)'}</code>
                  </div>
                  <button onClick={handleLogout}>Logout</button>
              </div>
          </div>
      )
  }

  return (
    <div className="App">
      <h1>Google Sign-In V3 Simulator</h1>
      <p>Simulating the "Redirect Mode" authentication flow.</p>
      
      <div className="card">
        <button onClick={handleLogin}>
          Sign in with Google
        </button>
        <p style={{marginTop: '1rem', fontSize: '0.9em', color: '#666', maxWidth: '400px', lineHeight: '1.5'}}>
            1. Redirects to external provider (Port 3001)<br/>
            2. User selects account<br/>
            3. Provider POSTs token to Backend<br/>
            4. Backend redirects to Dashboard with token
        </p>
      </div>
    </div>
  )
}

export default App
