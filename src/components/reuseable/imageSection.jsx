import React from 'react';
import Img2 from '/shape.png';

const ImageSection = (props) => {
  return (
    <section id='about' style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: '#f6f8fc',
      padding: '80px 16%',
      flexWrap: 'wrap'
    }}>
      {/* Text Section */}
      <div style={{ flex: '1', minWidth: '300px' }}>
        <h2 style={{ fontWeight: '700', marginBottom: '20px' }}>{props.heading}</h2>
        <p style={{ color: '#555', lineHeight: '1.7', marginBottom: '30px' }}>
          {props.text}
        </p>
        <button
          className="btn"
          style={{
            backgroundColor: '#054c73',
            color: '#fff',
            padding: '12px 30px',
            borderRadius: '25px',
            fontWeight: 'bold',
            border: 'none',
            cursor: 'pointer'
          }}
        >
          Learn More
        </button>
      </div>

      {/* Image Section */}
      <div style={{
        flex: '1',
        position: 'relative',
        minWidth: '300px',
        display: 'flex',
        justifyContent: 'center',
        marginTop: '30px'
      }}>
        {/* Shape behind image */}
        <img
          src={Img2}
          alt="Shape"
          style={{
            position: 'absolute',
            right: '-10%',
            top: '50%',
            transform: 'translateY(-50%)',
            zIndex: '1',
            height: '80%',
          }}
        />
        {/* Main image */}
        <img
          src={props.img}
          alt="Main"
          style={{
            borderRadius: '20px',
            height:'620px',
            width: '90%',
            maxWidth: '450px',
            zIndex: '2'
          }}
        />
      </div>
    </section>
  );
};

export default ImageSection;
