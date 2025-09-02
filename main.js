// Mobile Navigation Toggle
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');

burger.addEventListener('click', () => {
    navLinks.classList.toggle('nav-active');
    burger.classList.toggle('toggle');
});

// Smooth Scrolling for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Featured EVs - Sample Data
const featuredEVs = [
    {
        name: "Tesla Model 3",
        image: "tesla3.jpeg",
        range: "358 miles",
        price: "$42,990",
        description: "The most popular electric sedan with impressive range and performance."
    },
    {
        name: "Ford Mustang Mach-E",
        image: "mustang.jpeg",
        range: "305 miles",
        price: "$42,895",
        description: "Ford's electric SUV with Mustang-inspired styling."
    },
    {
        name: "Chevrolet Bolt EV",
        image: "chevrolet.jpeg",
        range: "259 miles",
        price: "$31,500",
        description: "Affordable compact EV with great range for its class."
    }
];

// Populate Featured EVs
const featuredContainer = document.getElementById('featured-evs');

featuredEVs.forEach(ev => {
    const evCard = document.createElement('div');
    evCard.className = 'ev-card';
    evCard.innerHTML = `
        <img src="${ev.image}" alt="${ev.name}">
        <div class="ev-info">
            <h3>${ev.name}</h3>
            <p>${ev.description}</p>
            <div class="ev-specs">
                <span>Range: ${ev.range}</span>
                <span class="ev-price">${ev.price}</span>
            </div>
        </div>
    `;
    featuredContainer.appendChild(evCard);
});

// Newsletter Form Submission
const newsletterForm = document.getElementById('newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input').value;
        // In a real app, you would send this to a server
        alert(`Thank you for subscribing with ${email}!`);
        this.reset();
    });
}