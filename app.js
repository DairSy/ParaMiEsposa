// ==========================================
// CONFIGURACIÓN EDITABLE
// ==========================================

const CONFIG = {
    nombres: {
        tuyo: "Aldair",
        ella: "Silvia"
    },
    ubicaciones: {
        tuya: "Perú",
        ella: "Italia"
    },
    fechas: {
        cumpleanos: new Date('2025-12-29'),
        aniversario: new Date('2026-01-15'),
        edadActual: 20,
        edadNueva: 21
    },
    relacion: {
        anosActuales: 6,
        anosProximos: 7
    }
};

// ==========================================
// CONTENIDO - CARTA
// ==========================================

const CARTA = `
<p><strong>Mi amor, mi ${CONFIG.nombres.ella},</strong></p>

<p>Hoy es un día extraordinario, no solo porque cumples ${CONFIG.fechas.edadNueva} años, sino porque cada día contigo es un regalo que celebro en mi corazón. Desde ${CONFIG.ubicaciones.tuya}, con todo el amor que cabe en mí, quiero decirte lo inmensamente importante que eres en mi vida.</p>

<p>Han pasado ${CONFIG.relacion.anosActuales} años desde que nuestros caminos se cruzaron, y cada momento ha sido mágico. A pesar de los miles de kilómetros que nos separan —tú en ${CONFIG.ubicaciones.ella} y yo aquí en ${CONFIG.ubicaciones.tuya}—, nunca me he sentido lejos de ti. Tu amor cruza océanos, atraviesa continentes y llega directo a mi alma cada día.</p>

<p><strong>Gracias por estos ${CONFIG.relacion.anosActuales} años inolvidables.</strong> Gracias por tu paciencia infinita, por tu comprensión, por cada "buenos días" que ilumina mi mañana y cada "buenas noches" que me acompaña en mis sueños. Gracias por las videollamadas que se convierten en horas eternas donde el tiempo se detiene, por las risas que compartimos a través de la pantalla, y por las lágrimas que hemos consolado juntos a pesar de la distancia.</p>

<p>Sé que no ha sido fácil. Sé que hay momentos en los que la distancia pesa, en los que anhelas un abrazo real, caminar juntos tomados de la mano, compartir un café mirándote a los ojos. Pero también sé, con absoluta certeza, que nuestro amor es infinitamente más fuerte que cualquier kilómetro que nos separe.</p>

<p>Y ahora, estamos a punto de celebrar ${CONFIG.relacion.anosProximos} años juntos. Siete años de amor incondicional, de crecimiento mutuo, de construir sueños y planes para nuestro futuro. Y te prometo, con todo mi corazón, que cada año que viene será aún más hermoso que el anterior.</p>

<p><strong>Te prometo</strong> seguir esperándote con la misma emoción del primer día. Te prometo amarte incondicionalmente, en la distancia y cuando finalmente estemos juntos. Te prometo trabajar cada día para que nuestro futuro sea tan maravilloso como lo hemos soñado.</p>

<p>Te imagino abriendo este sitio web, con esa sonrisa que ilumina mi mundo, esos ojos brillantes que me hacen sentir completo incluso a miles de kilómetros. Espero que cada palabra, cada detalle, te haga sentir lo especial e insustituible que eres para mí.</p>

<p>Aunque estés en otro lugar dentro de ${CONFIG.ubicaciones.ella}, <strong>siempre te encuentro</strong>. Te encuentro en mis pensamientos al despertar, en cada latido de mi corazón, en cada decisión que tomo pensando en nosotros.</p>

<p><strong>Feliz cumpleaños, mi amor.</strong> Feliz ${CONFIG.fechas.edadNueva}. Y feliz casi ${CONFIG.relacion.anosProximos} años de un amor que desafía fronteras y distancias.</p>

<p>Que este nuevo año de tu vida esté lleno de bendiciones infinitas, de logros maravillosos, de felicidad plena. Que cada sueño tuyo se materialice. Y que nunca olvides que tienes en ${CONFIG.ubicaciones.tuya} a alguien que te ama con locura y te espera con ansias.</p>

<p class="letter-signature">Con todo mi amor eterno,<br>${CONFIG.nombres.tuyo} 💖</p>
`;

// ==========================================
// TIMELINE
// ==========================================

const TIMELINE = [
    {
        fecha: "15 Ene 2019",
        titulo: "Nuestro Comienzo",
        descripcion: "El día que cambió nuestras vidas para siempre. El inicio de la historia más hermosa que podría vivir."
    },
    {
        fecha: "Feb 2019",
        titulo: "Primera llamada",
        descripcion: "Escuchar tu voz por primera vez. Mi corazón supo en ese instante que eras tú."
    },
    {
        fecha: "Abr 2019",
        titulo: "Te Dije 'Te Amo'",
        descripcion: "Las tres palabras más importantes de mi vida. Y las sigo sintiendo con la misma intensidad."
    },
    {
        fecha: "15 Ene 2020",
        titulo: "Primer Aniversario",
        descripcion: "365 días de amor puro. El primero de muchos que celebraríamos juntos."
    },
    {
        fecha: "2020",
        titulo: "Pandemia Mundial",
        descripcion: "Aunque el mundo se detuvo, nuestro amor creció más fuerte que nunca."
    },
    {
        fecha: "15 Ene 2021",
        titulo: "Dos Años de Amor",
        descripcion: "Demostrando que la distancia no puede con nosotros. Dos años de constancia."
    },
    {
        fecha: "2022",
        titulo: "Esforzarnos Para Nuestro Futuro",
        descripcion: "Empesé a estudiar para tener un buen futuro juntos"
    },
    {
        fecha: "15 Ene 2023",
        titulo: "Cuatro Años Fuertes",
        descripcion: "La mitad del camino hacia una década. Más enamorados que nunca."
    },
    {
        fecha: "2024",
        titulo: "Madurando Juntos",
        descripcion: "Cada día más seguros de lo nuestro, más comprometidos con nuestro futuro."
    },
    {
        fecha: "15 Ene 2025",
        titulo: "Seis Años Increíbles",
        descripcion: "Seis años de resistir, amar y crecer. Y lo mejor aún está por venir."
    },
    {
        fecha: "29 Dic 2025",
        titulo: "¡Feliz 21, Mi Amor!",
        descripcion: "Hoy celebramos tu vida, tu luz, todo lo que eres. Feliz cumpleaños, Silvia."
    },
    {
        fecha: "15 Ene 2026",
        titulo: "Siete Años Juntos",
        descripcion: "El próximo capítulo. Más unidos, más fuertes, más enamorados que nunca."
    }
];

// ==========================================
// GALERÍA
// ==========================================

const GALERIA = [
    { src: './assets/01.jpg', caption: 'YO 💕' },
    { src: './assets/02.jpg', caption: 'Tu sonrisa que me enamora cada día' },
    { src: './assets/03.jpg', caption: 'Momentos que atesoro en mi corazón' },
    { src: './assets/04.jpg', caption: 'Juntos en el alma' },
    { src: './assets/05.jpg', caption: 'Amor sin fronteras' },
    { src: './assets/06.jpg', caption: 'Cada recuerdo es oro' },
    { src: './assets/07.png', caption: 'Tu mirada lo es todo para mí' },
    { src: './assets/08.jpg', caption: 'Construyendo nuestros sueños' },
    { src: './assets/09.jpg', caption: 'Mi persona favorita en el mundo' },
    { src: './assets/10.jpg', caption: 'Amor verdadero e incondicional' },
    { src: './assets/11.jpeg', caption: 'Para siempre juntos' },
    { src: './assets/12.jpeg', caption: 'Mi amor eterno eres tú' }
];

// ==========================================
// PROMESAS (30+)
// ==========================================

const PROMESAS = [
    "Prometo amarte cada día más que el anterior, sin límites ni condiciones",
    "Prometo esperarte con paciencia infinita y amor incondicional",
    "Eres la razón de mi sonrisa cada mañana y mi paz cada noche",
    "La distancia no es nada cuando el amor lo es absolutamente todo",
    "Contigo aprendí que el amor verdadero sí existe y es eterno",
    "Cada día que pasa es un día menos para abrazarte con todas mis fuerzas",
    "Tu felicidad es mi mayor prioridad y mi objetivo de vida",
    "Prometo construir contigo el futuro más hermoso que podamos imaginar",
    "Eres mi hogar verdadero, sin importar en qué parte del mundo estés",
    "Tu amor me hace mejor persona, más fuerte y más valiente",
    "Prometo nunca rendirme con nosotros, nunca abandonar este amor",
    "Eres mi pensamiento favorito y mi mejor recuerdo",
    "Contigo, la distancia es solo una prueba temporal que superaremos",
    "Prometo escucharte siempre, en tus alegrías y en tus tristezas",
    "Eres la mejor decisión que he tomado en toda mi vida",
    "Prometo celebrar cada uno de tus logros como si fueran míos",
    "Tu voz es mi canción favorita, tu risa mi melodía preferida",
    "Prometo apoyarte incondicionalmente en cada sueño que persigas",
    "Eres mi persona, mi confidente, mi amor, mi todo",
    "Prometo que cuando nos volvamos a ver será absolutamente inolvidable",
    "Tu amor me da fuerzas incluso en los días más difíciles",
    "Prometo nunca dejar de sorprenderte y hacerte sentir especial",
    "Eres mi inspiración diaria para ser mejor cada día",
    "Prometo cuidar de tu corazón como si fuera el tesoro más valioso",
    "Contigo, el futuro se ve brillante, hermoso y lleno de posibilidades",
    "Prometo hacerte reír incluso cuando todo parezca difícil",
    "Eres mi razón para levantarme y esforzarme cada día",
    "Prometo que nuestro amor superará cualquier obstáculo que se presente",
    "Tu felicidad es mi mayor tesoro y mi mayor responsabilidad",
    "Prometo amarte igual en la distancia que cuando estemos juntos",
    "Eres mi para siempre, mi única certeza en este mundo incierto",
    "Prometo que cada segundo de espera valdrá completamente la pena",
    "Tu amor es mi mayor bendición y mi mayor regalo de vida",
    "Prometo nunca olvidar lo especial, única e irremplazable que eres",
    "Eres la dueña absoluta de mi corazón y de mi futuro",
    "Prometo que juntos lograremos absolutamente todo lo que soñamos",
    "Tu sonrisa ilumina mi mundo entero y le da sentido a mi vida",
    "Prometo valorar y atesorar cada momento que compartimos",
    "Eres mi alma gemela, mi complemento perfecto",
    "Prometo que nuestro amor será eterno, inquebrantable y para siempre"
];

// ==========================================
// MENSAJE FINAL
// ==========================================

const MENSAJE_FINAL = `
<p><strong>Mi querida ${CONFIG.nombres.ella},</strong></p>

<p>Si has llegado hasta aquí, espero que tu corazón esté tan lleno de amor como el mío al crear cada detalle de este sitio para ti.</p>

<p>Quiero que sepas que cada palabra escrita, cada imagen seleccionada, cada animación programada fue hecha con amor. Con el amor de ${CONFIG.relacion.anosActuales} años que llevamos juntos. Con la emoción de los ${CONFIG.relacion.anosProximos} años que pronto celebraremos. Con la esperanza de todos los años maravillosos que nos quedan por vivir.</p>

<p><strong>Feliz ${CONFIG.fechas.edadNueva}, mi amor.</strong> Que este nuevo año de tu vida esté repleto de todo lo que mereces: amor abundante, felicidad plena, éxito rotundo, salud perfecta. Que cada sueño tuyo se materialice de la manera más hermosa. Que cada obstáculo se transforme en oportunidad de crecimiento.</p>

<p>Y que nunca, jamás olvides que tienes en ${CONFIG.ubicaciones.tuya} a alguien que te ama con absoluta locura. Alguien que cuenta cada día, cada hora para volver a verte. Alguien que está construyendo un futuro brillante contigo en el centro de todos sus planes.</p>

<p><strong>Feliz casi ${CONFIG.relacion.anosProximos} años, mi amor.</strong> Gracias por cada momento compartido, cada conversación profunda, cada "te amo" susurrado a través de la distancia. Gracias por elegirme cada día. Gracias por ser mi compañera en esta hermosa aventura llamada vida.</p>

<p>Te amo hoy con todo mi ser. Te amaré mañana con la misma intensidad. Te amaré siempre, hasta el final de los tiempos.</p>

<p>Desde ${CONFIG.ubicaciones.tuya}, con todo mi corazón,</p>

<p class="letter-signature">${CONFIG.nombres.tuyo} 💖</p>

<p style="text-align: center; margin-top: 3rem; font-size: 2rem; font-family: var(--font-display); color: var(--color-accent);">
    <strong>¡Feliz Cumpleaños, ${CONFIG.nombres.ella}! 🎂✨🎉</strong>
</p>
`;

// ==========================================
// INICIALIZACIÓN
// ==========================================

document.addEventListener('DOMContentLoaded', init);

let currentPromiseIndex = 0;
let musicPlaying = false;

function init() {
    setTimeout(hideLoader, 3000);
    initParticles();
    initCountdowns();
    loadContent();
    initMusic();
    initNavigation();
    initScrollAnimations();
    initEasterEgg();
    checkLockScreen();
}

// ==========================================
// BLOQUEO POR FECHA
// ==========================================
function checkLockScreen() {
    const lockScreen = document.getElementById('lockScreen');
    const lockCountdown = document.getElementById('lockCountdown');
    const now = new Date();
    const birthday = CONFIG.fechas.cumpleanos; // 29 Dec 2025

    // Bypass secreto: Si añades ?admin=true a la URL, se desbloquea
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('admin')) {
        lockScreen.classList.add('hidden');
        return;
    }

    if (now >= birthday) {
        // Ya es el cumpleaños -> Desbloquear
        lockScreen.classList.add('hidden');
    } else {
        // Aún no es el día -> Bloquear y mostrar cuenta regresiva
        lockScreen.classList.remove('hidden');

        // Bloquear scroll
        document.body.style.overflow = 'hidden';

        // Actualizar cuenta regresiva del bloqueo
        setInterval(() => {
            const current = new Date();
            const diff = birthday - current;

            if (diff <= 0) {
                location.reload(); // Recargar cuando llegue el momento
                return;
            }

            const d = Math.floor(diff / (1000 * 60 * 60 * 24));
            const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const s = Math.floor((diff % (1000 * 60)) / 1000);

            lockCountdown.innerHTML = `
                <div class="lock-unit">
                    <span class="lock-number">${d}</span>
                    <span class="lock-label">Días</span>
                </div>
                <div class="lock-unit">
                    <span class="lock-number">${h}</span>
                    <span class="lock-label">Hs</span>
                </div>
                <div class="lock-unit">
                    <span class="lock-number">${m}</span>
                    <span class="lock-label">Min</span>
                </div>
                <div class="lock-unit">
                    <span class="lock-number">${s}</span>
                    <span class="lock-label">Seg</span>
                </div>
            `;
        }, 1000);
    }
}

// ==========================================
// ANIMACIONES SCROLL
// ==========================================

function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    // Letter Animation
    const letterParagraphs = document.querySelectorAll('.letter-body p');
    letterParagraphs.forEach((p, index) => {
        p.classList.add('reveal-text');
        p.style.transitionDelay = `${index * 0.3}s`;
        observer.observe(p);
    });

    // Timeline Items
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => {
        observer.observe(item);
    });

    // Timeline Line Drawing Logic
    window.addEventListener('scroll', () => {
        const timelineSection = document.getElementById('timeline');
        const rect = timelineSection.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        if (rect.top < windowHeight && rect.bottom > 0) {
            const progress = (windowHeight - rect.top) / (windowHeight + rect.height);
            // This logic can be used to animate the central line height if we had a specific element for it.
            // For now, let's just ensure items fade in nicely.
        }
    });

    // Distance Stats Trigger
    const distanceSection = document.getElementById('distance');
    const statsObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            animateStats();
            statsObserver.disconnect();
        }
    });
    statsObserver.observe(distanceSection);
}

// ==========================================
// LOADER
// ==========================================

function hideLoader() {
    document.getElementById('loader').classList.add('hidden');
}

// ==========================================
// PARTÍCULAS
// ==========================================

function initParticles() {
    const container = document.getElementById('particles');
    const particleCount = 50;
    const colors = ['#ff4d80', '#ff85a2', '#ffffff', '#ffd700'];

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        const isHeart = Math.random() > 0.6;
        const color = colors[Math.floor(Math.random() * colors.length)];

        particle.className = isHeart ? 'particle heart' : 'particle';

        if (isHeart) {
            particle.textContent = Math.random() > 0.5 ? '💖' : '✨';
            particle.style.fontSize = (0.5 + Math.random() * 1.5) + 'rem';
        } else {
            particle.style.width = (2 + Math.random() * 4) + 'px';
            particle.style.height = particle.style.width;
            particle.style.background = color;
            particle.style.boxShadow = `0 0 ${Math.random() * 10}px ${color}`;
        }

        // Random starting position
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';

        // Organic movement parameters
        const duration = 15 + Math.random() * 25;
        const delay = -Math.random() * 20; // Negative delay to start mid-animation

        particle.style.animation = `float ${duration}s infinite linear`;
        particle.style.animationDelay = `${delay}s`;
        particle.style.opacity = 0.1 + Math.random() * 0.5;

        container.appendChild(particle);
    }
}

// ==========================================
// CONTADORES
// ==========================================

function initCountdowns() {
    setInterval(updateCountdowns, 1000);
    updateCountdowns();
}

function updateCountdowns() {
    const now = new Date();

    const birthdayDiff = CONFIG.fechas.cumpleanos - now;
    const anniversaryDiff = CONFIG.fechas.aniversario - now;

    document.getElementById('birthdayCounter').innerHTML = formatCountdownHtml(birthdayDiff);
    document.getElementById('anniversaryCounter').innerHTML = formatCountdownHtml(anniversaryDiff);
}

function formatCountdownHtml(ms) {
    if (ms < 0) return '<span class="celebration-text">¡Hoy es el día! 🎉</span>';

    const days = Math.floor(ms / (1000 * 60 * 60 * 24));
    const hours = Math.floor((ms % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((ms % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((ms % (1000 * 60)) / 1000);

    return `
        <div class="time-unit">
            <span class="number">${days}</span>
            <span class="label">días</span>
        </div>
        <div class="separator">:</div>
        <div class="time-unit">
            <span class="number">${hours.toString().padStart(2, '0')}</span>
            <span class="label">hs</span>
        </div>
        <div class="separator">:</div>
        <div class="time-unit">
            <span class="number">${mins.toString().padStart(2, '0')}</span>
            <span class="label">min</span>
        </div>
        <div class="separator">:</div>
        <div class="time-unit">
            <span class="number">${secs.toString().padStart(2, '0')}</span>
            <span class="label">seg</span>
        </div>
    `;
}

// ==========================================
// CARGA DE CONTENIDO
// ==========================================

function loadContent() {
    // Carta
    document.getElementById('letterContent').innerHTML = CARTA;

    // Timeline
    const timelineWrapper = document.getElementById('timelineWrapper');
    TIMELINE.forEach((item, index) => {
        const div = document.createElement('div');
        div.className = 'timeline-item';
        div.style.animationDelay = `${index * 0.1}s`;
        div.innerHTML = `
            <div class="timeline-date">
                <span class="timeline-date-text">${item.fecha}</span>
            </div>
            <div class="timeline-marker">
                <div class="timeline-dot"></div>
                <div class="timeline-line"></div>
            </div>
            <div class="timeline-content">
                <h3 class="timeline-title">${item.titulo}</h3>
                <p class="timeline-description">${item.descripcion}</p>
            </div>
        `;
        timelineWrapper.appendChild(div);
    });

    // Galería
    const galleryGrid = document.getElementById('galleryGrid');
    GALERIA.forEach((foto, index) => {
        const div = document.createElement('div');
        div.className = 'gallery-item';

        // Use a high-quality placeholder if image fails or for demo
        const placeholderGradient = `linear-gradient(135deg, ${['#1a050b', '#2d0a14', '#3d0c18'][index % 3]} 0%, #000 100%)`;

        div.innerHTML = `
            <div class="photo-wrapper">
                <img src="${foto.src}" alt="${foto.caption}" loading="lazy" 
                     onerror="this.parentElement.innerHTML='<div class=\\'fallback-photo\\' style=\\'background:${placeholderGradient}\\'><span class=\\'fallback-icon\\'>📸</span><span class=\\'fallback-text\\'>Foto ${index + 1}</span></div>'">
                <div class="photo-overlay"></div>
            </div>
            <div class="gallery-caption">
                <span class="caption-text">${foto.caption}</span>
            </div>
        `;
        div.addEventListener('click', () => {
            // Check if it's a fallback
            const img = div.querySelector('img');
            if (img && img.naturalWidth > 0) {
                openModal(foto);
            } else {
                // Shake effect or toast "Foto no disponible" could go here
            }
        });
        galleryGrid.appendChild(div);
    });

    // Promesas
    document.getElementById('featuredPromise').textContent = PROMESAS[0];
    const promisesGrid = document.getElementById('promisesGrid');
    PROMESAS.slice(0, 12).forEach(promesa => {
        const div = document.createElement('div');
        div.className = 'promise-card';
        div.innerHTML = `<p>"${promesa}"</p>`;
        promisesGrid.appendChild(div);
    });

    // Final
    document.getElementById('finaleText').innerHTML = MENSAJE_FINAL;
}

// ==========================================
// MÚSICA
// ==========================================

function initMusic() {
    const btn = document.getElementById('musicToggle');
    const audio = document.getElementById('bgMusic');

    // Función para iniciar música
    const playMusic = () => {
        if (!musicPlaying) {
            audio.play().then(() => {
                musicPlaying = true;
                btn.classList.add('playing');
                // Removemos los listeners globales una vez que arranca
                document.removeEventListener('click', playMusic);
                document.removeEventListener('touchstart', playMusic);
                document.removeEventListener('scroll', playMusic);
            }).catch(e => console.log('Esperando interacción para reproducir...', e));
        }
    };

    // Intentar reproducir inmediatamente
    playMusic();

    // Fallback: Reproducir en la primera interacción (click, toque o scroll)
    document.addEventListener('click', playMusic, { once: true });
    document.addEventListener('touchstart', playMusic, { once: true });
    document.addEventListener('scroll', playMusic, { once: true });

    // Control manual (botón)
    btn.addEventListener('click', (e) => {
        e.stopPropagation(); // Evitar doble disparo con el listener del document
        if (musicPlaying) {
            audio.pause();
            btn.classList.remove('playing');
            musicPlaying = false;
        } else {
            audio.play();
            btn.classList.add('playing');
            musicPlaying = true;
        }
    });
}

// ==========================================
// NAVEGACIÓN
// ==========================================

function initNavigation() {
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const section = btn.dataset.section;
            document.getElementById(section).scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Active state
    window.addEventListener('scroll', () => {
        const sections = ['hero', 'letter', 'timeline', 'gallery', 'promises', 'finale'];
        let current = '';

        sections.forEach(id => {
            const section = document.getElementById(id);
            const rect = section.getBoundingClientRect();
            if (rect.top <= 100 && rect.bottom >= 100) {
                current = id;
            }
        });

        navBtns.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.section === current);
        });
    });
}

// ==========================================
// FUNCIONES
// ==========================================

function scrollToNext() {
    document.getElementById('letter').scrollIntoView({ behavior: 'smooth' });
}

function openModal(foto) {
    const modal = document.getElementById('imageModal');
    document.getElementById('modalImage').src = foto.src;
    document.getElementById('modalCaption').textContent = foto.caption;
    modal.classList.add('active');

    // Reset Zoom
    const img = document.getElementById('modalImage');
    img.style.transform = 'scale(1)';
}

// Swipe Support for Gallery
let touchStartX = 0;
let touchEndX = 0;

document.getElementById('imageModal').addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
});

document.getElementById('imageModal').addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    if (touchEndX < touchStartX - 50) {
        closeModal();
    }
    if (touchEndX > touchStartX + 50) {
        closeModal();
    }
}

function closeModal() {
    document.getElementById('imageModal').classList.remove('active');
}

function closeAnswerModal() {
    document.getElementById('answerModal').classList.remove('active');
}

// Promises Transition
function showRandomPromise() {
    const elem = document.getElementById('featuredPromise');
    elem.style.transform = 'translateX(-20px)';
    elem.style.opacity = '0';

    setTimeout(() => {
        let randomIndex;
        do {
            randomIndex = Math.floor(Math.random() * PROMESAS.length);
        } while (PROMESAS[randomIndex] === elem.textContent);

        elem.textContent = PROMESAS[randomIndex];
        elem.style.transform = 'translateX(20px)';

        requestAnimationFrame(() => {
            elem.style.transition = 'all 0.5s var(--ease-out-expo)';
            elem.style.transform = 'translateX(0)';
            elem.style.opacity = '1';
        });
    }, 300);
}

// Distance Stats Animation
function animateStats() {
    const stats = document.querySelectorAll('.stat-value');
    stats.forEach(stat => {
        const raw = stat.innerText.replace(/,/g, '');
        if (isNaN(raw)) return; // Skip non-numbers like infinity

        const target = parseInt(raw);
        let start = 0;
        const duration = 2000;
        const increment = target / (duration / 16);

        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                stat.innerText = target.toLocaleString();
                clearInterval(timer);
            } else {
                stat.innerText = Math.floor(start).toLocaleString();
            }
        }, 16);
    });
}

function handleAnswer(isYes) {
    const modal = document.getElementById('answerModal');
    const answerText = document.getElementById('answerText');

    if (isYes) {
        answerText.innerHTML = `
            <h2>¡Sabía que dirías que sí! 💕</h2>
            <p>Gracias por seguir eligiéndome cada día, mi amor. Gracias por creer en nosotros tanto como yo lo hago.</p>
            <p>Nuestro amor es la prueba viviente de que la distancia no es nada cuando dos corazones están verdaderamente conectados.</p>
            <p>Te amo, ${CONFIG.nombres.ella}. Hoy, mañana y siempre. 💖</p>
        `;
        launchConfetti();
    } else {
        answerText.innerHTML = `
            <h2>¿Estás segura? 🥺</h2>
            <p>Está bien, tomaré eso como un "sí, pero quiero pensarlo mejor" 😄</p>
            <p>De todas formas, mi respuesta siempre será amarte incondicionalmente, sin importar nada.</p>
            <p>Te amo, mi amor 💖</p>
        `;
    }

    modal.classList.add('active');
}

function downloadMemory() {
    const content = `
═══════════════════════════════════════════════════════
       FELIZ CUMPLEAÑOS ${CONFIG.nombres.ella.toUpperCase()} 🎂✨
═══════════════════════════════════════════════════════

De: ${CONFIG.nombres.tuyo}
Para: ${CONFIG.nombres.ella}
Desde: ${CONFIG.ubicaciones.tuya}
Hasta: ${CONFIG.ubicaciones.ella}

Fecha: ${new Date().toLocaleDateString('es-ES', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    })}

${CARTA.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ')}

═══════════════════════════════════════════════════════
                 NUESTRAS PROMESAS
═══════════════════════════════════════════════════════

${PROMESAS.map((p, i) => `${i + 1}. ${p}`).join('\n\n')}

═══════════════════════════════════════════════════════

Con todo mi amor eterno,
${CONFIG.nombres.tuyo} 💖

Guardado el ${new Date().toLocaleString('es-ES')}
    `;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Para_${CONFIG.nombres.ella}_${new Date().getFullYear()}.txt`;
    a.click();
    URL.revokeObjectURL(url);

    alert('💾 ¡Recuerdo guardado exitosamente! Este mensaje ahora está en tu dispositivo para siempre. 💖');
}

function launchConfetti() {
    const canvas = document.getElementById('confettiCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const colors = ['#FF6B9D', '#C44569', '#FFC3A0', '#4facfe', '#00f2fe', '#ffd140'];

    class Confetti {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = -20;
            this.size = 4 + Math.random() * 8;
            this.speedY = 3 + Math.random() * 5;
            this.speedX = (Math.random() - 0.5) * 4;
            this.color = colors[Math.floor(Math.random() * colors.length)];
            this.rotation = Math.random() * 360;
            this.rotationSpeed = (Math.random() - 0.5) * 15;
        }

        update() {
            this.y += this.speedY;
            this.x += this.speedX;
            this.rotation += this.rotationSpeed;
            this.speedY += 0.15;
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation * Math.PI / 180);
            ctx.fillStyle = this.color;
            ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
            ctx.restore();
        }
    }

    for (let i = 0; i < 300; i++) {
        setTimeout(() => particles.push(new Confetti()), i * 8);
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((p, index) => {
            p.update();
            p.draw();
            if (p.y > canvas.height) particles.splice(index, 1);
        });

        if (particles.length > 0) requestAnimationFrame(animate);
        else {
            canvas.width = 0;
            canvas.height = 0;
        }
    }

    animate();
}

// ==========================================
// EASTER EGG
// ==========================================

function initEasterEgg() {
    let typed = '';
    document.addEventListener('keydown', (e) => {
        typed += e.key.toLowerCase();
        if (typed.length > 6) typed = typed.slice(-6);

        if (typed === 'silvia') {
            const modal = document.getElementById('answerModal');
            const answerText = document.getElementById('answerText');
            answerText.innerHTML = `
                <h2>💖 ¡Mensaje Secreto Desbloqueado! 💖</h2>
                <p>Solo alguien tan especial como tú podría descubrir este mensaje oculto.</p>
                <p><strong>Aquí va una verdad:</strong> Pienso en ti más de 100 veces al día. Cada canción me recuerda a ti. Cada atardecer desearía verlo contigo.</p>
                <p>Eres mi persona favorita en todo el universo infinito.</p>
                <p>Te amo, ${CONFIG.nombres.ella}. Hoy, mañana y siempre. 💖✨</p>
            `;
            modal.classList.add('active');
            launchConfetti();
            typed = '';
        }
    });
}
