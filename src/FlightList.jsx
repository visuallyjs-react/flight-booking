import React, { useState, useMemo } from 'react';
import AirlineName from './AirlineName';

const FlightList = ({ flights }) => {
  const [sortCriteria, setSortCriteria] = useState('price-asc');

  const sortedFlights = useMemo(() => {
    const result = [...flights];
    switch (sortCriteria) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'duration':
        result.sort((a, b) => a.durationHours - b.durationHours);
        break;
      case 'stops':
        result.sort((a, b) => a.stopovers - b.stopovers);
        break;
      case 'baggage':
        result.sort((a, b) => b.luggage - a.luggage); // usually more baggage is better? high to low.
        break;
      default:
        break;
    }
    return result;
  }, [flights, sortCriteria]);

  const styles = {
    container: {
      maxWidth: '1000px',
      margin: '0 auto'
    },
    sortBar: {
      display: 'flex',
      justifyContent: 'flex-end',
      alignItems: 'center',
      marginBottom: '15px',
      gap: '10px'
    },
    select: {
      padding: '5px 10px',
      borderRadius: '4px',
      backgroundColor: '#444',
      color: 'white',
      border: '1px solid #666',
      fontSize: '0.9rem'
    },
    flightCard: {
      display: 'grid',
      gridTemplateColumns: '2fr 1.5fr 1fr 1fr 1fr',
      alignItems: 'center',
      backgroundColor: '#333',
      border: '1px solid #555',
      borderRadius: '8px',
      padding: '15px 20px',
      textAlign: 'left',
      gap: '20px'
    },
    airlineInfo: {
      display: 'flex',
      flexDirection: 'column'
    },
    timeInfo: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      fontSize: '0.9rem',
      color: '#ccc'
    },
    priceInfo: {
      fontSize: '1.4rem',
      fontWeight: 'bold',
      color: '#4dabf7',
      textAlign: 'right'
    },
    badge: {
      fontSize: '0.75rem',
      padding: '2px 6px',
      borderRadius: '4px',
      backgroundColor: '#444',
      marginRight: '5px',
      color: '#eee'
    }
  };

  if (!flights || flights.length === 0) {
      return null;
  }

  return (
    <div style={styles.container}>
      <div style={styles.sortBar}>
        <label style={{ fontSize: '0.85rem', color: '#aaa' }}>Sort by:</label>
        <select 
            style={styles.select} 
            value={sortCriteria} 
            onChange={(e) => setSortCriteria(e.target.value)}
        >
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="duration">Duration</option>
            <option value="stops">Number of Stops</option>
            <option value="baggage">Baggage Allowance</option>
        </select>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        {sortedFlights.map((flight) => (
        <div key={flight.id} style={styles.flightCard}>
          <div style={styles.airlineInfo}>
            <AirlineName name={flight.airline} />
            <div style={{ fontSize: '0.85rem', color: '#aaa', marginTop: '5px' }}>
              <span style={styles.badge}>{flight.refundable ? 'Refundable' : 'Non-refundable'}</span>
              <span>{flight.luggage} {flight.luggage === 1 ? 'bag' : 'bags'}</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontWeight: 'bold' }}>{new Date(flight.departureTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
              <div style={{ fontSize: '0.8rem' }}>{flight.origin.city}</div>
            </div>
            <div style={{ flex: 1, height: '1px', backgroundColor: '#555', position: 'relative', minWidth: '40px' }}>
              <div style={{ position: 'absolute', top: '-10px', width: '100%', textAlign: 'center', fontSize: '0.7rem' }}>
                {flight.stopovers === 0 ? 'Direct' : `${flight.stopovers} stop${flight.stopovers > 1 ? 's' : ''}`}
              </div>
            </div>
            <div>
              <div style={{ fontWeight: 'bold' }}>{new Date(flight.arrivalTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
              <div style={{ fontSize: '0.8rem' }}>{flight.destination.city}</div>
            </div>
          </div>

          <div style={styles.timeInfo}>
            <div>{flight.duration}</div>
            <div style={{ fontSize: '0.75rem' }}>{flight.distance} km</div>
          </div>

          <div style={{ fontSize: '0.85rem', color: '#ccc', textAlign: 'center' }}>
            {new Date(flight.departureTime).toLocaleDateString([], { month: 'short', day: 'numeric' })}
          </div>

          <div style={styles.priceInfo}>
            ${flight.price}
          </div>
        </div>
      ))}
      </div>
    </div>
  );
};

export default FlightList;
