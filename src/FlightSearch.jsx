import React from 'react';
import { fetchFlights, CITIES } from './mockApi';
import CityInput from './CityInput';

function FlightSearch({ setFlights, setLoading, setError }) {
  const cityNames = Object.keys(CITIES);

  const defaultDate = new Date();
  defaultDate.setMonth(defaultDate.getMonth() + 2);
  const dateString = defaultDate.toISOString().split('T')[0];

  const handleSearch = (e) => {
    e.preventDefault();
    setError('');
    
    const originInput = e.target.origin.value;
    const destinationInput = e.target.destination.value;
    const date = e.target.date.value;
    const days = e.target.days.value;
    const timeValue = e.target.time.value;

    let idealHour = 12;
    if (timeValue === 'morning') idealHour = 8;
    else if (timeValue === 'evening') idealHour = 19;

    const origin = cityNames.find(c => c.toLowerCase() === originInput.toLowerCase());
    const destination = cityNames.find(c => c.toLowerCase() === destinationInput.toLowerCase());

    if (!origin) {
        setError(`Invalid origin: ${originInput}. Please select a city from the list.`);
        return;
    }

    if (!destination) {
        setError(`Invalid destination: ${destinationInput}. Please select a city from the list.`);
        return;
    }

    setFlights([]); // Clear previous results
    setLoading(true);

    fetchFlights(origin, destination, date, parseInt(days, 10), idealHour).then((data) => {
      setFlights(data);
      setLoading(false);
    });
  };

  const inputStyle = {
    padding: '10px 15px',
    fontSize: '1.1rem',
    borderRadius: '4px',
    border: '1px solid #777',
    width: '100%'
  };

  const labelStyle = {
    fontSize: '0.75rem',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    color: '#aaa',
    marginBottom: '5px',
    display: 'block',
    textAlign: 'left'
  };

  const fieldContainerStyle = {
    display: 'flex',
    flexDirection: 'column'
  };

  return (
    <form onSubmit={handleSearch} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '30px', gap: '20px' }}>
      <div className="search-grid">
        <div className="grid-origin">
          <CityInput
            name="origin"
            placeholder="Origin"
            defaultValue="London"
            cityNames={cityNames}
            label="Origin"
            labelStyle={labelStyle}
            inputStyle={inputStyle}
          />
        </div>
        <div className="grid-destination">
          <CityInput
            name="destination"
            placeholder="Destination"
            defaultValue="Sydney"
            cityNames={cityNames}
            label="Destination"
            labelStyle={labelStyle}
            inputStyle={inputStyle}
          />
        </div>

        <div className="grid-date" style={fieldContainerStyle}>
          <label style={labelStyle}>Departure Date</label>
          <input type="date" name="date" required defaultValue={dateString} style={inputStyle} />
        </div>

        <div className="grid-time" style={fieldContainerStyle}>
          <label style={labelStyle}>Departure Time</label>
          <select name="time" defaultValue="any" style={inputStyle}>
            <option value="morning">Morning (8am)</option>
            <option value="any">Any time (12pm)</option>
            <option value="evening">Evening (7pm)</option>
          </select>
        </div>

        <div className="grid-passengers" style={fieldContainerStyle}>
          <label style={labelStyle}>Passengers</label>
          <input type="number" name="passengers" placeholder="Passengers" defaultValue="1" min="1" style={inputStyle} />
        </div>

        <div className="grid-range" style={fieldContainerStyle}>
          <label style={labelStyle}>Range (+/- days)</label>
          <input type="number" name="days" placeholder="Days +/-" defaultValue="1" min="0" max="2" style={inputStyle} />
        </div>
      </div>

      <button type="submit" style={{ ...inputStyle, width: 'auto', backgroundColor: '#007bff', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 'bold', height: '46px', minWidth: '200px' }}>Search</button>
    </form>
  );
}

export default FlightSearch;
