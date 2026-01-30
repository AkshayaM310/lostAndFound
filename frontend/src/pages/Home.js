import React from 'react';

function Home({ items, onItemClick }) {
  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem'
  };

  const heroStyle = {
    textAlign: 'center',
    color: 'white',
    marginBottom: '3rem'
  };

  const statsStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '2rem',
    marginBottom: '3rem'
  };

  const statCardStyle = {
    background: 'rgba(255, 255, 255, 0.95)',
    padding: '2.5rem',
    borderRadius: '20px',
    textAlign: 'center',
    boxShadow: '0 15px 40px rgba(57, 17, 23, 0.2)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(235, 98, 126, 0.2)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
  };

  const recentItemsStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem'
  };

  const cardStyle = {
    background: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '20px',
    overflow: 'hidden',
    boxShadow: '0 15px 40px rgba(57, 17, 23, 0.2)',
    backdropFilter: 'blur(20px)',
    cursor: 'pointer',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    border: '1px solid rgba(235, 98, 126, 0.2)'
  };

  const lostItems = items.filter(item => item.type === 'lost');
  const foundItems = items.filter(item => item.type === 'found');
  const recentItems = items.slice(0, 6);

  return (
    <div style={containerStyle}>
      <div style={heroStyle}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: '#391117' }}>Welcome to Lost & Found</h1>
        <p style={{ fontSize: '1.2rem', opacity: 0.9, color: '#600e20' }}>Help reunite lost items with their owners</p>
      </div>

      <div style={statsStyle}>
        <div style={statCardStyle}>
          <h3 style={{ fontSize: '2.5rem', color: '#8f1937', margin: 0 }}>{lostItems.length}</h3>
          <p style={{ color: '#391117', margin: '0.5rem 0 0 0', fontWeight: '600' }}>Lost Items</p>
        </div>
        <div style={statCardStyle}>
          <h3 style={{ fontSize: '2.5rem', color: '#be3656', margin: 0 }}>{foundItems.length}</h3>
          <p style={{ color: '#391117', margin: '0.5rem 0 0 0', fontWeight: '600' }}>Found Items</p>
        </div>
        <div style={statCardStyle}>
          <h3 style={{ fontSize: '2.5rem', color: '#600e20', margin: 0 }}>{items.length}</h3>
          <p style={{ color: '#391117', margin: '0.5rem 0 0 0', fontWeight: '600' }}>Total Items</p>
        </div>
      </div>

      <h2 style={{ color: '#391117', textAlign: 'center', marginBottom: '2rem', fontWeight: '800' }}>Recent Items</h2>
      <div style={recentItemsStyle}>
        {recentItems.map(item => (
          <div 
            key={item._id} 
            style={cardStyle}
            onClick={() => onItemClick(item)}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-8px)';
              e.currentTarget.style.boxShadow = '0 20px 50px rgba(57, 17, 23, 0.3)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 15px 40px rgba(57, 17, 23, 0.2)';
            }}
          >
            {item.image && (
              <img 
                src={`/uploads/${item.image}`} 
                alt={item.title}
                style={{ width: '100%', height: '200px', objectFit: 'cover' }}
              />
            )}
            <div style={{ padding: '1.5rem' }}>
              <div style={{ 
                display: 'inline-block',
                padding: '4px 12px',
                borderRadius: '20px',
                fontSize: '12px',
                fontWeight: 'bold',
                color: 'white',
                background: item.type === 'lost' ? '#8f1937' : '#be3656',
                marginBottom: '1rem'
              }}>
                {item.type.toUpperCase()}
              </div>
              <h3 style={{ margin: '0 0 0.5rem 0', color: '#391117', fontWeight: '700' }}>{item.title}</h3>
              <p style={{ color: '#600e20', fontSize: '0.9rem', margin: 0, lineHeight: '1.5' }}>
                {item.description.length > 100 ? item.description.substring(0, 100) + '...' : item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;