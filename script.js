document.addEventListener('DOMContentLoaded', () => {

    // Helper: Safely encode paths for all browsers/OS
    function getSafePath(folder, filename) {
        // split folder by / and encode each part
        const safeFolder = folder.split('/').map(part => encodeURIComponent(part)).join('/');
        const safeFile = encodeURIComponent(filename);
        return `assets/images/${safeFolder}/${safeFile}`;
    }

    // --- Dynamic Project Rendering ---

    function createProjectCard(project) {
        // Icon Selection
        let iconClass = 'fas fa-folder';
        const titleLower = project.title.toLowerCase();
        if (titleLower.includes('robot')) iconClass = 'fas fa-robot';
        else if (project.category === 'industry') iconClass = 'fas fa-industry';
        else if (titleLower.includes('drone')) iconClass = 'fas fa-plane';
        else if (titleLower.includes('energy')) iconClass = 'fas fa-bolt';
        else if (titleLower.includes('health') || titleLower.includes('med')) iconClass = 'fas fa-heartbeat';
        else if (titleLower.includes('hack') || titleLower.includes('security')) iconClass = 'fas fa-shield-alt';

        // Tech Tags
        const techTags = project.tech ? project.tech.map(t => `<li>${t}</li>`).join('') : '';

        // Mini Gallery (Preview)
        let galleryHtml = '';
        if (project.images && project.images.length > 0) {
            project.images.forEach((img, index) => {
                const imgPath = getSafePath(project.folder, img);
                galleryHtml += `<img src="${imgPath}" loading="lazy" alt="${project.title}" onclick="openGalleryLightbox('${project.id}', ${index}, event)" onerror="console.warn('Image failed:', this.src); this.style.display='none';">`;
            });
        }

        // Project Links / Gallery Button
        let linksHtml = '';
        if (project.images && project.images.length > 0) {
            linksHtml += `<button class="btn-icon" onclick="openGalleryLightbox('${project.id}', 0, event)" aria-label="View Gallery"><i class="fas fa-images"></i></button>`;
        }
        if (project.link) {
            linksHtml += `<a href="${project.link}" target="_blank" class="btn-icon" aria-label="Watch Video"><i class="fas fa-play"></i></a>`;
        }

        return `
            <div class="project-card fade-up">
                <div class="card-header">
                    <i class="${iconClass}"></i>
                    <div class="project-links">
                        ${linksHtml}
                    </div>
                </div>
                <h3 class="project-title">${project.title}</h3>
                <!-- Problem/Solution Removed as per request -->
                <div class="project-gallery">
                    ${galleryHtml}
                </div>
                <ul class="project-tech">
                    ${techTags}
                </ul>
            </div>
        `;
    }

    // Function to generate DIY/Event simple gallery items (EXPLODED VIEW)
    function renderExplodedGallery(category, containerId) {
        const container = document.getElementById(containerId);
        if (!container) return;

        // Find all projects in this category
        const projects = projectsData.filter(p => p.category === category);

        projects.forEach(project => {
            if (project.images && project.images.length > 0) {
                // Create a grid item for EVERY image
                project.images.forEach((img, index) => {
                    const imgPath = getSafePath(project.folder, img);
                    const title = project.title;
                    const sub = project.category === 'diy' ? 'Innovation' : 'Achievement';

                    const itemHtml = `
                        <div class="gallery-item fade-up" onclick="openGalleryLightbox('${project.id}', ${index}, event)">
                            <img src="${imgPath}" loading="lazy" alt="${title}" onerror="console.warn('Gallery image failed:', this.src); this.parentElement.style.display='none';">
                            <div class="gallery-overlay">
                                <span>${title}</span>
                                <small>${sub}</small>
                            </div>
                        </div>
                    `;
                    container.innerHTML += itemHtml;
                });
            }
        });
    }

    // Render Lists
    const industryContainer = document.getElementById('industry-projects-grid');
    const sideContainer = document.getElementById('side-projects-grid');

    // Render Industry & Side Projects (Card Style)
    if (typeof projectsData !== 'undefined') {
        projectsData.forEach(p => {
            if (p.category === 'industry' && industryContainer) {
                industryContainer.innerHTML += createProjectCard(p);
            } else if (p.category === 'side' && sideContainer) {
                sideContainer.innerHTML += createProjectCard(p);
            }
        });

        // Render DIY & Events (Exploded Grid Style)
        renderExplodedGallery('diy', 'diy-grid');
        renderExplodedGallery('event', 'events-grid');

        // Initialize Infinite Rail
        initInfiniteRail();

    } else {
        console.error("projectsData is missing!");
        if (industryContainer) industryContainer.innerHTML = "<p style='color:red;'>Error: Data file not loaded.</p>";
    }

    // --- INFINITE RAIL LOGIC ---
    function initInfiniteRail() {
        const railTrack = document.getElementById('rail-track');
        if (!railTrack) return;

        // 1. Collect ALL images
        let allImages = [];
        projectsData.forEach(project => {
            if (project.images && project.images.length > 0) {
                project.images.forEach(img => {
                    allImages.push({
                        src: getSafePath(project.folder, img),
                        title: project.title
                    });
                });
            }
        });

        // 2. Shuffle
        for (let i = allImages.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [allImages[i], allImages[j]] = [allImages[j], allImages[i]];
        }

        // 3. Render
        const fragment = document.createDocumentFragment();
        allImages.forEach(item => {
            const img = document.createElement('img');
            img.src = item.src;
            img.className = 'rail-item';
            img.alt = item.title;
            img.loading = 'lazy';
            img.onclick = () => window.openModalImage(item.src); // Click to view
            img.onerror = function () { this.style.display = 'none'; };
            fragment.appendChild(img);
        });

        // 4. Duplicate for seamless loop
        railTrack.appendChild(fragment.cloneNode(true));
        railTrack.appendChild(fragment.cloneNode(true));
    }


    // --- ANIMATIONS & INTERACTION ---

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    setTimeout(() => {
        document.querySelectorAll('.fade-up, section').forEach(el => {
            el.classList.add('hidden-anim'); // Add base class
            observer.observe(el);
        });
    }, 100);

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.getElementById(this.getAttribute('href').substring(1));
            if (target) {
                window.scrollTo({ top: target.offsetTop - 70, behavior: 'smooth' });
                document.querySelector('.nav-links').classList.remove('active');
            }
        });
    });

    // Mobile Menu
    const hamburger = document.querySelector('.hamburger');
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            document.querySelector('.nav-links').classList.toggle('active');
        });
    }

    // --- FULLSCREEN LIGHTBOX LOGIC ---

    // Create UI if missing
    if (!document.getElementById('lightbox-modal')) {
        const modal = document.createElement('div');
        modal.id = 'lightbox-modal';
        modal.className = 'lightbox-modal';
        modal.innerHTML = `
            <span class="close-lightbox">&times;</span>
            <div class="lightbox-content">
                <img id="lightbox-img" src="" alt="View">
                <div class="lightbox-caption"></div>
            </div>
            <button class="lightbox-prev">&#10094;</button>
            <button class="lightbox-next">&#10095;</button>
        `;
        document.body.appendChild(modal);
    }

    const lightbox = document.getElementById('lightbox-modal');
    const lbImg = document.getElementById('lightbox-img');
    const lbCap = document.querySelector('.lightbox-caption');
    let currentGallery = [];
    let curIdx = 0;

    window.openGalleryLightbox = function (projectId, index, e) {
        if (e) e.stopPropagation();

        const project = projectsData.find(p => p.id === projectId);
        if (!project) return;

        currentGallery = project.images.map(img => ({
            src: getSafePath(project.folder, img),
            caption: project.title
        }));
        curIdx = index || 0;
        updateLightbox();
        lightbox.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    };

    // Helper for single images (rail)
    window.openModalImage = function (src) {
        currentGallery = [{ src: src, caption: "Project Image" }];
        curIdx = 0;
        updateLightbox();
        lightbox.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    function updateLightbox() {
        if (!currentGallery.length) return;
        const item = currentGallery[curIdx];
        lbImg.src = item.src;
        lbCap.textContent = item.caption;

        // Buttons
        const prev = document.querySelector('.lightbox-prev');
        const next = document.querySelector('.lightbox-next');
        if (currentGallery.length > 1) {
            prev.style.display = 'block';
            next.style.display = 'block';
        } else {
            prev.style.display = 'none';
            next.style.display = 'none';
        }
    }

    // Lightbox Controls
    document.querySelector('.lightbox-next').onclick = (e) => {
        e.stopPropagation();
        curIdx = (curIdx + 1) % currentGallery.length;
        updateLightbox();
    };
    document.querySelector('.lightbox-prev').onclick = (e) => {
        e.stopPropagation();
        curIdx = (curIdx - 1 + currentGallery.length) % currentGallery.length;
        updateLightbox();
    };
    document.querySelector('.close-lightbox').onclick = closeLb;
    lightbox.onclick = (e) => { if (e.target === lightbox) closeLb(); };

    function closeLb() {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    // Keys
    document.addEventListener('keydown', (e) => {
        if (lightbox.style.display === 'flex') {
            if (e.key === 'Escape') closeLb();
            if (e.key === 'ArrowRight') document.querySelector('.lightbox-next').click();
            if (e.key === 'ArrowLeft') document.querySelector('.lightbox-prev').click();
        }
    });

    // --- NUMBER COUNTER ANIMATION ---
    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseFloat(counter.getAttribute('data-target'));
                const suffix = counter.getAttribute('data-suffix') || '';
                const pad = counter.getAttribute('data-pad') || ''; // e.g. "02" means pad to length 2

                const duration = 2000; // 2 seconds
                const start = 0;
                const startTime = performance.now();

                function updateCount(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);

                    // Ease out quart
                    const ease = 1 - Math.pow(1 - progress, 4);

                    let currentVal = start + (target - start) * ease;

                    // Formatting
                    let displayVal;
                    if (Number.isInteger(target)) {
                        displayVal = Math.floor(currentVal);
                        if (pad && pad.length > String(displayVal).length) {
                            displayVal = String(displayVal).padStart(pad.length, '0');
                        }
                    } else {
                        displayVal = currentVal.toFixed(1);
                    }

                    counter.innerText = displayVal + suffix;

                    if (progress < 1) {
                        requestAnimationFrame(updateCount);
                    } else {
                        // Ensure final value is exact
                        let finalVal = Number.isInteger(target) ? target : target.toFixed(1);
                        if (pad && Number.isInteger(target)) finalVal = String(finalVal).padStart(pad.length, '0');
                        counter.innerText = finalVal + suffix;
                    }
                }

                requestAnimationFrame(updateCount);
                observer.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-num').forEach(counter => {
        counterObserver.observe(counter);
    });

});

// Inject needed styles for dynamic classes
const style = document.createElement('style');
style.textContent = `
    .hidden-anim { opacity: 0; transform: translateY(30px); transition: all 0.6s ease; }
    .visible { opacity: 1; transform: translateY(0); }
    .lightbox-modal { display: none; position: fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.95); z-index:3000; align-items:center; justify-content:center; }
    .lightbox-content { position: relative; max-width: 90%; max-height: 90%; display: flex; flex-direction: column; align-items: center; }
    .lightbox-content img { max-width: 100%; max-height: 80vh; border-radius: 4px; box-shadow: 0 0 20px rgba(255,255,255,0.1); }
    .lightbox-caption { color: #fff; margin-top: 15px; font-family: var(--font-head); font-size: 18px; }
    .close-lightbox { position: absolute; top: 20px; right: 30px; font-size: 40px; color: #fff; cursor: pointer; z-index: 3001; }
    .lightbox-prev, .lightbox-next { position: absolute; top: 50%; transform: translateY(-50%); font-size: 40px; color: var(--accent); background: none; border: none; cursor: pointer; padding: 20px; z-index: 3001; transition: 0.3s; }
    .lightbox-prev { left: 20px; }
    .lightbox-next { right: 20px; }
    .lightbox-prev:hover, .lightbox-next:hover { transform: translateY(-50%) scale(1.2); color: #fff; }
`;
document.head.appendChild(style);
