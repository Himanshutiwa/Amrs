
        AOS.init({
            duration: 1000,
            once: true
        });
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('navMenu');
        const dropdownToggle = document.getElementById('dropdownToggle');

        // Hamburger Menu Logic
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const icon = hamburger.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });

        // Mobile Dropdown Accordion Logic
        dropdownToggle.addEventListener('click', (e) => {
            if (window.innerWidth <= 1024) {
                const parent = dropdownToggle.parentElement;
                parent.classList.toggle('open-dropdown');
            }
        });

        // Close menu if clicked outside
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
                navMenu.classList.remove('active');
                const icon = hamburger.querySelector('i');
                icon.classList.add('fa-bars');
                icon.classList.remove('fa-times');
            }
        });