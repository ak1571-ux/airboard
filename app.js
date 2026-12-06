/* BEGIN Flamur Ukaj. */
const { airports, bindAirportControls, renderAirport } = window.AirboardAirports;
const { loadAdvisories, loadWeather, loadFlights, weatherDescription } = window.AirboardApi;
const { setFlightBoard, bindBoardControls, formatTime } = window.AirboardFlights;

const advisoryPanel = document.getElementById('airport-advisory');
const weatherPanel = document.getElementById('airport-weather');
const sourceForm = document.getElementById('source-form');
const keyField = document.getElementById('flight-key');
const keyRemember = document.getElementById('remember-flight-key');
const keyStorageStatus = document.getElementById('key-storage-status');
const flightKeyStorage = 'airboard-flight-key';
const settings = document.getElementById('source-settings');
const flightCache = new Map();
let airport = airports[0];
let direction = 'dep';
let flightKey = '';
let rememberKey = false;
let airportRequest = 0;
let flightRequest = 0;

try {
  flightKey = localStorage.getItem(flightKeyStorage) || '';
  rememberKey = Boolean(flightKey);
} catch {
  flightKey = '';
}
/* END Flamur Ukaj. */

/* BEGIN Jon Rrustolli. */
function makeLine(container, text, className = 'mb-1') {
  const line = document.createElement('p');
  line.className = className;
  line.textContent = text;
  container.append(line);
}

async function refreshAirport() {
  const selected = airport;
  const request = ++airportRequest;
  advisoryPanel.textContent = 'Loading FAA advisories…';
  weatherPanel.textContent = 'Loading weather…';

  const advisories = loadAdvisories(selected).then(snapshot => {
    if (request !== airportRequest) return;
    advisoryPanel.replaceChildren();
    if (!snapshot) {
      makeLine(advisoryPanel, 'FAA advisories cover U.S. airports. Weather and the flight board are available for this airport.');
      return;
    }
    const heading = snapshot.stale ? 'Archived FAA snapshot' :
      snapshot.advisories.length ? 'Advisories reported' : 'No matching advisories in this snapshot';
    makeLine(advisoryPanel, heading, 'fw-semibold mb-1');
    for (const event of snapshot.advisories) {
      const detail = event.reason ? ' · ' + event.reason : '';
      const delay = event.delay === null ? '' : ' · Average delay ' + event.delay + ' min';
      makeLine(advisoryPanel, event.label + detail + delay);
    }
    makeLine(advisoryPanel, 'Fetched ' + formatTime(snapshot.fetchedAt, selected, true), 'small text-body-secondary mb-0');
  }).catch(() => {
    if (request === airportRequest) advisoryPanel.textContent = 'FAA advisories are unavailable. Try refreshing.';
  });

  const weather = loadWeather(selected).then(current => {
    if (request !== airportRequest) return;
    weatherPanel.replaceChildren();
    makeLine(weatherPanel, Math.round(current.temperature_2m) + ' °C · ' + weatherDescription(current.weather_code), 'fw-semibold mb-1');
    makeLine(weatherPanel, 'Wind ' + Math.round(current.wind_speed_10m) + ' km/h');
    makeLine(weatherPanel, 'Open-Meteo model · ' + formatTime(current.time ? current.time + 'Z' : null, selected, true), 'small text-body-secondary mb-0');
  }).catch(() => {
    if (request === airportRequest) weatherPanel.textContent = 'Weather is unavailable. Try refreshing.';
  });

  await Promise.all([advisories, weather]);
}
/* END Jon Rrustolli. */

/* BEGIN Flamur Ukaj. */
async function refreshFlights(force = false) {
  const selected = airport;
  const selectedDirection = direction;
  const key = flightKey;
  const request = ++flightRequest;
  const cacheId = selected.code + '-' + selectedDirection;
  const cached = flightCache.get(cacheId);
  if (key && !force && cached && Date.now() - cached.loadedAt < 120000) {
    setFlightBoard(selected, selectedDirection, cached);
    return;
  }

  setFlightBoard(selected, selectedDirection, { source: 'loading', flights: [] });

  try {
    const result = await loadFlights(selected, selectedDirection, key);
    if (request !== flightRequest) return;
    result.loadedAt = Date.now();
    if (key) flightCache.set(cacheId, result);
    setFlightBoard(selected, selectedDirection, result);
  } catch {
    if (request === flightRequest) {
      setFlightBoard(selected, selectedDirection, { source: 'error', flights: [] });
    }
  }
}

function selectAirport(selected) {
  airport = selected;
  renderAirport(airport, selectAirport);
  refreshAirport();
  refreshFlights();
}

bindAirportControls(() => airport, selectAirport);
bindBoardControls(selectedDirection => {
  if (direction === selectedDirection) return;
  direction = selectedDirection;
  refreshFlights();
});

document.getElementById('refresh').addEventListener('click', () => {
  refreshAirport();
  refreshFlights(true);
});

settings.addEventListener('show.bs.modal', () => {
  keyField.value = flightKey;
  keyRemember.checked = rememberKey;
  keyStorageStatus.textContent = '';
});

settings.addEventListener('hidden.bs.modal', () => {
  keyField.value = '';
});

sourceForm.addEventListener('submit', event => {
  event.preventDefault();
  const newKey = keyField.value.trim();
  if (newKey !== flightKey) flightCache.clear();
  flightKey = newKey;
  const shouldRemember = Boolean(newKey && keyRemember.checked);

  try {
    if (shouldRemember) localStorage.setItem(flightKeyStorage, newKey);
    else if (rememberKey) localStorage.removeItem(flightKeyStorage);
    rememberKey = shouldRemember;
  } catch {
    keyStorageStatus.textContent = shouldRemember ?
      'This browser could not remember the key. You can still use it for this visit.' :
      'This browser could not remove the stored key. Clear Airboard’s site data to remove it.';
    refreshFlights();
    return;
  }

  bootstrap.Modal.getOrCreateInstance(settings).hide();
  refreshFlights();
});

selectAirport(airport);
/* END Flamur Ukaj. */
