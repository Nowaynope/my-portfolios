// 1. DATA STORAGE
const projects = {
    "project1": {
        title: "Architectural Study",
        category: "Visualization",
        year: "2026",
        description: "A photorealistic study of lighting and materials in a minimalist environment. Focused on light bounce and texture accuracy.",
        tech: "3ds Max, Corona Renderer, Photoshop",
        media: '<img src="assets/render1.jpg">'
    },
    "project2": {
        title: "Fluid Simulation",
        category: "Motion Graphics",
        year: "2025",
        description: "An exploration into high-viscosity fluid dynamics for luxury product branding.",
        tech: "Houdini, Redshift, After Effects",
        media: '<video loop autoplay muted src="assets/video1.mp4"></video>'
    }
};

// 2. CURSOR & THEME
const cursor = document.querySelector('.custom-cursor');
document.addEventListener('mousemove', e => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});

document.getElementById('theme-toggle').addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
});

// 3. MODAL LOGIC
const modal = document.getElementById('project-modal');
document.querySelectorAll('.work-card').forEach(card => {
    card.addEventListener('click', () => {
        const data = projects[card.dataset.id];
        document.getElementById('modal-title').innerText = data.title;
        document.getElementById('modal-description').innerText = data.description;
        document.getElementById('modal-category').innerText = data.category;
        document.getElementById('modal-year').innerText = data.year;
        document.getElementById('modal-tech').innerText = data.tech;
        document.getElementById('modal-media-slot').innerHTML = data.media;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

document.querySelector('.close-modal').addEventListener('click', () => {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// 4. VIDEO HOVER
document.querySelectorAll('.work-card video').forEach(video => {
    video.parentElement.addEventListener('mouseenter', () => video.play());
    video.parentElement.addEventListener('mouseleave', () => {
        video.pause();
        video.currentTime = 0;
    });
});