/* BEGIN Flamur Ukaj. */
window.AirboardAirports = (function () {
  const airports = [
    { code: 'JFK', icao: 'KJFK', name: 'John F. Kennedy International', city: 'New York, NY', aliases: 'Kennedy NYC New York City', lat: 40.6413, lon: -73.7781, zone: 'America/New_York', faaCoverage: true },
    { code: 'LAX', icao: 'KLAX', name: 'Los Angeles International', city: 'Los Angeles, CA', aliases: 'LA', lat: 33.9416, lon: -118.4085, zone: 'America/Los_Angeles', faaCoverage: true },
    { code: 'ORD', icao: 'KORD', name: 'Chicago O’Hare International', city: 'Chicago, IL', aliases: "O'Hare OHare", lat: 41.9742, lon: -87.9073, zone: 'America/Chicago', faaCoverage: true },
    { code: 'ATL', icao: 'KATL', name: 'Hartsfield-Jackson Atlanta International', city: 'Atlanta, GA', aliases: 'Hartsfield', lat: 33.6407, lon: -84.4277, zone: 'America/New_York', faaCoverage: true },
    { code: 'DEN', icao: 'KDEN', name: 'Denver International', city: 'Denver, CO', aliases: 'Denver', lat: 39.8561, lon: -104.6737, zone: 'America/Denver', faaCoverage: true },
    { code: 'SFO', icao: 'KSFO', name: 'San Francisco International', city: 'San Francisco, CA', aliases: 'Bay Area', lat: 37.6213, lon: -122.3790, zone: 'America/Los_Angeles', faaCoverage: true },
    { code: 'MIA', icao: 'KMIA', name: 'Miami International', city: 'Miami, FL', aliases: 'Miami', lat: 25.7959, lon: -80.2870, zone: 'America/New_York', faaCoverage: true },
    { code: 'EWR', icao: 'KEWR', name: 'Newark Liberty International', city: 'Newark, NJ', aliases: 'Newark Liberty NYC', lat: 40.6895, lon: -74.1745, zone: 'America/New_York', faaCoverage: true },
    { code: "PRN", icao: "BKPR", name: "Priština Adem Jashari International Airport", city: "Pristina, Kosovo", aliases: "Prishtina Prishtinë Pristina Kosovo Adem Jashari", lat: 42.5728, lon: 21.035801, zone: "Europe/Belgrade", faaCoverage: false },
    { code: "BEG", icao: "LYBE", name: "Belgrade Nikola Tesla Airport", city: "Belgrade, Serbia", aliases: "Nikola Tesla", lat: 44.818401, lon: 20.309099, zone: "Europe/Belgrade", faaCoverage: false },
    { code: "TIA", icao: "LATI", name: "Tirana International Airport Mother Teresa", city: "Tirana, Albania", aliases: "Tiranë Rinas Mother Teresa", lat: 41.4147, lon: 19.7206, zone: "Europe/Tirane", faaCoverage: false },
    { code: "SKP", icao: "LWSK", name: "Skopje International Airport", city: "Skopje, North Macedonia", aliases: "Ilinden Shkup", lat: 41.958087, lon: 21.622581, zone: "Europe/Skopje", faaCoverage: false },
    { code: "VIE", icao: "LOWW", name: "Vienna International Airport", city: "Vienna, Austria", aliases: "Wien", lat: 48.110298, lon: 16.5697, zone: "Europe/Vienna", faaCoverage: false },
    { code: "IST", icao: "LTFM", name: "İstanbul Airport", city: "Istanbul, Türkiye", aliases: "Turkey", lat: 41.274874, lon: 28.732136, zone: "Europe/Istanbul", faaCoverage: false },
    { code: "SAW", icao: "LTFJ", name: "Istanbul Sabiha Gökçen International Airport", city: "Istanbul, Türkiye", aliases: "Sabiha Gokcen Turkey", lat: 40.898602, lon: 29.3092, zone: "Europe/Istanbul", faaCoverage: false },
    { code: "FRA", icao: "EDDF", name: "Frankfurt Main Airport", city: "Frankfurt, Germany", aliases: "Frankfurt am Main", lat: 50.026706, lon: 8.55835, zone: "Europe/Berlin", faaCoverage: false },
    { code: "MUC", icao: "EDDM", name: "Munich Airport", city: "Munich, Germany", aliases: "München", lat: 48.353802, lon: 11.7861, zone: "Europe/Berlin", faaCoverage: false },
    { code: "LHR", icao: "EGLL", name: "London Heathrow Airport", city: "London, UK", aliases: "Heathrow", lat: 51.470748, lon: -0.459909, zone: "Europe/London", faaCoverage: false },
    { code: "LGW", icao: "EGKK", name: "London Gatwick Airport", city: "London, UK", aliases: "Gatwick", lat: 51.148744, lon: -0.185739, zone: "Europe/London", faaCoverage: false },
    { code: "CDG", icao: "LFPG", name: "Charles de Gaulle International Airport", city: "Paris, France", aliases: "Roissy", lat: 49.00896, lon: 2.554117, zone: "Europe/Paris", faaCoverage: false },
    { code: "AMS", icao: "EHAM", name: "Amsterdam Airport Schiphol", city: "Amsterdam, Netherlands", aliases: "Schiphol", lat: 52.308601, lon: 4.76389, zone: "Europe/Amsterdam", faaCoverage: false },
    { code: "ZRH", icao: "LSZH", name: "Zürich Airport", city: "Zurich, Switzerland", aliases: "Zürich", lat: 47.458056, lon: 8.548056, zone: "Europe/Zurich", faaCoverage: false },
    { code: "FCO", icao: "LIRF", name: "Rome–Fiumicino Leonardo da Vinci International Airport", city: "Rome, Italy", aliases: "Roma Fiumicino", lat: 41.804532, lon: 12.251998, zone: "Europe/Rome", faaCoverage: false },
    { code: "MAD", icao: "LEMD", name: "Adolfo Suárez Madrid–Barajas Airport", city: "Madrid, Spain", aliases: "Barajas", lat: 40.493407, lon: -3.572249, zone: "Europe/Madrid", faaCoverage: false },
    { code: "BCN", icao: "LEBL", name: "Josep Tarradellas Barcelona-El Prat Airport", city: "Barcelona, Spain", aliases: "El Prat", lat: 41.2971, lon: 2.07846, zone: "Europe/Madrid", faaCoverage: false },
    { code: "DXB", icao: "OMDB", name: "Dubai International Airport", city: "Dubai, UAE", aliases: "Dubai", lat: 25.24979, lon: 55.370992, zone: "Asia/Dubai", faaCoverage: false },
    { code: "DOH", icao: "OTHH", name: "Hamad International Airport", city: "Doha, Qatar", aliases: "Hamad", lat: 25.273056, lon: 51.608056, zone: "Asia/Qatar", faaCoverage: false },
    { code: "YYZ", icao: "CYYZ", name: "Toronto Pearson International Airport", city: "Toronto, Canada", aliases: "Pearson", lat: 43.675935, lon: -79.629421, zone: "America/Toronto", faaCoverage: false },
    { code: "SLC", icao: "KSLC", name: "Salt Lake City International Airport", city: "Salt Lake City, UT", aliases: "Salt Lake", lat: 40.78886, lon: -111.979866, zone: "America/Denver", faaCoverage: true },
    { code: "SEA", icao: "KSEA", name: "Seattle–Tacoma International Airport", city: "Seattle, WA", aliases: "SeaTac Tacoma", lat: 47.447943, lon: -122.310276, zone: "America/Los_Angeles", faaCoverage: true },
    { code: "LAS", icao: "KLAS", name: "Harry Reid International Airport", city: "Las Vegas, NV", aliases: "McCarran", lat: 36.083361, lon: -115.151817, zone: "America/Los_Angeles", faaCoverage: true },
    { code: "SJC", icao: "KSJC", name: "Mineta San Jose International Airport", city: "San Jose, CA", aliases: "Silicon Valley", lat: 37.362452, lon: -121.929188, zone: "America/Los_Angeles", faaCoverage: true },
    { code: "SAN", icao: "KSAN", name: "San Diego International Airport", city: "San Diego, CA", aliases: "Lindbergh", lat: 32.733601, lon: -117.190002, zone: "America/Los_Angeles", faaCoverage: true },
    { code: "DFW", icao: "KDFW", name: "Dallas Fort Worth International Airport", city: "Dallas, TX", aliases: "Fort Worth", lat: 32.896801, lon: -97.038002, zone: "America/Chicago", faaCoverage: true },
    { code: "IAH", icao: "KIAH", name: "George Bush Intercontinental Airport", city: "Houston, TX", aliases: "Intercontinental", lat: 29.9844, lon: -95.3414, zone: "America/Chicago", faaCoverage: true },
    { code: "IAD", icao: "KIAD", name: "Washington Dulles International Airport", city: "Washington, DC", aliases: "Dulles", lat: 38.9445, lon: -77.455803, zone: "America/New_York", faaCoverage: true },
    { code: "DCA", icao: "KDCA", name: "Ronald Reagan Washington National Airport", city: "Washington, DC", aliases: "Reagan National", lat: 38.8521, lon: -77.037697, zone: "America/New_York", faaCoverage: true },
    { code: "BOS", icao: "KBOS", name: "Boston Logan International Airport", city: "Boston, MA", aliases: "Logan", lat: 42.36197, lon: -71.0079, zone: "America/New_York", faaCoverage: true },
    { code: "BWI", icao: "KBWI", name: "Baltimore/Washington International Thurgood Marshall Airport", city: "Baltimore, MD", aliases: "Washington Thurgood Marshall", lat: 39.1754, lon: -76.668297, zone: "America/New_York", faaCoverage: true },
    { code: "PHL", icao: "KPHL", name: "Philadelphia International Airport", city: "Philadelphia, PA", aliases: "Philadelphia", lat: 39.871899, lon: -75.241096, zone: "America/New_York", faaCoverage: true },
    { code: "CLT", icao: "KCLT", name: "Charlotte Douglas International Airport", city: "Charlotte, NC", aliases: "Charlotte", lat: 35.214001, lon: -80.9431, zone: "America/New_York", faaCoverage: true },
    { code: "MCO", icao: "KMCO", name: "Orlando International Airport", city: "Orlando, FL", aliases: "Orlando", lat: 28.429399, lon: -81.308998, zone: "America/New_York", faaCoverage: true },
    { code: "SJU", icao: "TJSJ", name: "Luis Munoz Marin International Airport", city: "San Juan, Puerto Rico", aliases: "Luis Muñoz Marín", lat: 18.4394, lon: -66.001801, zone: "America/Puerto_Rico", faaCoverage: true },
    { code: "NRT", icao: "RJAA", name: "Narita International Airport", city: "Tokyo, Japan", aliases: "Narita", lat: 35.76858, lon: 140.388714, zone: "Asia/Tokyo", faaCoverage: false },
    { code: "HND", icao: "RJTT", name: "Tokyo Haneda International Airport", city: "Tokyo, Japan", aliases: "Haneda", lat: 35.549678, lon: 139.786958, zone: "Asia/Tokyo", faaCoverage: false }
  ];

  const searchForm = document.getElementById('airport-search');
  const query = document.getElementById('airport-query');
  const searchMessage = document.getElementById('search-message');
  const browserSelect = document.getElementById('browse-airports');
  const searchChoices = document.getElementById('search-choices');
  const favoriteButton = document.getElementById('favorite-airport');
  const favoriteList = document.getElementById('favorite-list');
  const mapElement = document.getElementById('airport-map');
  let favorites = [];
  let map;
  let marker;
  let tiles;
  let tileTimer;
  const tileSources = [
    { url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png', credit: '' },
    { url: 'https://tile.openstreetmap.de/{z}/{x}/{y}.png', credit: ' · Tiles: <a href="https://tile.openstreetmap.de/">FOSSGIS</a>' }
  ];
  const osmCredit = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';
  const mapStatus = document.getElementById('map-status');

  try {
    const saved = JSON.parse(localStorage.getItem('airboard-favorites') || '[]');
    if (Array.isArray(saved)) favorites = airports.filter(airport => saved.includes(airport.code)).map(airport => airport.code);
  } catch {
    favorites = [];
  }

  function renderAirport(airport, selectAirport) {
    document.getElementById('airport-name').textContent = airport.name;
    document.getElementById('airport-location').textContent = airport.code + ' / ' + airport.icao + ' · ' + airport.city;
    query.value = airport.code;
    browserSelect.value = airport.code;
    searchChoices.replaceChildren();
    searchMessage.textContent = '';
    renderFavorites(airport, selectAirport);
    updateMap(airport);
  }

  function renderFavorites(airport, selectAirport) {
    const saved = favorites.includes(airport.code);
    favoriteButton.setAttribute('aria-pressed', String(saved));
    favoriteButton.querySelector('i').className = saved ? 'bi bi-star-fill me-1' : 'bi bi-star me-1';
    document.getElementById('favorite-label').textContent = saved ? 'Remove favorite' : 'Save airport';
    favoriteList.replaceChildren();
    const label = document.createElement('span');
    label.className = 'small text-body-secondary';
    label.textContent = favorites.length ? 'Favorites' : 'No favorite airports yet';
    favoriteList.append(label);

    for (const code of favorites) {
      const option = airports.find(item => item.code === code);
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'btn btn-sm btn-outline-secondary';
      button.textContent = code;
      button.setAttribute('aria-label', 'Select ' + option.name);
      button.addEventListener('click', () => {
        selectAirport(option);
        query.focus();
      });
      favoriteList.append(button);
    }
  }

  function updateMap(airport) {
    const coordinates = [airport.lat, airport.lon];
    document.getElementById('map-link').href = 'https://www.openstreetmap.org/?mlat=' + airport.lat +
      '&mlon=' + airport.lon + '#map=12/' + airport.lat + '/' + airport.lon;
    document.getElementById('backup-map-link').href = 'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent(coordinates.join(','));
    document.getElementById('map-coordinates').textContent = airport.lat.toFixed(4) + ', ' + airport.lon.toFixed(4);

    if (!window.L) {
      mapElement.hidden = true;
      mapStatus.textContent = 'The interactive map is unavailable. Open the airport using either link below.';
      return;
    }

    if (!map) {
      map = L.map(mapElement, { scrollWheelZoom: false }).setView(coordinates, 12);
      marker = L.marker(coordinates, { alt: 'Selected airport' }).addTo(map);
      loadTiles(location.protocol === 'file:' ? 1 : 0);
    } else {
      map.setView(coordinates, 12, { animate: false });
    }

    const popup = document.createElement('span');
    popup.textContent = airport.code + ' · ' + airport.name;
    marker.closePopup().setLatLng(coordinates).bindPopup(popup);
  }

  function loadTiles(sourceIndex) {
    clearTimeout(tileTimer);
    if (tiles) tiles.remove();
    const source = tileSources[sourceIndex];
    const layer = L.tileLayer(source.url, { maxZoom: 18, attribution: osmCredit + source.credit });
    tiles = layer;
    mapStatus.textContent = 'Loading map…';
    let errors = 0;

    function showUnavailable() {
      if (layer !== tiles) return;
      if (sourceIndex === 0) {
        loadTiles(1);
      } else {
        mapStatus.textContent = 'Map tiles are unavailable. The pin and coordinates still identify the airport.';
      }
    }

    layer.on('loading', () => {
      errors = 0;
      mapStatus.textContent = 'Loading map…';
      clearTimeout(tileTimer);
      tileTimer = setTimeout(showUnavailable, 8000);
    });
    layer.on('tileerror', () => { errors++; });
    layer.on('load', () => {
      if (layer !== tiles) return;
      clearTimeout(tileTimer);
      if (errors) tileTimer = setTimeout(showUnavailable, 0);
      else mapStatus.textContent = '';
    });
    layer.addTo(map);
  }

  function normalizeSearch(value) {
    return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/['’]/g, '').replace(/[^a-z0-9]+/g, ' ')
      .replace(/\bairport\b/g, '').replace(/\s+/g, ' ').trim();
  }

  function bindAirportControls(getAirport, selectAirport) {
    const sorted = [...airports].sort((first, second) => first.city.localeCompare(second.city));

    for (const airport of sorted) {
      const option = document.createElement('option');
      option.value = airport.code;
      option.textContent = airport.code + ' · ' + airport.city + ' · ' + airport.name;
      browserSelect.append(option);
    }

    browserSelect.addEventListener('change', () => {
      const selected = airports.find(airport => airport.code === browserSelect.value);
      if (selected) selectAirport(selected);
    });

    searchForm.addEventListener('submit', event => {
      event.preventDefault();
      searchChoices.replaceChildren();
      const term = normalizeSearch(query.value);
      const exact = airports.find(airport => [airport.code, airport.icao].some(code => code.toLowerCase() === term));
      const matches = term ? sorted.filter(airport => {
        const searchable = normalizeSearch([airport.name, airport.city, airport.aliases].join(' '));
        return term.split(' ').every(word => searchable.includes(word));
      }) : [];

      if (exact || matches.length === 1) {
        selectAirport(exact || matches[0]);
      } else if (matches.length > 1) {
        searchMessage.textContent = 'Choose an airport from the results.';
        for (const airport of matches) {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'btn btn-sm btn-light';
          button.textContent = airport.code + ' · ' + airport.name;
          button.addEventListener('click', () => {
            selectAirport(airport);
            query.focus();
          });
          searchChoices.append(button);
        }
      } else {
        searchMessage.textContent = 'No supported airport matches. Try a code such as PRN, TIA, LHR, or JFK, or browse the list below.';
      }
    });

    favoriteButton.addEventListener('click', () => {
      const airport = getAirport();
      favorites = favorites.includes(airport.code) ? favorites.filter(code => code !== airport.code) : [...favorites, airport.code];
      renderFavorites(airport, selectAirport);

      try {
        localStorage.setItem('airboard-favorites', JSON.stringify(favorites));
      } catch {
        searchMessage.textContent = 'Favorites can be kept for this visit only.';
      }
    });
  }

  return { airports, bindAirportControls, renderAirport };
}());
/* END Flamur Ukaj. */
