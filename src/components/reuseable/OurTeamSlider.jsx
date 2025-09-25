import React from 'react';

const TeamSection = () => {
  const team = [
    {
      name: 'Mahad Ur Rehman',
      title: 'Interior Stylist',
      img: 'https://photosly.in/wp-content/uploads/2024/04/whatsapp-dp-images.jpg',
    },
    {
      name: 'Mahad Ur Rehman',
      title: 'CAD Artist',
      img: 'https://photosly.in/wp-content/uploads/2024/04/whatsapp-dp-images.jpg',
    },
    {
      name: 'Mahad Ur Rehman',
      title: 'Founder & CEO',
      img: 'https://photosly.in/wp-content/uploads/2024/04/whatsapp-dp-images.jpg',
    },
    {
      name: 'Mahad Ur Rehman',
      title: 'Senior Architect',
      img: 'https://photosly.in/wp-content/uploads/2024/04/whatsapp-dp-images.jpg',
    }
  ];

  return (
    <div style={{
      padding: '60px 20px',
      textAlign: 'center',
      background: '#f9f9fb',
    }}>
      <p style={{
        color: '#03344f',
        letterSpacing: '2px',
        fontWeight: 'bold',
        fontSize: '14px',
        marginBottom: '10px'
      }}>OUR TEAM</p>

      <h1 style={{
        fontSize: '40px',
        marginBottom: '50px',
        color: '#222',
        fontWeight: '600'
      }}>
        Meet Our Professional Team
      </h1>

      <div style={{
        display: 'flex',
        justifyContent: 'center',
        gap: '30px',
        flexWrap: 'wrap',
        
      }}>
        {team.map((member, index) => (
          <div key={index} style={{
            background: '#fff',
            borderRadius: '18px',
            padding: '30px 20px',
            width: '300px',
            
            boxShadow: '0 8px 24px rgba(0,0,0,0.08)',
            transition: 'transform 0.3s, box-shadow 0.3s',
            cursor: 'pointer',
          }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.15)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 24px rgba(0,0,0,0.08)';
            }}
          >
            <div style={{ marginBottom: '20px' }}>
              <img
                src={member.img}
                alt={member.name}
                style={{
                  width: '120px',
                  height: '120px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '6px solid #03344f',
                  marginBottom: '10px',
                }}
              />
            </div>
            <h3 style={{
              margin: '10px 0 5px',
              fontSize: '18px',
              fontWeight: '600',
              color: '#333',
            }}>{member.name}</h3>
            <p style={{
              color: '#777',
              fontSize: '14px',
              fontStyle: 'italic'
            }}>{member.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TeamSection;
