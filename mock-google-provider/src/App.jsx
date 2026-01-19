import { useState } from 'react'
import './App.css'

function App() {
  const BACKEND_CALLBACK_URL = "http://localhost:3001/api/auth/callback";

  return (
    <div className="google-container">
      <div className="card-google">
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" 
          height="24" 
          alt="Google"
          style={{marginBottom: '20px'}}
        />
        <h2>Choose an account</h2>
        <p className="subtitle">to continue to <strong>Target App</strong></p>
        
        <div className="account-list">
          <form action={BACKEND_CALLBACK_URL} method="POST">
             <input type="hidden" name="credential" value="simulated-jwt-token-user-1" />
             <button type="submit" className="account-item">
                <div className="avatar" style={{background: '#e91e63'}}>J</div>
                <div className="account-info">
                  <div className="name">Jane Doe</div>
                  <div className="email">jane.doe@example.com</div>
                </div>
             </button>
          </form>

          <form action={BACKEND_CALLBACK_URL} method="POST">
             <input type="hidden" name="credential" value="simulated-jwt-token-user-2" />
             <button type="submit" className="account-item">
                <div className="avatar" style={{background: '#2196f3'}}>J</div>
                <div className="account-info">
                  <div className="name">John Smith</div>
                  <div className="email">john.smith@example.com</div>
                </div>
             </button>
          </form>
          
          <div className="account-item use-another">
             <div className="avatarIcon">User</div>
             <div className="account-info">
               <div className="name">Use another account</div>
             </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
