import React from 'react';

function Navbar({ currentPage, setCurrentPage }) {
  const navStyle = {
    background: 'linear-gradient(135deg, #391117, #600e20)',
    backdropFilter: 'blur(20px)',
    padding: '1rem 0',
    boxShadow: '0 8px 32px rgba(57, 17, 23, 0.4)',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    borderBottom: '1px solid rgba(235, 98, 126, 0.2)'
  };

  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 2rem'
  };

  const logoStyle = {
    fontSize: '1.8rem',
    fontWeight: '800',
    background: 'linear-gradient(135deg, #eb627e, #ffffff)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text'
  };

  const tabsStyle = {
    display: 'flex',
    gap: '1rem'
  };

  const tabStyle = (isActive) => ({
    padding: '0.8rem 1.8rem',
    borderRadius: '50px',
    border: 'none',
    background: isActive ? 'linear-gradient(135deg, #be3656, #eb627e)' : 'rgba(255, 255, 255, 0.1)',
    color: 'white',
    cursor: 'pointer',
    fontWeight: '700',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    fontSize: '1rem',
    boxShadow: isActive ? '0 4px 15px rgba(190, 54, 86, 0.4)' : 'none',
    transform: 'translateY(0)'
  });

  const tabs = [
    { id: 'home', label: 'Home' },
    { id: 'lost', label: 'Lost' },
    { id: 'found', label: 'Found' },
    { id: 'about', label: 'About' }
  ];

  return (
    <nav style={navStyle}>
      <div style={containerStyle}>
        <div style={logoStyle}>🔍 Lost & Found</div>
        <div style={tabsStyle}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              style={tabStyle(currentPage === tab.id)}
              onClick={() => setCurrentPage(tab.id)}
              onMouseOver={(e) => {
                if (currentPage !== tab.id) {
                  e.target.style.background = 'rgba(235, 98, 126, 0.2)';
                }
                e.currentTarget.style.transform = 'translateY(-2px)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(190, 54, 86, 0.3)';
              }}
              onMouseOut={(e) => {
                if (currentPage !== tab.id) {
                  e.target.style.background = 'rgba(255, 255, 255, 0.1)';
                }
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = currentPage === tab.id ? '0 4px 15px rgba(190, 54, 86, 0.4)' : 'none';
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;