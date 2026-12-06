/* BEGIN Adri Kadriu. */
window.AirboardFlights = (function () {
  const rows = document.getElementById('flight-rows');
  const filter = document.getElementById('flight-filter');
  const pages = document.getElementById('flight-pages');
  const summary = document.getElementById('page-summary');
  const sourceLabel = document.getElementById('flight-source');
  const pageSize = 5;
  const statusClasses = {
    'On-Time': 'text-bg-success',
    Delayed: 'text-bg-warning',
    Cancelled: 'text-bg-danger'
  };
  let airport;
  let direction;
  let board;
  let page = 1;

  function formatTime(value, selected, withDate = false) {
    if (!value || !Number.isFinite(Date.parse(value))) return 'Unavailable';
    const options = { timeZone: selected.zone, hour: 'numeric', minute: '2-digit', timeZoneName: 'short' };
    if (withDate) Object.assign(options, { month: 'short', day: 'numeric' });
    return new Intl.DateTimeFormat('en-US', options).format(new Date(value));
  }

  function showDetails(flight, trigger) {
    document.getElementById('detail-title').textContent = 'Flight ' + flight.number;
    const fields = document.getElementById('detail-fields');
    fields.replaceChildren();
    const details = [
      ['Source', board.source === 'sample' ? 'Fictional sample flight' : 'Aviationstack'],
      ['Airline', flight.airline],
      ['Route', flight.origin + ' → ' + flight.destination],
      ['Status', flight.status],
      ['Aircraft', flight.aircraft],
      ['Scheduled', formatTime(flight.scheduled, airport, true)],
      ['Estimated', formatTime(flight.estimated, airport, true)],
      ['Gate', flight.gate]
    ];
    for (const [name, value] of details) {
      const term = document.createElement('dt');
      const description = document.createElement('dd');
      term.className = 'col-5';
      description.className = 'col-7';
      term.textContent = name;
      description.textContent = value || 'Unavailable';
      fields.append(term, description);
    }
    const modal = document.getElementById('flight-detail');
    modal.addEventListener('hidden.bs.modal', () => {
      const focusTarget = trigger.isConnected ? trigger : document.getElementById('refresh');
      focusTarget.focus();
    }, { once: true });
    bootstrap.Modal.getOrCreateInstance(modal).show(trigger);
  }

  function addFlightRow(flight) {
    const row = document.createElement('tr');
    const heading = document.createElement('th');
    heading.scope = 'row';
    const wrapper = document.createElement('div');
    wrapper.className = 'd-flex align-items-center gap-2';

    if (/^[A-Z0-9]{2}$/i.test(flight.airlineCode || '')) {
      const logo = document.createElement('img');
      logo.src = 'https://pics.avs.io/105/30/' + flight.airlineCode.toUpperCase() + '.png';
      logo.alt = '';
      logo.className = 'airline-logo';
      logo.addEventListener('error', () => logo.remove(), { once: true });
      wrapper.append(logo);
    }

    const identity = document.createElement('span');
    identity.textContent = flight.number;
    const airline = document.createElement('small');
    airline.className = 'd-block fw-normal text-body-secondary text-wrap';
    airline.textContent = flight.airline;
    identity.append(airline);
    wrapper.append(identity);
    heading.append(wrapper);

    const route = document.createElement('td');
    route.textContent = direction === 'dep' ? flight.destination : flight.origin;
    const time = document.createElement('td');
    time.textContent = formatTime(flight.scheduled, airport);
    const statusCell = document.createElement('td');
    const status = document.createElement('span');
    status.className = 'badge ' + (statusClasses[flight.status] || 'text-bg-secondary');
    status.textContent = flight.status;
    statusCell.append(status);

    const action = document.createElement('td');
    action.className = 'text-end';
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn btn-sm btn-outline-primary';
    button.textContent = 'Details';
    button.setAttribute('aria-label', 'Details for flight ' + flight.number);
    button.addEventListener('click', () => showDetails(flight, button));
    action.append(button);
    row.append(heading, route, time, statusCell, action);
    rows.append(row);
  }

  function addPageButton(label, destination, disabled, active = false) {
    const item = document.createElement('li');
    item.className = 'page-item';
    item.classList.toggle('disabled', disabled);
    item.classList.toggle('active', active);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'page-link';
    button.textContent = label;
    button.disabled = disabled;
    if (active) button.setAttribute('aria-current', 'page');
    button.addEventListener('click', () => {
      page = destination;
      renderBoard();
      pages.querySelector('[aria-current="page"]').focus();
    });
    item.append(button);
    pages.append(item);
  }

  function renderBoard() {
    rows.replaceChildren();
    pages.replaceChildren();
    summary.textContent = '';
    const filtered = board.flights.filter(flight => filter.value === 'all' || flight.status === filter.value);

    if (!filtered.length) {
      const tr = document.createElement('tr');
      const cell = document.createElement('td');
      cell.colSpan = 5;
      cell.className = 'board-message py-4 text-body-secondary';
      if (board.source === 'loading') cell.textContent = 'Loading flights…';
      else if (board.source === 'error') cell.textContent = 'Flight data is unavailable. Check the API key, quota, or connection.';
      else if (board.flights.length) cell.textContent = 'No flights match this filter.';
      else cell.textContent = 'No flights found for this airport and direction.';
      tr.append(cell);
      rows.append(tr);
      return;
    }

    const count = Math.ceil(filtered.length / pageSize);
    const start = (page - 1) * pageSize;
    const end = Math.min(start + pageSize, filtered.length);
    filtered.slice(start, end).forEach(addFlightRow);
    summary.textContent = 'Showing ' + (start + 1) + '–' + end + ' of ' + filtered.length +
      ' · Page ' + page + ' of ' + count;
    addPageButton('Previous', page - 1, page === 1);
    for (let number = 1; number <= count; number++) addPageButton(String(number), number, false, number === page);
    addPageButton('Next', page + 1, page === count);
  }

  function setFlightBoard(selected, selectedDirection, result) {
    airport = selected;
    direction = selectedDirection;
    board = result;
    page = 1;
    document.getElementById('departures').setAttribute('aria-pressed', String(direction === 'dep'));
    document.getElementById('arrivals').setAttribute('aria-pressed', String(direction === 'arr'));
    document.getElementById('route-heading').textContent = direction === 'dep' ? 'To' : 'From';
    const notes = {
      loading: 'Requesting flight data…',
      error: 'Aviationstack request failed.',
      sample: 'Sample flights · Fictional records. Add an Aviationstack key in Data settings for live results.',
      live: 'Aviationstack · Fetched ' + formatTime(result.loadedAt, airport, true) + ' · Up to 50 returned flights.'
    };
    sourceLabel.textContent = notes[board.source];
    renderBoard();
  }

  function bindBoardControls(changeDirection) {
    document.getElementById('departures').addEventListener('click', () => changeDirection('dep'));
    document.getElementById('arrivals').addEventListener('click', () => changeDirection('arr'));
    filter.addEventListener('change', () => {
      page = 1;
      renderBoard();
    });
  }

  return { setFlightBoard, bindBoardControls, formatTime };
}());
/* END Adri Kadriu. */
