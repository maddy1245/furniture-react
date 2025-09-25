import React from 'react';

const ContactForm = () => {
  return (
    <div style={{
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'space-evenly',
      alignItems: 'center',
      padding: '60px 40px',
      fontFamily: 'Segoe UI, sans-serif',
      background: '#fff',
      gap: '40px'
    }}>

      {/* Left Form Section */}
      <div style={{ flex: '1', minWidth: '320px', maxWidth: '600px' }}>
        <h1 style={{ fontSize: '32px', marginBottom: '10px' }}>Get In Touch</h1>
        <p style={{ color: '#666', marginBottom: '30px' }}>
          Your email address will not be published. Required fields are marked <span style={{ color: 'red' }}>*</span>
        </p>

        <form style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <input
            type="text"
            placeholder="Your Name *"
            style={inputStyle}
          />
          <input
            type="email"
            placeholder="Email Address *"
            style={inputStyle}
          />
          <input
            type="text"
            placeholder="Subject"
            style={inputStyle}
          />
          <textarea
            rows="5"
            placeholder="Your Message *"
            style={{ ...inputStyle, resize: 'vertical', height: '140px' }}
          ></textarea>

          <button
            type="submit"
            style={{
              marginTop: '10px',
              padding: '14px 28px',
              borderRadius: '50px',
              border: '2px solid #054c73',
              background: 'transparent',
              color: '#c84b3a',
              fontWeight: '600',
              fontSize: '16px',
              cursor: 'pointer',
              width: 'fit-content',
              transition: 'all 0.3s ease'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.background = '#054c73';
              e.currentTarget.style.color = '#fff';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.color = '#054c73';
            }}
          >
            Send A Message →
          </button>
        </form>
      </div>

      {/* Right Image/Map Section */}
      <div style={{
        flex: '1',
        minWidth: '300px',
        maxWidth: '500px',
        height: '550px',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        borderRadius: '20px'
      }}>
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d586672.0472284813!2d66.82513204443785!3d25.193457045654974!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e06651d4bbf%3A0x9cf92f44555a0c23!2sKarachi%2C%20Pakistan!5e1!3m2!1sen!2s!4v1748036381999!5m2!1sen!2s" width="600" height="550" style={{border:0,borderRadius:'20px'}} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
       
      </div>
    </div>
  );
};

const inputStyle = {
  padding: '15px 20px',
  fontSize: '15px',
  borderRadius: '30px',
  border: '1px solid #ddd',
  outline: 'none',
  width: '100%',
  background: '#fff',
  boxSizing: 'border-box',
};

export default ContactForm;
