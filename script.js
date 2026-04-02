const Students = [
    { id: 1, major: "Python dasturlash", fio: "BATUROV SAMIR SUXROB O'G'LI", group: "PYTHON 36 - guruh bitiruvchisi", rasm: "https://sensorika.academy/uploads/posts/2026-03/thumbs/photo_52_2026-03-04_07-57-25.webp" },
    { id: 2, major: "Front-End dasturlash", fio: "RAXMONOVA DIYORA", group: "FRONT-END 54-guruh bitiruvchisi", rasm: "https://sensorika.academy/uploads/posts/2026-02/thumbs/photo_10_2026-02-19_09-42-11.webp" },
    { id: 3, major: "Front-End dasturlash", fio: "YARKULOV AKBARJON ALISHEROVICH", group: "FRONT-END 54-guruh bitiruvchisi", rasm: "https://sensorika.academy/uploads/posts/2026-02/thumbs/photo_21_2026-02-19_09-42-11.webp" },
    { id: 4, major: "Front-End dasturlash", fio: "MAVLYANOV ELNUR SHERZOD O'G'LI", group: "FRONT-END 54-guruh bitiruvchisi", rasm: "https://sensorika.academy/uploads/posts/2026-02/thumbs/photo_38_2026-02-19_09-42-11.webp" },
    { id: 5, major: "Front-End dasturlash", fio: "LATIPOVA SITORA AKBARJON QIZI", group: "FRONT-END 54-guruh bitiruvchisi", rasm: "https://sensorika.academy/uploads/posts/2026-02/thumbs/photo_5_2026-02-19_09-42-11.webp" },
    { id: 6, major: "Front-End dasturlash", fio: "BAXTIYOROVA GULHIDA", group: "FRONT-END 54-guruh bitiruvchisi", rasm: "https://sensorika.academy/uploads/posts/2026-02/thumbs/photo_44_2026-02-19_09-42-11.webp" },
    { id: 7, major: "Python dasturlash", fio: "NORMURODOV NODIRBEK", group: "PYTHON 36 - guruh bitiruvchisi", rasm: "https://sensorika.academy/uploads/posts/2026-03/thumbs/photo_31_2026-03-04_07-57-25.webp" },
    { id: 8, major: "Python dasturlash", fio: "MAVLONOV JAVOHIR", group: "PYTHON 35 - guruh bitiruvchisi", rasm: "https://sensorika.academy/uploads/posts/2026-01/medium/1768535561_photo_73_2026-01-16_08-31-24.jpg" },
    { id: 9, major: "Python dasturlash", fio: "SAYFULLAYEVA ZARINA", group: "PYTHON 33 - guruh bitiruvchisi", rasm: "https://sensorika.academy/uploads/posts/2025-09/medium/1758605949_photo_13_2025-09-23_10-35-10.jpg" },
    { id: 10, major: "Python dasturlash", fio: "IBODOV MIRONSHOX", group: "PYTHON 33 - guruh bitiruvchisi", rasm: "https://sensorika.academy/uploads/posts/2025-10/medium/1759721101_photo_5_2025-10-06_08-21-33.jpg" },
    { id: 11, major: "Grafik dizayn", fio: "KARIMOV UMID", group: "3DsMAX 29- guruh bitiruvchisi", rasm: "https://sensorika.academy/uploads/posts/2026-01/medium/1768371911_photo_11_2026-01-14_11-21-31.jpg" },
    { id: 12, major: "Grafik dizayn", fio: "AXMEDOVA MASHHURA", group: "3DsMAX 29- guruh bitiruvchisi", rasm: "https://sensorika.academy/uploads/posts/2026-01/medium/1767570565_photo_4_2026-01-05_04-48-01.jpg" },
    { id: 13, major: "Grafik dizayn", fio: "ISHMATOVA SHAXLO", group: "3DsMAX 29- guruh bitiruvchisi", rasm: "https://sensorika.academy/uploads/posts/2025-12/medium/1765437182_photo_3_2025-12-11_12-08-48.jpg" },
    { id: 14, major: "Grafik dizayn", fio: "SHONAZAROV SHAMSIDDIN", group: "3DsMAX 29- guruh bitiruvchisi", rasm: "https://sensorika.academy/uploads/posts/2025-12/medium/1764816768_photo_5_2025-12-04_07-48-47.jpg" },
    { id: 15, major: "Grafik dizayn", fio: "MANSURJANOVA MUBINA", group: "3DsMAX 28- guruh bitiruvchisi", rasm: "https://sensorika.academy/uploads/posts/2025-09/medium/1758525123_photo_2_2025-09-22_12-07-55.jpg" },
    { id: 16, major: "Grafik dizayn", fio: "USMANOVA HANIFA", group: "3DsMAX 28- guruh bitiruvchisi", rasm: "https://sensorika.academy/uploads/posts/2025-08/medium/1754547065_photo_36_2025-08-07_10-58-37.jpg" },
];


// ===== RENDER STUDENTS =====
function renderStudents(filter = 'all') {
    const grid = document.getElementById('students-grid');
    const filtered = filter === 'all' ? Students : Students.filter(s => s.major === filter);
    grid.innerHTML = filtered.map((s, i) => `
        <a href="#" class="student-card" style="animation: fadeUp 0.4s ${i * 0.05}s ease both">
            <div class="card-img-wrap">
                <img src="${s.rasm}" alt="${s.fio}" loading="lazy" onerror="this.src='https://via.placeholder.com/70'">
            </div>
            <div class="card-body">
                <div class="card-major">${s.major}</div>
                <div class="card-name">${s.fio}</div>
                <div class="card-group">${s.group}</div>
                <div class="card-link">
                    <span class="material-icons">arrow_forward</span>
                    O'quvchi haqida
                </div>
            </div>
        </a>
    `).join('');
}

// ===== FILTER TABS =====
document.getElementById('filter-tabs').addEventListener('click', e => {
    const btn = e.target.closest('.filter-tab');
    if (!btn) return;
    document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    renderStudents(btn.dataset.filter);
});

// ===== DARK MODE =====
const html = document.documentElement;
const toggle = document.getElementById('dark-toggle');
const icon = document.getElementById('dark-icon');

function applyTheme(dark) {
    html.setAttribute('data-theme', dark ? 'dark' : 'light');
    icon.textContent = dark ? 'light_mode' : 'dark_mode';
    localStorage.setItem('theme', dark ? 'dark' : 'light');
}
toggle.addEventListener('click', () => {
    applyTheme(html.getAttribute('data-theme') !== 'dark');
});
// Load saved
const saved = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(saved === 'dark' || (!saved && prefersDark));

// ===== NAVBAR SCROLL =====
window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 50);
});

// ===== MOBILE MENU =====
const mobileBtn = document.getElementById('mobile-btn');
const mobileMenu = document.getElementById('mobile-menu');
const hambIcon = document.getElementById('hamburger-icon');
mobileBtn.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    hambIcon.textContent = open ? 'close' : 'menu';
    document.body.style.overflow = open ? 'hidden' : '';
});

function toggleSub(el) {
    const sub = el.nextElementSibling;
    sub.classList.toggle('open');
    const icon = el.querySelector('.material-icons');
    icon.textContent = sub.classList.contains('open') ? 'expand_less' : 'expand_more';
}

// ===== INIT =====
renderStudents();

