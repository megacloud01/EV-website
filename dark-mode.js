// Dark Mode Toggle
const darkModeToggle = document.createElement('div');
darkModeToggle.className = 'dark-mode-toggle';
darkModeToggle.innerHTML = `
    <label class="switch">
        <input type="checkbox" id="dark-mode-checkbox">
        <span class="slider round"></span>
    </label>
    <span>Dark Mode</span>
`;

// Add to navbar
document.querySelector('.navbar').appendChild(darkModeToggle);

// Check for saved preference
if (localStorage.getItem('darkMode') === 'enabled') {
    document.body.classList.add('dark-mode');
    document.getElementById('dark-mode-checkbox').checked = true;
}

// Toggle functionality
document.getElementById('dark-mode-checkbox').addEventListener('change', function() {
    if (this.checked) {
        document.body.classList.add('dark-mode');
        localStorage.setItem('darkMode', 'enabled');
    } else {
        document.body.classList.remove('dark-mode');
        localStorage.setItem('darkMode', 'disabled');
    }
});

// Additional CSS for the toggle
const style = document.createElement('style');
style.textContent = `
    .dark-mode-toggle {
        display: flex;
        align-items: center;
        margin-left: auto;
        margin-right: 1rem;
        color: var(--text-color);
    }
    
    .switch {
        position: relative;
        display: inline-block;
        width: 50px;
        height: 24px;
        margin-right: 10px;
    }
    
    .switch input {
        opacity: 0;
        width: 0;
        height: 0;
    }
    
    .slider {
        position: absolute;
        cursor: pointer;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: #ccc;
        transition: .4s;
    }
    
    .slider:before {
        position: absolute;
        content: "";
        height: 16px;
        width: 16px;
        left: 4px;
        bottom: 4px;
        background-color: white;
        transition: .4s;
    }
    
    input:checked + .slider {
        background-color: var(--primary-color);
    }
    
    input:checked + .slider:before {
        transform: translateX(26px);
    }
    
    .slider.round {
        border-radius: 24px;
    }
    
    .slider.round:before {
        border-radius: 50%;
    }
    
    body.dark-mode .dark-mode-toggle {
        color: #e0e0e0;
    }
`;
document.head.appendChild(style);

