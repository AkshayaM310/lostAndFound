import React from 'react';

function About() {
  const containerStyle = {
    maxWidth: '800px',
    margin: '0 auto',
    padding: '2rem'
  };

  const cardStyle = {
    background: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '24px',
    padding: '3rem',
    boxShadow: '0 20px 50px rgba(57, 17, 23, 0.3)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(235, 98, 126, 0.2)'
  };

  const titleStyle = {
    background: 'linear-gradient(135deg, #391117, #be3656)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    fontSize: '2.5rem',
    textAlign: 'center',
    marginBottom: '2rem',
    fontWeight: '800'
  };

  const sectionStyle = {
    marginBottom: '2rem'
  };

  const featureStyle = {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '1rem',
    padding: '1.5rem',
    background: 'rgba(235, 98, 126, 0.1)',
    borderRadius: '16px',
    border: '1px solid rgba(235, 98, 126, 0.2)',
    transition: 'all 0.3s ease'
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h1 style={titleStyle}>About Lost & Found</h1>
        
        <div style={sectionStyle}>
          <h3 style={{ color: '#391117', marginBottom: '1rem', fontWeight: '700' }}>Our Mission</h3>
          <p style={{ lineHeight: '1.6', color: '#600e20' }}>
            We believe that every lost item has a story and every found item has the potential to bring joy back to someone's life. 
            Our platform connects the college community to help reunite people with their belongings.
          </p>
        </div>

        <div style={sectionStyle}>
          <h3 style={{ color: '#391117', marginBottom: '1rem', fontWeight: '700' }}>How It Works</h3>
          <div style={featureStyle}>
            <span style={{ fontSize: '2rem', marginRight: '1rem' }}>📝</span>
            <div>
              <strong style={{ color: '#391117' }}>Report Items:</strong> <span style={{ color: '#600e20' }}>Lost something? Found something? Report it with photos and details.</span>
            </div>
          </div>
          <div style={featureStyle}>
            <span style={{ fontSize: '2rem', marginRight: '1rem' }}>🔍</span>
            <div>
              <strong style={{ color: '#391117' }}>Browse & Search:</strong> <span style={{ color: '#600e20' }}>Look through lost and found items to find what you're looking for.</span>
            </div>
          </div>
          <div style={featureStyle}>
            <span style={{ fontSize: '2rem', marginRight: '1rem' }}>📞</span>
            <div>
              <strong style={{ color: '#391117' }}>Connect:</strong> <span style={{ color: '#600e20' }}>Contact the reporter directly to arrange pickup or return.</span>
            </div>
          </div>
          <div style={featureStyle}>
            <span style={{ fontSize: '2rem', marginRight: '1rem' }}>🤝</span>
            <div>
              <strong style={{ color: '#391117' }}>Reunite:</strong> <span style={{ color: '#600e20' }}>Help build a stronger, more caring campus community.</span>
            </div>
          </div>
        </div>

        <div style={sectionStyle}>
          <h3 style={{ color: '#391117', marginBottom: '1rem', fontWeight: '700' }}>Community Guidelines</h3>
          <ul style={{ lineHeight: '1.8', color: '#600e20' }}>
            <li>Provide accurate descriptions and contact information</li>
            <li>Upload clear photos when possible</li>
            <li>Be respectful when contacting others</li>
            <li>Mark items as resolved when returned</li>
            <li>Only report genuine lost or found items</li>
          </ul>
        </div>

        <div style={{ textAlign: 'center', marginTop: '3rem' }}>
          <p style={{ 
            background: 'linear-gradient(135deg, #391117, #be3656)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            fontStyle: 'italic',
            fontSize: '1.2rem',
            fontWeight: '600'
          }}>
            "Together, we can make sure nothing stays lost forever."
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;