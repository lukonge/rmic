// Main JavaScript for RMIM Website

// Navbar scroll effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu close on click
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbarCollapse.classList.contains('show')) {
                const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                bsCollapse.hide();
            }
        });
    });
    
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Form submission handling
    const forms = document.querySelectorAll('.needs-validation');
    forms.forEach(form => {
        form.addEventListener('submit', function(event) {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        });
    });
    
    // Prayer request form
    const prayerForm = document.getElementById('prayerForm');
    if (prayerForm) {
        prayerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(prayerForm);
            const data = Object.fromEntries(formData);
            
            // Simulate submission
            const submitBtn = prayerForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                // Show success message
                const alertDiv = document.createElement('div');
                alertDiv.className = 'alert alert-success mt-3';
                alertDiv.innerHTML = `
                    <i class="fas fa-check-circle"></i>
                    <strong>Prayer Request Submitted!</strong>
                    <p>Thank you for sharing your prayer need. Our intercessory team will pray for you.</p>
                `;
                
                prayerForm.parentNode.insertBefore(alertDiv, prayerForm.nextSibling);
                
                // Reset form
                prayerForm.reset();
                prayerForm.classList.remove('was-validated');
                
                // Reset button
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Scroll to message
                alertDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
                
                // Remove message after 10 seconds
                setTimeout(() => {
                    alertDiv.remove();
                }, 10000);
                
            }, 1500);
        });
    }
    
    // Donation form placeholder
    const donationForm = document.querySelector('.donation-form');
    if (donationForm) {
        donationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Online donation system is coming soon! Thank you for your willingness to support our mission.');
        });
    }
    
    // Event calendar functionality
    const eventDays = document.querySelectorAll('.event-day');
    if (eventDays.length > 0) {
        eventDays.forEach(day => {
            day.addEventListener('click', function() {
                // Remove active class from all days
                eventDays.forEach(d => d.classList.remove('active'));
                
                // Add active class to clicked day
                this.classList.add('active');
                
                // Get event details
                const date = this.getAttribute('data-date');
                const title = this.getAttribute('data-title');
                const time = this.getAttribute('data-time');
                const location = this.getAttribute('data-location');
                
                // Update event details panel
                document.getElementById('eventDate').textContent = date;
                document.getElementById('eventTitle').textContent = title;
                document.getElementById('eventTime').textContent = time;
                document.getElementById('eventLocation').textContent = location;
                
                // Show details panel
                const detailsPanel = document.getElementById('eventDetails');
                detailsPanel.classList.remove('d-none');
                detailsPanel.classList.add('animate__animated', 'animate__fadeIn');
            });
        });
        
        // Activate first event by default
        if (eventDays.length > 0) {
            eventDays[0].click();
        }
    }
    
    // Live count animation
    function animateCounters() {
        const counters = document.querySelectorAll('.counter');
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const increment = target / 200;
            let current = 0;
            
            const updateCounter = () => {
                if (current < target) {
                    current += increment;
                    counter.textContent = Math.ceil(current);
                    setTimeout(updateCounter, 10);
                } else {
                    counter.textContent = target;
                }
            };
            
            updateCounter();
        });
    }
    
    // Intersection Observer for counters
    const counterSection = document.querySelector('.counter-section');
    if (counterSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(counterSection);
    }
});

// Live stream placeholder
function showLiveStreamMessage() {
    const message = document.createElement('div');
    message.className = 'alert alert-info alert-dismissible fade show';
    message.innerHTML = `
        <strong><i class="fas fa-info-circle"></i> Live Streaming Coming Soon!</strong>
        <p>We're working on bringing you live worship services and conferences. Stay tuned!</p>
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    const container = document.querySelector('.live-stream-section');
    if (container) {
        container.prepend(message);
    }
}

// Initialize when page loads
window.onload = function() {
    // Check if on home page and show welcome
    if (window.location.pathname === '/' || window.location.pathname.includes('index')) {
        console.log('Welcome to Revelation Missions International Ministries');
    }
};