const ADJECTIVES = ["Global", "Sky", "Pacific", "Oceanic", "Alpine", "Vista", "Euro", "Royal", "North", "Swift", "Horizon", "Blue", "Silver", "Emerald", "Zenith"];
const NOUNS = ["Air", "Ways", "Lines", "Fly", "Jet", "Aero", "Wings", "Link", "Express", "Voyage", "Path", "Skyway", "Orbit"];
const colors = ['#f03e3e', '#d6336c', '#ae3ec9', '#7048e8', '#4263eb', '#1c7ed6', '#1098ad', '#0ca678', '#37b24d', '#74b816', '#f59f00', '#f76707'];

const generatePlausibleAirlines = (count) => {
    const names = new Set();
    while (names.size < count) {
        const adj = ADJECTIVES[randomInt(0, ADJECTIVES.length - 1)];
        const noun = NOUNS[randomInt(0, NOUNS.length - 1)];
        const name = Math.random() > 0.5 ? `${adj} ${noun}` : `${adj}${noun}`;
        if (name.length <= 16) {
            names.add(name);
        }
    }
    return Array.from(names);
};

const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

const getInitials = (name) => {
    const parts = name.split(/(?=[A-Z])|[\s-]/).filter(Boolean);
    if (parts.length >= 2) {
        return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
};

const generateAirlineIcon = (name) => {
    const initials = getInitials(name);
    const color = colors[Math.abs(name.split('').reduce((a, b) => { a = ((a << 5) - a) + b.charCodeAt(0); return a & a }, 0)) % colors.length];

    return `<svg overflow="visible" width="32" height="32" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="15" fill="${color}" />
        <text x="16" y="16" stroke="none" text-anchor="middle" dy=".3em" fill="white" font-family="sans-serif" font-size="12" font-weight="bold">${initials}</text>
    </svg>`;
};

const AIRLINE_DATA = generatePlausibleAirlines(10).map(name => ({
    name,
    icon: generateAirlineIcon(name)
}));

const AIRLINES = AIRLINE_DATA.map(a => a.name);

export const getAirlineIcon = (name) => {
    const airline = AIRLINE_DATA.find(a => a.name === name);
    return airline ? airline.icon : null;
};

export const CITIES = {
    "New York": { lat: 40.71, lng: -74.00 },
    "London": { lat: 51.51, lng: -0.13 },
    "Paris": { lat: 48.86, lng: 2.33 },
    "Sydney": { lat: -33.86, lng: 151.20 },
    "Los Angeles": { lat: 34.05, lng: -118.24 },
    "Berlin": { lat: 52.52, lng: 13.41 },
    "Casablanca": { lat: 33.58, lng: -7.62 },
    "Tokyo": { lat: 35.68, lng: 139.77 },
    "Beijing": { lat: 39.90, lng: 116.42 },
    "Hong Kong": { lat: 22.30, lng: 114.17 },
    "Istanbul": { lat: 41.01, lng: 28.98 },
    "Singapore": { lat: 1.29, lng: 103.85 },
    "Melbourne": { lat: -37.81, lng: 144.96 },
    "Barcelona": { lat: 41.38, lng: 2.17 },
    "Rome": { lat: 41.90, lng: 12.50 },
};

const generateUUID = () => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
};

// Function to calculate Great Circle Distance
const getGreatCircleDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Radius of the Earth in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a =
        0.5 - Math.cos(dLat) / 2 +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
        (1 - Math.cos(dLon)) / 2;

    return R * 2 * Math.asin(Math.sqrt(a));
}

// Function to estimate flight time
const estimateFlightTime = (distance) => {
    const avgAirbusSpeedKmh = 900; // Average speed of an Airbus in km/h
    const time = distance / avgAirbusSpeedKmh;
    const hours = Math.floor(time);
    const minutes = Math.round((time - hours) * 60);
    return `${hours}h ${minutes}m`;
}


const generateRandomFlight = (date, idealHour = 12) => {
    const airline = AIRLINES[randomInt(0, AIRLINES.length - 1)];

    const cityKeys = Object.keys(CITIES);
    const originCityName = cityKeys[randomInt(0, cityKeys.length - 1)];
    let destinationCityName = cityKeys[randomInt(0, cityKeys.length - 1)];
    while (destinationCityName === originCityName) {
        destinationCityName = cityKeys[randomInt(0, cityKeys.length - 1)];
    }

    const originCity = CITIES[originCityName];
    const destinationCity = CITIES[destinationCityName];

    const distance = getGreatCircleDistance(originCity.lat, originCity.lng, destinationCity.lat, destinationCity.lng);

    let stopovers = 0;
    if (distance > 12000) {
        // randomly, report 2 stops for flights greater than 12000km. 
        // incidence of those to be roughly 1:5 compared to single stop flights.
        // 1/6 chance of 2 stops, 5/6 chance of 1 stop.
        stopovers = Math.random() < (1 / 6) ? 2 : 1;
    }

    const baseDuration = (distance / 900) * (0.9 + Math.random() * 0.2); // Average speed 900 km/h with +/- 10% variance
    const totalDurationHours = baseDuration + (stopovers * 2);
    const durationHours = totalDurationHours;
    const hours = Math.floor(totalDurationHours);
    const minutes = Math.round((totalDurationHours - hours) * 60);
    const duration = `${hours}h ${minutes}m`;
    const durationMs = (hours * 60 + minutes) * 60000;

    const departureHour = randomInt(6, 18);
    const departureMinute = randomInt(0, 59);

    const departureTime = new Date(date);
    departureTime.setHours(departureHour, departureMinute);

    const arrivalTime = new Date(departureTime.getTime() + durationMs);

    const idealTime = new Date(departureTime);
    idealTime.setHours(idealHour, 0, 0, 0);
    const departureVariance = Math.abs((departureTime.getTime() - idealTime.getTime()) / 3600000);

    const timeOptions = { hour: '2-digit', minute: '2-digit' };
    const dateOptions = { month: 'short', day: 'numeric' };

    return {
        id: generateUUID(),
        airline: airline,
        origin: {
            city: originCityName,
            ...originCity
        },
        destination: {
            city: destinationCityName,
            ...destinationCity
        },
        departureTime: departureTime.toISOString(),
        arrivalTime: arrivalTime.toISOString(),
        departureTimeFormatted: `${departureTime.toLocaleDateString([], dateOptions)} ${departureTime.toLocaleTimeString([], timeOptions)}`,
        arrivalTimeFormatted: `${arrivalTime.toLocaleDateString([], dateOptions)} ${arrivalTime.toLocaleTimeString([], timeOptions)}`,
        duration: duration,
        durationHours: durationHours,
        distance: Math.round(distance),
        stopovers: stopovers,
        departureVariance: departureVariance,
        price: randomInt(450, 2500),
        refundable: Math.random() > 0.5,
        luggage: randomInt(1, 2)
    };
};

export const fetchFlights = (origin, destination, date, days = 0, idealHour = 12) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const flights = [];
      const baseDate = new Date(date);

      for (let i = -days; i <= days; i++) {
        const searchDate = new Date(baseDate);
        searchDate.setDate(baseDate.getDate() + i);

        const numberOfFlights = randomInt(8, 12);
        for (let j = 0; j < numberOfFlights; j++) {
            const flight = generateRandomFlight(searchDate, idealHour);
            if(origin) {
                const originCity = Object.keys(CITIES).find(c => c.toLowerCase().includes(origin.toLowerCase()));
                if(originCity) {
                    flight.origin = { city: originCity, ...CITIES[originCity] };
                }
            }
            if(destination) {
                const destCity = Object.keys(CITIES).find(c => c.toLowerCase().includes(destination.toLowerCase()));
                 if(destCity) {
                    flight.destination = { city: destCity, ...CITIES[destCity] };
                }
            }
            const distance = getGreatCircleDistance(flight.origin.lat, flight.origin.lng, flight.destination.lat, flight.destination.lng);
            flight.distance = Math.round(distance);

            if (flight.distance > 12000) {
                flight.stopovers = Math.random() < (1 / 6) ? 2 : 1;
            } else {
                flight.stopovers = 0;
            }

            const baseDuration = (distance / 900) * (0.9 + Math.random() * 0.2); // +/- 10% variance
            const totalDurationHours = baseDuration + (flight.stopovers * 2);
            flight.durationHours = totalDurationHours;
            const hours = Math.floor(totalDurationHours);
            const minutes = Math.round((totalDurationHours - hours) * 60);
            flight.duration = `${hours}h ${minutes}m`;
            const durationMs = (hours * 60 + minutes) * 60000;

            const departureTime = new Date(flight.departureTime);
            const arrivalTime = new Date(departureTime.getTime() + durationMs);
            flight.arrivalTime = arrivalTime.toISOString();

            const timeOptions = { hour: '2-digit', minute: '2-digit' };
            const dateOptions = { month: 'short', day: 'numeric' };

            flight.departureTimeFormatted = `${departureTime.toLocaleDateString([], dateOptions)} ${departureTime.toLocaleTimeString([], timeOptions)}`;
            flight.arrivalTimeFormatted = `${arrivalTime.toLocaleDateString([], dateOptions)} ${arrivalTime.toLocaleTimeString([], timeOptions)}`;

            const idealTime = new Date(departureTime);
            idealTime.setHours(idealHour, 0, 0, 0);
            flight.departureVariance = Math.abs((departureTime.getTime() - idealTime.getTime()) / 3600000);

            flights.push(flight);
        }
      }
      resolve(flights);
    }, 1000); // Simulate network delay
  });
};
