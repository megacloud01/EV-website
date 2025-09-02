// EV Data
const allEVs = [
    {
        id: 1,
        brand: "tesla",
        name: "Tesla Model 3",
        image: "tesla3.jpeg",
        range: 358,
        price: 42990,
        description: "The most popular electric sedan with impressive range and performance.",
        specs: {
            acceleration: "0-60 mph in 3.1s",
            topSpeed: "162 mph",
            battery: "75 kWh"
        }
    },
    {
        id: 2,
        brand: "ford",
        name: "mustang",
        image: "mustang.jpeg",
        range: 305,
        price: 42895,
        description: "Ford's electric SUV with Mustang-inspired styling.",
        specs: {
            acceleration: "0-60 mph in 3.5s",
            topSpeed: "124 mph",
            battery: "88 kWh"
        }
    },
    // More vehicles...
];

// DOM Elements
const brandFilter = document.getElementById('brand-filter');
const priceFilter = document.getElementById('price-filter');
const rangeFilter = document.getElementById('range-filter');
const vehiclesContainer = document.getElementById('all-vehicles');

// Display all vehicles initially
displayVehicles(allEVs);

// Filter event listeners
brandFilter.addEventListener('change', filterVehicles);
priceFilter.addEventListener('change', filterVehicles);
rangeFilter.addEventListener('change', filterVehicles);

// Filter function
function filterVehicles() {
    const brandValue = brandFilter.value;
    const priceValue = priceFilter.value;
    const rangeValue = rangeFilter.value;
    
    let filtered = allEVs;
    
    // Brand filter
    if (brandValue !== 'all') {
        filtered = filtered.filter(ev => ev.brand === brandValue);
    }
    
    // Price filter
    if (priceValue !== 'all') {
        switch(priceValue) {
            case 'under-30':
                filtered = filtered.filter(ev => ev.price < 30000);
                break;
            case '30-50':
                filtered = filtered.filter(ev => ev.price >= 30000 && ev.price <= 50000);
                break;
            case 'over-50':
                filtered = filtered.filter(ev => ev.price > 50000);
                break;
        }
    }
    
    // Range filter
    if (rangeValue !== 'all') {
        switch(rangeValue) {
            case 'under-200':
                filtered = filtered.filter(ev => ev.range < 200);
                break;
            case '200-300':
                filtered = filtered.filter(ev => ev.range >= 200 && ev.range <= 300);
                break;
            case 'over-300':
                filtered = filtered.filter(ev => ev.range > 300);
                break;
        }
    }
    
    displayVehicles(filtered);
}

// Display vehicles function
function displayVehicles(vehicles) {
    vehiclesContainer.innerHTML = '';
    
    if (vehicles.length === 0) {
        vehiclesContainer.innerHTML = '<p class="no-results">No vehicles match your filters.</p>';
        return;
    }
    
    vehicles.forEach(ev => {
        const evCard = document.createElement('div');
        evCard.className = 'ev-card';
        evCard.innerHTML = `
            <img src="${ev.image}" alt="${ev.name}">
            <div class="ev-info">
                <h3>${ev.name}</h3>
                <p>${ev.description}</p>
                <div class="ev-specs">
                    <span>Range: ${ev.range} miles</span>
                    <span class="ev-price">$${ev.price.toLocaleString()}</span>
                </div>
                <button class="details-btn" data-id="${ev.id}">View Details</button>
            </div>
        `;
        vehiclesContainer.appendChild(evCard);
    });
    
    // Add event listeners to detail buttons
    document.querySelectorAll('.details-btn').forEach(btn => {
        btn.addEventListener('click', showVehicleDetails);
    });
}

// Show vehicle details
function showVehicleDetails(e) {
    const id = parseInt(e.target.getAttribute('data-id'));
    const vehicle = allEVs.find(ev => ev.id === id);
    
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <span class="close-modal">&times;</span>
            <div class="modal-body">
                <div class="modal-image">
                    <img src="${vehicle.image}" alt="${vehicle.name}">
                </div>
                <div class="modal-info">
                    <h2>${vehicle.name}</h2>
                    <p class="price">$${vehicle.price.toLocaleString()}</p>
                    <p>${vehicle.description}</p>
                    <div class="specs-grid">
                        <div class="spec-item">
                            <span class="spec-label">Range</span>
                            <span class="spec-value">${vehicle.range} miles</span>
                        </div>
                        <div class="spec-item">
                            <span class="spec-label">Acceleration</span>
                            <span class="spec-value">${vehicle.specs.acceleration}</span>
                        </div>
                        <div class="spec-item">
                            <span class="spec-label">Top Speed</span>
                            <span class="spec-value">${vehicle.specs.topSpeed}</span>
                        </div>
                        <div class="spec-item">
                            <span class="spec-label">Battery</span>
                            <span class="spec-value">${vehicle.specs.battery}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal
    modal.querySelector('.close-modal').addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    // Close when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
}