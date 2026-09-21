import React, { useState, useRef, useEffect } from 'react';

const CityInput = ({ name, placeholder, defaultValue, cityNames, label, labelStyle, inputStyle }) => {
  const [value, setValue] = useState(defaultValue || '');
  const [isOpen, setIsOpen] = useState(false);
  const [filteredCities, setFilteredCities] = useState(cityNames);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleInputChange = (e) => {
    const val = e.target.value;
    setValue(val);
    setFilteredCities(
      cityNames.filter(city => city.toLowerCase().includes(val.toLowerCase()))
    );
    setIsOpen(true);
  };

  const handleSelect = (city) => {
    setValue(city);
    setIsOpen(false);
  };

  const popupStyle = {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    backgroundColor: '#444',
    border: '1px solid #555',
    borderRadius: '4px',
    marginTop: '2px',
    maxHeight: '200px',
    overflowY: 'auto',
    zIndex: 1000,
    boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
    textAlign: 'left'
  };

  const itemStyle = {
    padding: '8px 12px',
    cursor: 'pointer',
    borderBottom: '1px solid #555',
    color: '#eee'
  };

  const itemHoverStyle = {
    backgroundColor: '#555'
  };

  return (
    <div ref={containerRef} style={{ position: 'relative', display: 'flex', flexDirection: 'column' }}>
      <label style={labelStyle}>{label}</label>
      <input
        type="text"
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={handleInputChange}
        onFocus={() => setIsOpen(true)}
        autoComplete="off"
        required
        style={inputStyle}
      />
      {isOpen && filteredCities.length > 0 && (
        <div style={popupStyle}>
          {filteredCities.map((city, index) => (
            <div
              key={city}
              style={{
                ...itemStyle,
                ...(index === filteredCities.length - 1 ? { borderBottom: 'none' } : {})
              }}
              onMouseDown={() => handleSelect(city)}
              onMouseEnter={(e) => e.target.style.backgroundColor = itemHoverStyle.backgroundColor}
              onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
            >
              {city}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CityInput;
