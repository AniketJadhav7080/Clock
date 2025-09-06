// Beautiful Analog Clock with Enhanced Features
class BeautifulClock {
    constructor() {
        this.hourHand = document.getElementById('hour');
        this.minuteHand = document.getElementById('minute');
        this.secondHand = document.getElementById('second');
        this.digitalTime = document.getElementById('digitalTime');
        this.digitalDate = document.getElementById('digitalDate');
        this.timezoneDisplay = document.getElementById('timezone');
        this.themeBtn = document.getElementById('themeBtn');
        
        this.isDarkTheme = false;
        this.init();
    }

    init() {
        this.updateClock();
        this.setupThemeToggle();
        this.setupEventListeners();
        
        // Update clock every second
        setInterval(() => this.updateClock(), 1000);
        
        // Smooth animation for second hand
        setInterval(() => this.updateSecondHand(), 100);
    }

    updateClock() {
        const now = new Date();
        const hours = now.getHours();
        const minutes = now.getMinutes();
        const seconds = now.getSeconds();
        
        // Calculate angles
        const hourAngle = (hours % 12) * 30 + (minutes * 0.5);
        const minuteAngle = minutes * 6;
        const secondAngle = seconds * 6;
        
        // Apply rotations with smooth transitions
        this.hourHand.style.transform = `translateX(-50%) rotate(${hourAngle}deg)`;
        this.minuteHand.style.transform = `translateX(-50%) rotate(${minuteAngle}deg)`;
        this.secondHand.style.transform = `translateX(-50%) rotate(${secondAngle}deg)`;
        
        // Update digital display
        this.updateDigitalDisplay(now);
    }

    updateSecondHand() {
        const now = new Date();
        const seconds = now.getSeconds();
        const milliseconds = now.getMilliseconds();
        const secondAngle = seconds * 6 + (milliseconds * 0.006);
        
        this.secondHand.style.transform = `translateX(-50%) rotate(${secondAngle}deg)`;
    }

    updateDigitalDisplay(date) {
        const options = {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        };
        
        const timeString = date.toLocaleTimeString('en-US', options);
        this.digitalTime.textContent = timeString;
        
        // Update date
        const dateOptions = {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        };
        this.digitalDate.textContent = date.toLocaleDateString('en-US', dateOptions);
        
        // Update timezone
        const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        const offset = date.getTimezoneOffset();
        const offsetHours = Math.floor(Math.abs(offset) / 60);
        const offsetMinutes = Math.abs(offset) % 60;
        const offsetSign = offset <= 0 ? '+' : '-';
        this.timezoneDisplay.textContent = `${timezone} (UTC${offsetSign}${offsetHours.toString().padStart(2, '0')}:${offsetMinutes.toString().padStart(2, '0')})`;
    }

    setupThemeToggle() {
        this.themeBtn.addEventListener('click', () => {
            this.toggleTheme();
        });
    }

    toggleTheme() {
        this.isDarkTheme = !this.isDarkTheme;
        const body = document.body;
        
        if (this.isDarkTheme) {
            body.setAttribute('data-theme', 'dark');
            this.themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
        } else {
            body.removeAttribute('data-theme');
            this.themeBtn.innerHTML = '<i class="fas fa-moon"></i>';
        }
        
        // Save theme preference
        localStorage.setItem('theme', this.isDarkTheme ? 'dark' : 'light');
    }

    setupEventListeners() {
        // Load saved theme
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            this.toggleTheme();
        }
        
        // Add hover effects
        const clockFace = document.querySelector('.clock-face');
        clockFace.addEventListener('mouseenter', () => {
            clockFace.style.animation = 'pulse 2s infinite';
        });
        
        clockFace.addEventListener('mouseleave', () => {
            clockFace.style.animation = 'none';
        });
        
        // Add click effect to theme button
        this.themeBtn.addEventListener('mousedown', () => {
            this.themeBtn.style.transform = 'scale(0.95)';
        });
        
        this.themeBtn.addEventListener('mouseup', () => {
            this.themeBtn.style.transform = 'scale(1)';
        });
    }
}

// Initialize the clock when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new BeautifulClock();
});

// Add some fun animations
document.addEventListener('DOMContentLoaded', () => {
    // Add staggered animation to numbers
    const numbers = document.querySelectorAll('.number');
    numbers.forEach((number, index) => {
        number.style.animationDelay = `${index * 0.1}s`;
        number.style.animation = 'fadeInUp 0.6s ease-out forwards';
        number.style.opacity = '0';
    });
    
    // Add floating animation to digital display
    const digitalDisplay = document.querySelector('.digital-display');
    setInterval(() => {
        digitalDisplay.style.transform = 'translateY(-2px)';
        setTimeout(() => {
            digitalDisplay.style.transform = 'translateY(0)';
        }, 200);
    }, 3000);
});