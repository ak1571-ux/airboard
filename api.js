/* BEGIN Jon Rrustolli. */
window.AirboardApi = (function () {
  const faaEvents = [
    ['airportClosure', 'Airport closure'],
    ['groundStop', 'Ground stop'],
    ['groundDelay', 'Ground delay'],
    ['arrivalDelay', 'Arrival delay'],
    ['departureDelay', 'Departure delay'],
    ['freeForm', 'FAA advisory']
  ];

  async function fetchJson(url) {
    const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
    const payload = await response.json();
    if (!response.ok || payload.error) {
      throw new Error('Data request failed (HTTP ' + response.status + ').');
    }
    return payload;
  }

  async function loadAdvisories(airport) {
    if (!airport.faaCoverage) return null;

    const snapshot = location.protocol === 'file:' ? window.AirboardFaaSnapshot : await fetchJson('./data/faa.json');
    if (!snapshot || !Array.isArray(snapshot.events) || !Number.isFinite(Date.parse(snapshot.fetchedAt))) {
      throw new Error('FAA snapshot has an invalid format.');
    }

    const advisories = snapshot.events.filter(event => [airport.code, airport.icao].includes(event.airportId))
      .flatMap(event => faaEvents.filter(([key]) => event[key]).map(([key, label]) => {
        const detail = event[key];
        return {
          label,
          reason: detail.impactingCondition || detail.reason || detail.simpleText || '',
          delay: typeof detail.avgDelay === 'number' ? detail.avgDelay : null
        };
      }));

    return {
      advisories,
      fetchedAt: snapshot.fetchedAt,
      stale: Date.now() - Date.parse(snapshot.fetchedAt) > 2 * 60 * 60 * 1000
    };
  }

  async function loadWeather(airport) {
    const url = new URL('https://api.open-meteo.com/v1/forecast');
    url.search = new URLSearchParams({
      latitude: airport.lat,
      longitude: airport.lon,
      current: 'temperature_2m,weather_code,wind_speed_10m',
      timezone: 'UTC'
    });
    const weather = await fetchJson(url);
    const current = weather.current;
    if (!current || !Number.isFinite(current.temperature_2m) || !Number.isFinite(current.wind_speed_10m)) {
      throw new Error('Weather data is unavailable.');
    }
    return current;
  }

  function weatherDescription(code) {
    if (code === 0) return 'Clear skies';
    if (code === 1 || code === 2) return 'Partly cloudy';
    if (code === 3) return 'Overcast';
    if (code === 45 || code === 48) return 'Fog';
    if (code >= 51 && code <= 57) return 'Drizzle';
    if ([71, 73, 75, 77, 85, 86].includes(code)) return 'Snow';
    if (code >= 95 && code <= 99) return 'Thunderstorms';
    if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return 'Rain';
    return 'Conditions unavailable';
  }

  const airlines = [
    ['DL', 'Delta Air Lines', 'Airbus A321'], ['AA', 'American Airlines', 'Boeing 737-800'],
    ['UA', 'United Airlines', 'Boeing 737 MAX 9'], ['B6', 'JetBlue', 'Airbus A320'],
    ['AS', 'Alaska Airlines', 'Boeing 737-900']
  ];

  const internationalAirlines = [
    ['LH', 'Lufthansa', 'Airbus A320'], ['OS', 'Austrian Airlines', 'Airbus A320'],
    ['TK', 'Turkish Airlines', 'Boeing 737-800'], ['BA', 'British Airways', 'Airbus A321'],
    ['LX', 'SWISS', 'Airbus A220']
  ];

  function buildSample(airport, direction) {
    const destinations = airport.faaCoverage ?
      ['ATL', 'LAX', 'ORD', 'DEN', 'SFO', 'MIA', 'JFK', 'EWR'] :
      ['FRA', 'VIE', 'IST', 'LHR', 'ZRH', 'AMS', 'PRN', 'TIA'];
    const routes = destinations.filter(code => code !== airport.code);
    const carriers = airport.faaCoverage ? airlines : internationalAirlines;
    const statuses = ['On-Time', 'Delayed', 'On-Time', 'Cancelled', 'On-Time', 'On-Time', 'Delayed'];
    return Array.from({ length: 14 }, (_, index) => {
      const [airlineCode, airline, aircraft] = carriers[index % carriers.length];
      const scheduled = new Date(Date.UTC(2026, 11, 6, 14 + Math.floor(index / 2), index % 2 ? 35 : 5));
      const status = statuses[index % statuses.length];
      const otherAirport = routes[index % routes.length];
      return {
        number: airlineCode + (100 + index + (direction === 'arr' ? 20 : 0)),
        airlineCode, airline, aircraft, status,
        origin: direction === 'dep' ? airport.code : otherAirport,
        destination: direction === 'arr' ? airport.code : otherAirport,
        scheduled: scheduled.toISOString(),
        estimated: status === 'Delayed' ? new Date(scheduled.getTime() + 35 * 60000).toISOString() : null,
        gate: 'B' + (index + 1)
      };
    });
  }

  function normalizeFlight(record, direction) {
    const leg = (direction === 'dep' ? record.departure : record.arrival) || {};
    const scheduled = leg.scheduled;
    const estimated = leg.estimated;
    const minutesLate = (Date.parse(leg.actual || estimated) - Date.parse(scheduled)) / 60000;
    const delay = typeof leg.delay === 'number' ? leg.delay : minutesLate;
    const state = record.flight_status;
    let status = 'Unknown';
    if (state === 'cancelled' || state === 'canceled') status = 'Cancelled';
    else if (state === 'diverted') status = 'Diverted';
    else if (state === 'incident') status = 'Incident';
    else if (delay > 0) status = 'Delayed';
    else if (Number.isFinite(delay)) status = 'On-Time';
    else if (state === 'landed') status = 'Landed';
    else if (state === 'active') status = 'In air';
    else if (state === 'scheduled') status = 'Scheduled';

    return {
      number: record.flight?.iata || record.flight?.icao || 'Unavailable',
      airline: record.airline?.name || 'Airline unavailable',
      airlineCode: record.airline?.iata,
      aircraft: record.aircraft?.iata || record.aircraft?.icao,
      origin: record.departure?.iata || '—',
      destination: record.arrival?.iata || '—',
      status, scheduled, estimated, gate: leg.gate
    };
  }

  async function loadFlights(airport, direction, key) {
    if (!key) return { source: 'sample', flights: buildSample(airport, direction) };

    const url = new URL('https://api.aviationstack.com/v1/flights');
    url.search = new URLSearchParams({
      access_key: key,
      [direction + '_iata']: airport.code,
      limit: '50'
    });
    const payload = await fetchJson(url);
    if (!Array.isArray(payload.data)) throw new Error('The flight feed returned an unexpected format.');
    return { source: 'live', flights: payload.data.map(record => normalizeFlight(record, direction)) };
  }

  return { loadAdvisories, loadWeather, loadFlights, weatherDescription };
}());
/* END Jon Rrustolli. */
