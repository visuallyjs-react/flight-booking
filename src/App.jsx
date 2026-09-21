import React, { useState } from 'react';
import FlightChart from './FlightChart';
import FlightList from './FlightList';
import FlightSearch from './FlightSearch';

const greenToBlueGradient = [
    ["0%", "#8FBC8F"],
    ["50%", "#59a59d"],
    ["100%", "#396698"]
]

function App() {
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  return (
    <div className="vjs-flight-booking">
      <h1 style={{ marginTop: '0', marginBottom: '20px' }}>Flight Search</h1>
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <linearGradient id="plotGradient" x1="0%" y1="100%" x2="100%" y2="0%">
              {greenToBlueGradient.map(s => <stop offset={s[0]} stopColor={s[1]} key={s[0]} />)}
          </linearGradient>
        </defs>
      </svg>
      <FlightSearch setFlights={setFlights} setLoading={setLoading} setError={setError} />

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {loading && <p>Searching for flights...</p>}

      <FlightChart flights={flights} showBaggageInMarker={true}/>

      <FlightList flights={flights} />
    </div>
  );
}

export default App;
