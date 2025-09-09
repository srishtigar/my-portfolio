document.addEventListener('DOMContentLoaded', function() {

    // --- 3D Interactive Neural Plexus Orb ---
    const canvas = document.getElementById('orb-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        const DENSITY = 300;
        const PARTICLE_SIZE = 1.2;
        const CONNECT_DISTANCE = 80;

        let points = [];
        let mouse = { x: 0, y: 0 };
        let frame = 0;

        // Set to a consistent size that matches the CSS
        canvas.width = 450;
        canvas.height = 450;
        const ORB_RADIUS = canvas.width / 2.8;

        for (let i = 0; i < DENSITY; i++) {
            const theta = Math.acos((2 * (i + 0.5) / DENSITY) - 1);
            const phi = Math.sqrt(DENSITY * Math.PI) * theta;
            points.push({
                x: ORB_RADIUS * Math.cos(phi) * Math.sin(theta),
                y: ORB_RADIUS * Math.sin(phi) * Math.sin(theta),
                z: ORB_RADIUS * Math.cos(theta),
            });
        }

        function project(p) {
            const perspective = 500;
            const scale = perspective / (perspective + p.z);
            return {
                x: p.x * scale + canvas.width / 2,
                y: p.y * scale + canvas.height / 2,
                size: PARTICLE_SIZE * scale,
                alpha: 0.5 + p.z / (ORB_RADIUS * 2)
            };
        }

        canvas.addEventListener('mousemove', e => {
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left - canvas.width / 2;
            mouse.y = e.clientY - rect.top - canvas.height / 2;
        });

        function animateOrb() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            frame++;
            
            const autoRotationX = Math.sin(frame * 0.001) * 0.0005;
            const autoRotationY = Math.cos(frame * 0.001) * 0.0005;
            const rotationX = autoRotationX + (mouse.y * 0.0001);
            const rotationY = autoRotationY - (mouse.x * 0.0001);

            let projectedPoints = [];
            points.forEach(p => {
                const rz = p.z * Math.cos(rotationY) - p.x * Math.sin(rotationY);
                const rx = p.z * Math.sin(rotationY) + p.x * Math.cos(rotationY);
                const ry = p.y * Math.cos(rotationX) - rz * Math.sin(rotationX);
                const rz2 = p.y * Math.sin(rotationX) + rz * Math.cos(rotationX);
                p.x = rx; p.y = ry; p.z = rz2;
                projectedPoints.push(project(p));
            });

            const colorHue1 = (frame * 0.2) % 360;
            const secondaryColor = `hsla(${colorHue1 + 180}, 100%, 50%, 1)`;

            for (let i = 0; i < projectedPoints.length; i++) {
                for (let j = i + 1; j < projectedPoints.length; j++) {
                    const p1 = projectedPoints[i];
                    const p2 = projectedPoints[j];
                    const dx = p1.x - p2.x;
                    const dy = p1.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < CONNECT_DISTANCE) {
                        const opacity = (1 - (dist / CONNECT_DISTANCE)) * 0.5;
                        ctx.beginPath();
                        ctx.moveTo(p1.x, p1.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = `hsla(${colorHue1}, 90%, 55%, ${opacity})`;
                        ctx.lineWidth = 0.8;
                        ctx.stroke();
                    }
                }
            }

            projectedPoints.forEach(p => {
                ctx.globalAlpha = p.alpha;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, 2 * Math.PI);
                ctx.fillStyle = secondaryColor;
                ctx.fill();
            });

            requestAnimationFrame(animateOrb);
        }
        animateOrb();
    }

    // --- Core Functionality ---
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
    
    // Smooth scrolling
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({ top: offsetTop, behavior: 'smooth' });
            }
        });
    });

    // --- Interactive 3D Tilt Effect for Cards ---
    const tiltElements = document.querySelectorAll('.experience-card, .skill-category, .project-card, .timeline-content, .about-content');

    tiltElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 15; 
            const rotateY = (centerX - x) / 15;
            
            el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
        });
        
        el.addEventListener('mouseleave', () => {
            el.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
        });
    });
});