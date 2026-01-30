import React, { useState } from 'react';
import axios from 'axios';

function ItemForm({ onItemAdded, onCancel }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    contactInfo: '',
    type: 'lost'
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const data = new FormData();
    Object.keys(formData).forEach(key => data.append(key, formData[key]));
    if (image) data.append('image', image);

    try {
      const response = await axios.post('/api/items', data);
      console.log('Item submitted successfully:', response.data);
      setLoading(false);
      setSubmitted(true);
      // Don't auto-redirect, let user click close
    } catch (error) {
      console.error('Error adding item:', error);
      alert('Error submitting item: ' + (error.response?.data?.message || error.message));
      setLoading(false);
    }
  };

  const handleClose = () => {
    onItemAdded(formData.type);
    setFormData({ title: '', description: '', category: '', location: '', contactInfo: '', type: 'lost' });
    setImage(null);
    setSubmitted(false);
  };

  const containerStyle = {
    minHeight: '100vh',
    background: '#f5e6ea',
    padding: '2rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  };

  const cardStyle = {
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(20px)',
    borderRadius: '24px',
    padding: '3rem',
    maxWidth: '600px',
    width: '100%',
    boxShadow: '0 25px 50px rgba(57, 17, 23, 0.3), 0 0 0 1px rgba(235, 98, 126, 0.2)',
    border: '1px solid rgba(235, 98, 126, 0.1)',
    position: 'relative',
    overflow: 'hidden'
  };

  const inputStyle = {
    width: '100%',
    padding: '1.2rem 1.5rem',
    margin: '0.5rem 0 1.5rem 0',
    border: '2px solid rgba(190, 54, 86, 0.2)',
    borderRadius: '16px',
    fontSize: '1rem',
    background: 'rgba(255, 255, 255, 0.8)',
    color: '#391117',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    outline: 'none',
    fontFamily: 'inherit'
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '6px',
          background: 'linear-gradient(90deg, #391117, #600e20, #8f1937, #be3656, #eb627e)'
        }}></div>
        <h2 style={{
          color: '#391117',
          marginBottom: '2.5rem',
          textAlign: 'center',
          fontWeight: '800',
          fontSize: '2.2rem',
          background: 'linear-gradient(135deg, #391117, #be3656)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>Report an Item</h2>
        
        <form onSubmit={handleSubmit}>
          <label style={{ display: 'block', fontWeight: '700', color: '#391117', marginBottom: '0.5rem', fontSize: '1.1rem' }}>Item Type</label>
          <select 
            value={formData.type} 
            onChange={(e) => setFormData({...formData, type: e.target.value})}
            style={inputStyle}
            onFocus={(e) => {
              e.target.style.borderColor = '#be3656';
              e.target.style.boxShadow = '0 0 0 4px rgba(190, 54, 86, 0.1)';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = 'rgba(190, 54, 86, 0.2)';
              e.target.style.boxShadow = 'none';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            <option value="lost">I Lost Something</option>
            <option value="found">I Found Something</option>
          </select>

          <label style={{ display: 'block', fontWeight: '700', color: '#391117', marginBottom: '0.5rem', fontSize: '1.1rem' }}>Item Title</label>
          <input
            type="text"
            placeholder="e.g., iPhone 12, Blue Backpack, etc."
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            style={inputStyle}
            onFocus={(e) => {
              e.target.style.borderColor = '#be3656';
              e.target.style.boxShadow = '0 0 0 4px rgba(190, 54, 86, 0.1)';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = 'rgba(190, 54, 86, 0.2)';
              e.target.style.boxShadow = 'none';
              e.target.style.transform = 'translateY(0)';
            }}
            required
          />

          <label style={{ display: 'block', fontWeight: '700', color: '#391117', marginBottom: '0.5rem', fontSize: '1.1rem' }}>Description</label>
          <textarea
            placeholder="Provide detailed description including color, size, brand, etc."
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
            style={{...inputStyle, height: '120px', resize: 'vertical'}}
            onFocus={(e) => {
              e.target.style.borderColor = '#be3656';
              e.target.style.boxShadow = '0 0 0 4px rgba(190, 54, 86, 0.1)';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = 'rgba(190, 54, 86, 0.2)';
              e.target.style.boxShadow = 'none';
              e.target.style.transform = 'translateY(0)';
            }}
            required
          />

          <label style={{ display: 'block', fontWeight: '700', color: '#391117', marginBottom: '0.5rem', fontSize: '1.1rem' }}>Category</label>
          <input
            type="text"
            placeholder="e.g., Electronics, Books, Clothing, Accessories"
            value={formData.category}
            onChange={(e) => setFormData({...formData, category: e.target.value})}
            style={inputStyle}
            onFocus={(e) => {
              e.target.style.borderColor = '#be3656';
              e.target.style.boxShadow = '0 0 0 4px rgba(190, 54, 86, 0.1)';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = 'rgba(190, 54, 86, 0.2)';
              e.target.style.boxShadow = 'none';
              e.target.style.transform = 'translateY(0)';
            }}
            required
          />

          <label style={{ display: 'block', fontWeight: '700', color: '#391117', marginBottom: '0.5rem', fontSize: '1.1rem' }}>Location</label>
          <input
            type="text"
            placeholder="Where was it lost/found? (e.g., Library, Cafeteria, Parking Lot)"
            value={formData.location}
            onChange={(e) => setFormData({...formData, location: e.target.value})}
            style={inputStyle}
            onFocus={(e) => {
              e.target.style.borderColor = '#be3656';
              e.target.style.boxShadow = '0 0 0 4px rgba(190, 54, 86, 0.1)';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = 'rgba(190, 54, 86, 0.2)';
              e.target.style.boxShadow = 'none';
              e.target.style.transform = 'translateY(0)';
            }}
            required
          />

          <label style={{ display: 'block', fontWeight: '700', color: '#391117', marginBottom: '0.5rem', fontSize: '1.1rem' }}>Contact Information</label>
          <input
            type="text"
            placeholder="Your email or phone number"
            value={formData.contactInfo}
            onChange={(e) => setFormData({...formData, contactInfo: e.target.value})}
            style={inputStyle}
            onFocus={(e) => {
              e.target.style.borderColor = '#be3656';
              e.target.style.boxShadow = '0 0 0 4px rgba(190, 54, 86, 0.1)';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onBlur={(e) => {
              e.target.style.borderColor = 'rgba(190, 54, 86, 0.2)';
              e.target.style.boxShadow = 'none';
              e.target.style.transform = 'translateY(0)';
            }}
            required
          />

          <label style={{ display: 'block', fontWeight: '700', color: '#391117', marginBottom: '0.5rem', fontSize: '1.1rem' }}>Upload Image (Optional)</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
            style={{
              ...inputStyle,
              padding: '1.5rem',
              border: '2px dashed rgba(190, 54, 86, 0.3)',
              background: 'rgba(235, 98, 126, 0.05)',
              cursor: 'pointer'
            }}
          />

          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            {submitted ? (
              <div>
                <div style={{
                  background: 'linear-gradient(135deg, #391117, #be3656)',
                  color: 'white',
                  padding: '1.5rem 2rem',
                  borderRadius: '20px',
                  marginBottom: '1.5rem',
                  fontSize: '1.2rem',
                  fontWeight: '600',
                  boxShadow: '0 10px 30px rgba(57, 17, 23, 0.3)',
                  textAlign: 'center'
                }}>
                  ✓ Item submitted successfully!
                </div>
                <button 
                  type="button"
                  onClick={handleClose}
                  style={{
                    background: 'linear-gradient(135deg, #391117, #be3656)',
                    color: 'white',
                    border: 'none',
                    padding: '1.2rem 3rem',
                    borderRadius: '50px',
                    cursor: 'pointer',
                    fontSize: '1.1rem',
                    fontWeight: '700',
                    boxShadow: '0 8px 25px rgba(57, 17, 23, 0.4)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    transform: 'translateY(0)'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.transform = 'translateY(-3px)';
                    e.target.style.boxShadow = '0 12px 35px rgba(57, 17, 23, 0.5)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = '0 8px 25px rgba(57, 17, 23, 0.4)';
                  }}
                >
                  Close
                </button>
              </div>
            ) : (
              <div>
                <button 
                  type="submit"
                  disabled={loading}
                  style={{
                    background: loading ? 'linear-gradient(135deg, #8f1937, #eb627e)' : 'linear-gradient(135deg, #391117, #be3656)',
                    color: 'white',
                    border: 'none',
                    padding: '1.2rem 3rem',
                    borderRadius: '50px',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    fontSize: '1.1rem',
                    fontWeight: '700',
                    marginRight: '1rem',
                    boxShadow: '0 8px 25px rgba(57, 17, 23, 0.4)',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    transform: 'translateY(0)',
                    opacity: loading ? 0.8 : 1
                  }}
                  onMouseEnter={(e) => {
                    if (!loading) {
                      e.target.style.transform = 'translateY(-3px)';
                      e.target.style.boxShadow = '0 12px 35px rgba(57, 17, 23, 0.5)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!loading) {
                      e.target.style.transform = 'translateY(0)';
                      e.target.style.boxShadow = '0 8px 25px rgba(57, 17, 23, 0.4)';
                    }
                  }}
                >
                  {loading ? 'Submitting...' : 'Submit'}
                </button>
                <button 
                  type="button"
                  onClick={onCancel}
                  style={{
                    background: 'transparent',
                    color: '#391117',
                    border: '2px solid rgba(190, 54, 86, 0.3)',
                    padding: '1.2rem 3rem',
                    borderRadius: '50px',
                    cursor: 'pointer',
                    fontSize: '1.1rem',
                    fontWeight: '700',
                    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    transform: 'translateY(0)'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'rgba(235, 98, 126, 0.1)';
                    e.target.style.borderColor = '#be3656';
                    e.target.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'transparent';
                    e.target.style.borderColor = 'rgba(190, 54, 86, 0.3)';
                    e.target.style.transform = 'translateY(0)';
                  }}
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default ItemForm;