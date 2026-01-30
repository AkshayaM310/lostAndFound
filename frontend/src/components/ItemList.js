import React from 'react';

function ItemList({ items }) {
  const cardStyle = {
    background: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '20px',
    padding: '2rem',
    marginBottom: '1.5rem',
    boxShadow: '0 15px 40px rgba(57, 17, 23, 0.2)',
    display: 'flex',
    gap: '1.5rem',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(235, 98, 126, 0.2)',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
  };

  const imageStyle = {
    width: '150px',
    height: '150px',
    objectFit: 'cover',
    borderRadius: '12px'
  };

  const typeStyle = (type) => ({
    display: 'inline-block',
    padding: '6px 16px',
    borderRadius: '25px',
    fontSize: '12px',
    fontWeight: 'bold',
    color: 'white',
    background: type === 'lost' ? '#8f1937' : '#be3656'
  });

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem', color: '#391117', fontWeight: '800' }}>
        {items.length} Item{items.length !== 1 ? 's' : ''} Found
      </h2>
      
      {items.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#391117', padding: '2rem' }}>
          No items found. Be the first to report something!
        </p>
      ) : (
        items.map(item => (
          <div key={item._id} style={cardStyle}>
            {item.image && (
              <img 
                src={`/uploads/${item.image}`} 
                alt={item.title}
                style={imageStyle}
              />
            )}
            
            <div style={{ flex: 1 }}>
              <div style={{ marginBottom: '8px' }}>
                <span style={typeStyle(item.type)}>
                  {item.type.toUpperCase()}
                </span>
              </div>
              
              <h3 style={{ marginBottom: '8px', color: '#391117', fontWeight: '700' }}>{item.title}</h3>
              <p style={{ marginBottom: '8px', color: '#600e20' }}>{item.description}</p>
              
              <div style={{ fontSize: '14px', color: '#8f1937', fontWeight: '600' }}>
                <p><strong>Category:</strong> {item.category}</p>
                <p><strong>Location:</strong> {item.location}</p>
                <p><strong>Contact:</strong> {item.contactInfo}</p>
                <p><strong>Posted:</strong> {new Date(item.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default ItemList;