mapboxgl.accessToken = mapToken;

const map = new mapboxgl.Map({
    style: "mapbox://styles/mapbox/streets-v12",
    container: 'map',
    center: listing.geometry.coordinates,
    zoom: 9
});

const el = document.createElement('div');
el.className = 'airbnb-marker';
el.innerHTML = `
  <div class="pulse-ring"></div>
  <div class="icon-circle">
    <div class="flip-inner">
      <!-- Front: House Icon -->
      <div class="flip-front">
        <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="white" width="20px" height="20px">
          <path d="M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.69Z" />
          <path d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z" />
        </svg>
      </div>
      <!-- Back: Airbnb Icon -->
      <div class="flip-back">
        <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="white" width="20px" height="20px">
          <path d="M12 1.5c-1.85 0-3.3 1.4-4.7 4.15C4.55 11.1 2.5 15.65 2.5 18.2c0 2.75 2.05 4.3 4.55 4.3 1.85 0 3.55-1.05 4.95-2.75 1.4 1.7 3.1 2.75 4.95 2.75 2.5 0 4.55-1.55 4.55-4.3 0-2.55-2.05-7.1-4.8-12.55C15.3 2.9 13.85 1.5 12 1.5zm0 2.1c.95 0 1.9.9 3.1 3.25 2.65 5.2 4.4 9.35 4.4 11.35 0 1.5-1.05 2.2-2.45 2.2-1.35 0-2.6-.8-3.7-2.25.95-1.35 1.5-2.7 1.5-3.85 0-1.65-1.2-2.8-2.85-2.8s-2.85 1.15-2.85 2.8c0 1.15.55 2.5 1.5 3.85-1.1 1.45-2.35 2.25-3.7 2.25-1.4 0-2.45-.7-2.45-2.2 0-2 1.75-6.15 4.4-11.35 1.2-2.35 2.15-3.25 3.1-3.25zm0 9.8c.55 0 .85.4.85.9 0 .7-.45 1.7-1.15 2.65-.7-.95-1.15-1.95-1.15-2.65 0-.5.3-.9.85-.9h.6z"/>
        </svg>
      </div>
    </div>
  </div>
`;

// Toggle flip state on click
el.addEventListener('click', () => {
    el.classList.toggle('flipped');
});

const marker = new mapboxgl.Marker({ element: el })
    .setLngLat(listing.geometry.coordinates)
    .setPopup(
        new mapboxgl.Popup({ offset: 25 }).setHTML(
            `<h4>${listing.title}</h4><p>Exact Location will be provided after booking</p>`
        )
    )
    .addTo(map);
