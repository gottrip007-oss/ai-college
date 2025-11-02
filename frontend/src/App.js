import React, { useState } from 'react';
import './App.css';

function CollegeAIAssistant() {
  const [currentPage, setCurrentPage] = useState('landing');

  if (currentPage === 'landing') {
    return (
      <div className="app">
        <div className="landing-page">
          <div>
            <h1 className="main-title">College AI Assistant</h1>
            <p className="subtitle">Your Intelligent Campus Companion</p>
            <div className="button-container">
              <button 
                onClick={() => setCurrentPage('login')}
                className="button primary-button"
              >
                Login
              </button>
              <button 
                onClick={() => setCurrentPage('register')}
                className="button secondary-button"
              >
                Register
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (currentPage === 'login') {
    return (
      <div className="app">
        <div className="landing-page">
          <div>
            <h1 className="main-title">Login</h1>
            <p className="subtitle">Access your account</p>
            <div style={{background: 'white', padding: '30px', borderRadius: '10px', color: '#333', maxWidth: '400px', margin: '0 auto'}}>
              <input 
                type="email" 
                placeholder="Email" 
                style={{width: '100%', padding: '12px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '5px'}}
              />
              <input 
                type="password" 
                placeholder="Password" 
                style={{width: '100%', padding: '12px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '5px'}}
              />
              <button 
                onClick={() => setCurrentPage('dashboard')}
                className="button primary-button"
                style={{width: '100%', margin: '10px 0'}}
              >
                Login
              </button>
            </div>
            <button 
              onClick={() => setCurrentPage('landing')}
              className="button secondary-button"
              style={{marginTop: '20px'}}
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (currentPage === 'register') {
    return (
      <div className="app">
        <div className="landing-page">
          <div>
            <h1 className="main-title">Register</h1>
            <p className="subtitle">Create your account</p>
            <div style={{background: 'white', padding: '30px', borderRadius: '10px', color: '#333', maxWidth: '400px', margin: '0 auto'}}>
              <input 
                type="text" 
                placeholder="Full Name" 
                style={{width: '100%', padding: '12px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '5px'}}
              />
              <input 
                type="email" 
                placeholder="Email" 
                style={{width: '100%', padding: '12px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '5px'}}
              />
              <input 
                type="password" 
                placeholder="Password" 
                style={{width: '100%', padding: '12px', margin: '10px 0', border: '1px solid #ddd', borderRadius: '5px'}}
              />
              <button 
                onClick={() => setCurrentPage('dashboard')}
                className="button primary-button"
                style={{width: '100%', margin: '10px 0'}}
              >
                Create Account
              </button>
            </div>
            <button 
              onClick={() => setCurrentPage('landing')}
              className="button secondary-button"
              style={{marginTop: '20px'}}
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (currentPage === 'dashboard') {
    return (
      <div style={{minHeight: '100vh', background: '#f5f5f5'}}>
        <nav style={{background: 'white', padding: '20px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)'}}>
          <div style={{maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <h1 style={{color: '#333', margin: 0}}>Dashboard</h1>
            <button 
              onClick={() => setCurrentPage('landing')}
              style={{background: '#ff4444', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer'}}
            >
              Logout
            </button>
          </div>
        </nav>
        
        <div style={{maxWidth: '1200px', margin: '0 auto', padding: '40px 20px'}}>
          <div style={{background: 'white', padding: '40px', borderRadius: '10px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)'}}>
            <h2 style={{color: '#333', marginBottom: '20px'}}>Welcome to College AI Assistant! 🎓</h2>
            <p style={{color: '#666', marginBottom: '30px'}}>Your intelligent campus companion is ready to help you.</p>
            
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '30px'}}>
              <div style={{background: '#e3f2fd', padding: '20px', borderRadius: '8px'}}>
                <h3 style={{color: '#1976d2', margin: '0 0 10px 0'}}>Students</h3>
                <p style={{fontSize: '32px', fontWeight: 'bold', color: '#1976d2', margin: 0}}>1,248</p>
              </div>
              <div style={{background: '#e8f5e8', padding: '20px', borderRadius: '8px'}}>
                <h3 style={{color: '#2e7d32', margin: '0 0 10px 0'}}>Attendance</h3>
                <p style={{fontSize: '32px', fontWeight: 'bold', color: '#2e7d32', margin: 0}}>94%</p>
              </div>
              <div style={{background: '#f3e5f5', padding: '20px', borderRadius: '8px'}}>
                <h3 style={{color: '#7b1fa2', margin: '0 0 10px 0'}}>Performance</h3>
                <p style={{fontSize: '32px', fontWeight: 'bold', color: '#7b1fa2', margin: 0}}>87%</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="landing-page">
        <div>
          <h1 className="main-title">Page Not Found</h1>
          <button 
            onClick={() => setCurrentPage('landing')}
            className="button primary-button"
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}

export default CollegeAIAssistant;