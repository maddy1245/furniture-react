import React from 'react';

import Banner from '/banner.png';

const BannerComponent = (props) => {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '600px',
        overflow: 'hidden',
      }}
    >
      <img
        src={Banner}
        alt=""
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      <h1
        style={{
          position: 'absolute',
          top: '70%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          fontSize: '70px',
          fontWeight: 'bold',
          color:'03344f',
          objectFit:'contain',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          overlay:'2',
          WebkitBackgroundClip: 'text',
        }}
      >
        {props.text}
      </h1>
    </div>
  );
};

export default BannerComponent;
