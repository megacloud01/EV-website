// Charging Stations Data (would normally come from an API)
const chargingStations = [
    {
        id: 1,
        name: "Electrify America - Downtown",
        location: "123 Main St, Cityville",
        type: "dcfast",
        connectors: ["CCS", "CHAdeMO"],
        power: "150 kW",
        available: 3,
        total: 4,
        coordinates: [34.0522, -118.2437],
        price: "$0.31/kWh"
    },
    {
        id: 2,
        name: "Tesla Supercharger - Mall",
        location: "456 Shopping Ave, Cityville",
        type: "tesla",
        connectors: ["Tesla"],
        power: "250 kW",
        available: 6,
        total: 8,
        coordinates: [34.0622, -118.2537],
        price: "$0.28/kWh"
    },
    // More stations...
];

// Initialize Map
let map = L.map('charging-map').setView([34.0522, -118.2437], 13);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

// Add station markers
const markers = [];
chargingStations.forEach(station => {
    const marker = L.marker(station.coordinates)
        .bindPopup(`<b>${station.name}</b><br>${station.location}<br>Available: ${station.available}/${station.total}`)
        .addTo(map);
    
    markers.push({
        id: station.id,
        marker: marker,
        data: station
    });
});

// Locate Me button
document.getElementById('locate-me').addEventListener('click', () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(position => {
            map.setView([position.coords.latitude, position.coords.longitude], 15);
            L.marker([position.coords.latitude, position.coords.longitude])
                .addTo(map)
                .bindPopup("Your location")
                .openPopup();
        });
    } else {
        alert("Geolocation is not supported by this browser.");
    }
});

// Filter stations
function filterStations() {
    const typeFilter = document.getElementById('charger-type-filter').value;
    const searchTerm = document.getElementById('station-search').value.toLowerCase();
    
    let filtered = chargingStations;
    
    // Type filter
    if (typeFilter !== 'all') {
        filtered = filtered.filter(station => station.type === typeFilter);
    }
    
    // Search filter
    if (searchTerm) {
        filtered = filtered.filter(station => 
            station.name.toLowerCase().includes(searchTerm) || 
            station.location.toLowerCase().includes(searchTerm)
        );
    }
    
    // Update map markers
    markers.forEach(markerObj => {
        const isVisible = filtered.some(station => station.id === markerObj.id);
        if (isVisible) {
            map.addLayer(markerObj.marker);
        } else {
            map.removeLayer(markerObj.marker);
        }
    });
    
    // Update list
    displayStationsList(filtered);
}

// Display stations list
function displayStationsList(stations) {
    const container = document.getElementById('stations-list');
    container.innerHTML = '';
    
    if (stations.length === 0) {
        container.innerHTML = '<p class="no-results">No stations match your search.</p>';
        return;
    }
    
    stations.forEach(station => {
        const stationEl = document.createElement('div');
        stationEl.className = 'station-card';
        stationEl.innerHTML = `
            <div class="station-header">
                <h3>${station.name}</h3>
                <span class="availability ${station.available > 0 ? 'available' : 'unavailable'}">
                    ${station.available}/${station.total} available
                </span>
            </div>
            <p class="station-location">${station.location}</p>
            <div class="station-details">
                <span>Type: ${station.type === 'dcfast' ? 'DC Fast' : station.type === 'tesla' ? 'Tesla Supercharger' : 'Level 2'}</span>
                <span>Power: ${station.power}</span>
                <span>Price: ${station.price}</span>
            </div>
            <button class="view-on-map" data-lat="${station.coordinates[0]}" data-lng="${station.coordinates[1]}">View on Map</button>
        `;
        container.appendChild(stationEl);
    });
    
    // Add event listeners to view on map buttons
    document.querySelectorAll('.view-on-map').forEach(btn => {
        btn.addEventListener('click', function() {
            const lat = parseFloat(this.getAttribute('data-lat'));
            const lng = parseFloat(this.getAttribute('data-lng'));
            map.setView([lat, lng], 15);
            markers.find(m => m.data.coordinates[0] === lat && m.data.coordinates[1] === lng).marker.openPopup();
        });
    });
}

// Initialize with all stations
displayStationsList(chargingStations);

// Event listeners for filters
document.getElementById('charger-type-filter').addEventListener('change', filterStations);
document.getElementById('search-btn').addEventListener('click', filterStations);
document.getElementById('station-search').addEventListener('keyup', function(e) {
    if (e.key === 'Enter') filterStations();
});