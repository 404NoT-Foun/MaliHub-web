import React from 'react';
import LandingPage from './pages/LandingPage';
import './styles/global.css';
import './styles/components.css';

function App() {
  // Later, we will add routing logic here to switch between pages
  // based on the URL. For now, we just show the landing page.
  return (
    <div className="App">
      <LandingPage />
    </div>
  );
}

export default App;
