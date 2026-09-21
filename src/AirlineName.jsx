import React from 'react';
import { getAirlineIcon } from './mockApi';

const AirlineName = ({ name }) => {
  const iconSvg = getAirlineIcon(name);

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      {iconSvg && (
        <div 
          style={{ width: '32px', height: '32px', flexShrink: 0 }}
          dangerouslySetInnerHTML={{ __html: iconSvg }} 
        />
      )}
      <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{name}</h3>
    </div>
  );
};

export default AirlineName;
