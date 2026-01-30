import React from 'react';

function ItemDetail({ item, onBack }) {
  const containerStyle = {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '2rem'
  };

  const cardStyle = {
    background: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '24px',
    overflow: 'hidden',
    boxShadow: '0 20px 50px rgba(57, 17, 23, 0.3)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(235, 98, 126, 0.2)'
  };

  const backButtonStyle = {
    background: 'rgba(235, 98, 126, 0.1)',
    border: 'none',
    padding: '1rem 2rem',
    borderRadius: '50px',
    cursor: 'pointer',
    marginBottom: '2rem',
    color: '#391117',
    fontWeight: '700',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    transform: 'translateY(0)'
  };

  const typeStyle = {
    display: 'inline-block',
    padding: '8px 20px',
    borderRadius: '25px',
    fontSize: '14px',
    fontWeight: 'bold',
    color: 'white',
    background: item.type === 'lost' 
      ? 'linear-gradient(135deg, #8f1937, #be3656)' 
      : 'linear-gradient(135deg, #be3656, #eb627e)',
    marginBottom: '1.5rem'
  };

  const infoRowStyle = {
    display: 'flex',
    alignItems: 'center',
    padding: '1rem 0',
    borderBottom: '1px solid rgba(235, 98, 126, 0.1)'
  };

  const iconStyle = {
    fontSize: '1.5rem',
    marginRight: '1rem',
    width: '40px'
  };

  const contactStyle = {
    background: 'linear-gradient(135deg, #391117, #be3656)',
    color: 'white',
    padding: '2rem',
    borderRadius: '20px',
    marginTop: '2rem',
    textAlign: 'center',
    boxShadow: '0 10px 30px rgba(57, 17, 23, 0.3)'
  };

  return (
    <div style={containerStyle}>
      <button 
        style={backButtonStyle}
        onClick={onBack}
        onMouseOver={(e) => {
          e.target.style.background = 'rgba(235, 98, 126, 0.2)';
          e.target.style.transform = 'translateY(-2px)';
        }}
        onMouseOut={(e) => {
          e.target.style.background = 'rgba(235, 98, 126, 0.1)';
          e.target.style.transform = 'translateY(0)';
        }}
      >
        ← Back to List
      </button>

      <div style={cardStyle}>
        {item.image && (
          <img 
            src={`/uploads/${item.image}`} 
            alt={item.title}
            style={{ width: '100%', height: '400px', objectFit: 'cover' }}
          />
        )}
        
        <div style={{ padding: '2.5rem' }}>
          <div style={typeStyle}>
            {item.type.toUpperCase()}
          </div>
          
          <h1 style={{ margin: '0 0 1.5rem 0', color: '#391117', fontSize: '2.2rem', fontWeight: '800' }}>
            {item.title}
          </h1>
          
          <div style={infoRowStyle}>
            <span style={iconStyle}>📝</span>
            <div>
              <strong style={{ color: '#391117' }}>Description:</strong>
              <p style={{ margin: '0.5rem 0 0 0', lineHeight: '1.6', color: '#600e20' }}>
                {item.description}
              </p>
            </div>
          </div>

          <div style={infoRowStyle}>
            <span style={iconStyle}>🏷️</span>
            <div>
              <strong style={{ color: '#391117' }}>Category:</strong>
              <span style={{ marginLeft: '0.5rem', color: '#600e20' }}>{item.category}</span>
            </div>
          </div>

          <div style={infoRowStyle}>
            <span style={iconStyle}>📍</span>
            <div>
              <strong style={{ color: '#391117' }}>Location:</strong>
              <span style={{ marginLeft: '0.5rem', color: '#600e20' }}>{item.location}</span>
            </div>
          </div>

          <div style={infoRowStyle}>
            <span style={iconStyle}>📅</span>
            <div>
              <strong style={{ color: '#391117' }}>Date Posted:</strong>
              <span style={{ marginLeft: '0.5rem', color: '#600e20' }}>
                {new Date(item.createdAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </span>
            </div>
          </div>

          <div style={contactStyle}>
            <h3 style={{ margin: '0 0 1rem 0' }}>Contact Information</h3>
            <p style={{ fontSize: '1.1rem', margin: 0 }}>
              📞 {item.contactInfo}
            </p>
            <p style={{ fontSize: '0.9rem', margin: '1rem 0 0 0', opacity: 0.9 }}>
              Please contact the reporter to arrange pickup or return
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ItemDetail;