import React from 'react';

function Home({ onLogout }) {
  return (
    <div className="home-container">
      <h2>Welcome!</h2>
      <p>You are logged in to the Inventory Management System.</p>
      {/* Future: Add navigation to different inventory modules */}
    </div>
  );
}

export default Home;
