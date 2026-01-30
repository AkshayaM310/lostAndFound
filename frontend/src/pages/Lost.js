import React from 'react';

function Lost({ items, onItemClick, onAddItem }) {
  const containerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem'
  };

  const headerStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem'
  };

  const titleStyle = {
    color: '#391117',
    fontSize: '2.5rem',
    margin: 0,
    textShadow: 'none',
    fontWeight: '800'
  };

  const addButtonStyle = {
    background: 'linear-gradient(135deg, #8f1937, #be3656)',
    color: 'white',
    border: 'none',
    padding: '1.2rem 2.5rem',
    borderRadius: '50px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '700',
    boxShadow: '0 8px 25px rgba(143, 25, 55, 0.4)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    transform: 'translateY(0)'
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '2rem'
  };

  const cardStyle = {
    background: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '24px',
    overflow: 'hidden',
    boxShadow: '0 15px 40px rgba(57, 17, 23, 0.2)',
    cursor: 'pointer',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    border: '1px solid rgba(235, 98, 126, 0.2)',
    backdropFilter: 'blur(20px)'
  };

  const emptyStyle = {
    textAlign: 'center',
    color: '#391117',
    padding: '4rem 2rem',
    background: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '24px',
    border: '2px dashed rgba(235, 98, 126, 0.3)',
    backdropFilter: 'blur(20px)'
  };

  return (
    <div style={containerStyle}>
      <div style={headerStyle}>
        <h1 style={titleStyle}>Lost Items ({items.length})</h1>
        <button 
          style={addButtonStyle}
          onClick={onAddItem}
          onMouseOver={(e) => {
            e.target.style.transform = 'translateY(-3px)';
            e.target.style.boxShadow = '0 12px 35px rgba(143, 25, 55, 0.6)';
          }}
          onMouseOut={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 8px 25px rgba(143, 25, 55, 0.4)';
          }}
        >
          + Report Lost Item
        </button>
      </div>

      {items.length === 0 ? (
        <div style={emptyStyle}>
          <h3 style={{ marginBottom: '1rem' }}>No lost items reported yet</h3>
          <p>Be the first to report a lost item and help build our community!</p>
        </div>
      ) : (
        <div style={gridStyle}>
          {items.map(item => (
            <div 
              key={item._id} 
              style={cardStyle}
              onClick={() => onItemClick(item)}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.border = '2px solid #be3656';
                e.currentTarget.style.boxShadow = '0 20px 50px rgba(57, 17, 23, 0.3)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.border = '1px solid rgba(235, 98, 126, 0.2)';
                e.currentTarget.style.boxShadow = '0 15px 40px rgba(57, 17, 23, 0.2)';
              }}
            >
              {item.image && (
                <img 
                  src={`/uploads/${item.image}`} 
                  alt={item.title}
                  style={{ width: '100%', height: 'auto', maxHeight: '300px', objectFit: 'contain' }}
                />
              )}
              <div style={{ padding: '2rem' }}>
                <div style={{
                  display: 'inline-block',
                  padding: '6px 16px',
                  borderRadius: '25px',
                  fontSize: '12px',
                  fontWeight: 'bold',
                  color: 'white',
                  background: '#8f1937',
                  marginBottom: '1rem'
                }}>
                  LOST
                </div>
                <h3 style={{ margin: '0 0 1rem 0', color: '#391117', fontSize: '1.3rem', fontWeight: '700' }}>{item.title}</h3>
                <p style={{ color: '#600e20', margin: '0 0 1rem 0', lineHeight: '1.5' }}>
                  {item.description.length > 120 ? item.description.substring(0, 120) + '...' : item.description}
                </p>
                <div style={{ fontSize: '0.9rem', color: '#8f1937', fontWeight: '600' }}>
                  <p style={{ margin: '0.5rem 0' }}>📍 {item.location}</p>
                  <p style={{ margin: '0.5rem 0' }}>📅 {new Date(item.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Lost;