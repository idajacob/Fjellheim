/* ==========================================================================
   Fjellheim — Main JavaScript
   Navigation, Calendar, Contact Form, Scroll Effects
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initMobileMenu();
    initCalendar();
    initContactForm();
    initScrollAnimations();
});

/* --- Navbar scroll effect --- */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const onScroll = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}

/* --- Mobile menu --- */
function initMobileMenu() {
    const toggle = document.querySelector('.nav-toggle');
    const links = document.querySelector('.nav-links');

    toggle.addEventListener('click', () => {
        links.classList.toggle('active');
        toggle.classList.toggle('active');
    });

    // Close menu on link click
    links.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            links.classList.remove('active');
            toggle.classList.remove('active');
        });
    });
}

/* --- Booking Calendar --- */
function initCalendar() {
    const calendarEl = document.getElementById('calendar');
    const titleEl = document.getElementById('calendarTitle');
    const prevBtn = document.getElementById('prevMonth');
    const nextBtn = document.getElementById('nextMonth');

    const today = new Date();
    let currentMonth = today.getMonth();
    let currentYear = today.getFullYear();

    const monthNames = [
        'Januar', 'Februar', 'Marts', 'April', 'Maj', 'Juni',
        'Juli', 'August', 'September', 'Oktober', 'November', 'December'
    ];

    const dayNames = ['Man', 'Tir', 'Ons', 'Tor', 'Fre', 'Lør', 'Søn'];

    function getBookingStatus(date) {
        const dateStr = formatDate(date);
        for (const booking of BOOKINGS) {
            if (dateStr >= booking.startDate && dateStr < booking.endDate) {
                return booking.type;
            }
        }
        return 'available';
    }

    function formatDate(date) {
        const y = date.getFullYear();
        const m = String(date.getMonth() + 1).padStart(2, '0');
        const d = String(date.getDate()).padStart(2, '0');
        return `${y}-${m}-${d}`;
    }

    function renderCalendar() {
        calendarEl.innerHTML = '';
        titleEl.textContent = `${monthNames[currentMonth]} ${currentYear}`;

        // Day headers
        dayNames.forEach(day => {
            const header = document.createElement('div');
            header.className = 'cal-header';
            header.textContent = day;
            calendarEl.appendChild(header);
        });

        // First day of month (adjusted to Monday=0)
        const firstDay = new Date(currentYear, currentMonth, 1);
        let startDay = firstDay.getDay() - 1;
        if (startDay < 0) startDay = 6;

        // Days in month
        const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

        // Empty cells before first day
        for (let i = 0; i < startDay; i++) {
            const empty = document.createElement('div');
            empty.className = 'cal-day empty';
            calendarEl.appendChild(empty);
        }

        // Day cells
        for (let day = 1; day <= daysInMonth; day++) {
            const date = new Date(currentYear, currentMonth, day);
            const dayEl = document.createElement('div');
            dayEl.className = 'cal-day';
            dayEl.textContent = day;

            // Check booking status
            const status = getBookingStatus(date);
            dayEl.classList.add(status);

            // Today marker
            if (date.toDateString() === today.toDateString()) {
                dayEl.classList.add('today');
            }

            // Saturday highlight (booking change day)
            if (date.getDay() === 6) {
                dayEl.style.fontWeight = '700';
            }

            calendarEl.appendChild(dayEl);
        }
    }

    prevBtn.addEventListener('click', () => {
        currentMonth--;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        renderCalendar();
    });

    nextBtn.addEventListener('click', () => {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        renderCalendar();
    });

    renderCalendar();
}

/* --- Contact Form --- */
function initContactForm() {
    const form = document.getElementById('contactForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = form.querySelector('#name').value;
        const email = form.querySelector('#email').value;
        const subject = form.querySelector('#subject').value;
        const message = form.querySelector('#message').value;

        // Build mailto link
        const subjectMap = {
            'booking': 'Booking-forespørgsel',
            'medlemskab': 'Medlemskab',
            'generelt': 'Generelt spørgsmål'
        };

        const mailSubject = encodeURIComponent(`${subjectMap[subject]} — ${name}`);
        const mailBody = encodeURIComponent(
            `Navn: ${name}\nE-mail: ${email}\n\n${message}`
        );

        window.location.href = `mailto:info@fjellheim.dk?subject=${mailSubject}&body=${mailBody}`;

        // Show confirmation
        const btn = form.querySelector('button');
        const originalText = btn.textContent;
        btn.textContent = 'Åbner din e-mail...';
        btn.disabled = true;
        setTimeout(() => {
            btn.textContent = originalText;
            btn.disabled = false;
        }, 3000);
    });
}

/* --- Scroll Animations --- */
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    // Observe all sections and cards
    document.querySelectorAll('.section-header, .cabin-grid, .activity-card, .gallery-item, .info-card, .booking-wrapper, .contact-grid').forEach(el => {
        el.classList.add('animate-target');
        observer.observe(el);
    });
}
