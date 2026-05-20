/* ============================================
   ROMANTIC LANDING PAGE – MAIN SCRIPT
============================================ */

document.addEventListener('DOMContentLoaded', () => {
  createParticles();
  createFallingPetals();
  initScrollObserver();
  initMusicToggle();
  initReplayButton();
  initParallaxGlow();
});

/* ============================================
   FLOATING PARTICLES
============================================ */
function createParticles() {
  const container = document.querySelector('.particles-container');
  if (!container) return;

  const count = window.innerWidth < 768 ? 18 : 35;

  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');

    const size = Math.random() * 5 + 2;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100 + 50}%`;

    const duration = Math.random() * 15 + 10;
    const delay = Math.random() * 12;
    particle.style.animationDuration = `${duration}s`;
    particle.style.animationDelay = `${delay}s`;

    container.appendChild(particle);
  }
}

/* ============================================
   FALLING PETALS
============================================ */
function createFallingPetals() {
  const container = document.querySelector('.petals-container');
  if (!container) return;

  const count = window.innerWidth < 768 ? 10 : 20;
  const colors = ['#f2c4c4', '#f5d5c8', '#e8a998', '#fae8e0', '#d4847c'];

  for (let i = 0; i < count; i++) {
    const petal = document.createElement('div');
    petal.classList.add('falling-petal');

    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = Math.random() * 12 + 12;
    const left = Math.random() * 100;
    const duration = Math.random() * 8 + 8;
    const delay = Math.random() * 15;

    petal.style.left = `${left}%`;
    petal.style.animationDuration = `${duration}s`;
    petal.style.animationDelay = `${delay}s`;
    petal.style.width = `${size}px`;
    petal.style.height = `${size * 1.2}px`;

    petal.innerHTML = `
      <svg viewBox="0 0 24 30" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 0C12 0 4 8 4 16C4 22 8 28 12 30C16 28 20 22 20 16C20 8 12 0 12 0Z"
              fill="${color}" opacity="0.7"/>
      </svg>
    `;

    container.appendChild(petal);
  }
}

/* ============================================
   SCROLL OBSERVER – INTERSECTION API
============================================ */
function initScrollObserver() {
  const petalsContainer = document.querySelector('.petals-container');

  // Options for story cards
  const cardOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -60px 0px'
  };

  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, cardOptions);

  // Observe story cards
  document.querySelectorAll('[data-reveal]').forEach(el => {
    cardObserver.observe(el);
  });

  // Photo wrapper & final elements
  const finalOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -60px 0px'
  };

  const finalObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, finalOptions);

  document.querySelectorAll('.replay-btn').forEach(el => {
    finalObserver.observe(el);
  });

  // Activate petals on scroll past hero
  let petalsActivated = false;
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const heroHeight = document.querySelector('.hero')?.offsetHeight || 0;

    if (scrollY > heroHeight * 0.5 && !petalsActivated) {
      petalsActivated = true;
      petalsContainer?.classList.add('active');
    }

    // Hide scroll indicator when scrolling
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
      scrollIndicator.style.opacity = Math.max(0, 1 - scrollY / 200);
    }
  }, { passive: true });
}

/* ============================================
   PARALLAX GLOW EFFECT ON STORY SECTIONS
============================================ */
function initParallaxGlow() {
  const sections = document.querySelectorAll('.story-section');

  window.addEventListener('scroll', () => {
    const windowHeight = window.innerHeight;

    sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      const progress = 1 - (rect.top / windowHeight);
      const glowY = Math.max(20, Math.min(80, progress * 60 + 20));
      section.style.setProperty('--glow-y', `${glowY}%`);
    });
  }, { passive: true });
}

/* ============================================
   MUSIC TOGGLE
============================================ */
function initMusicToggle() {
  const btn = document.getElementById('music-toggle');
  const audio = document.getElementById('bg-music');
  if (!btn || !audio) return;

  let isPlaying = false;

  // Set volume
  audio.volume = 0.3;

  btn.addEventListener('click', () => {
    if (isPlaying) {
      audio.pause();
      btn.classList.add('muted');
      isPlaying = false;
    } else {
      audio.play().then(() => {
        btn.classList.remove('muted');
        isPlaying = true;
      }).catch(() => {
        // autoplay blocked – stay muted state
      });
    }
  });

  // Try auto-play on first user interaction
  const autoplayOnInteraction = () => {
    if (!isPlaying) {
      audio.play().then(() => {
        btn.classList.remove('muted');
        isPlaying = true;
      }).catch(() => {});
    }
    document.removeEventListener('click', autoplayOnInteraction);
    document.removeEventListener('scroll', autoplayOnInteraction);
    document.removeEventListener('touchstart', autoplayOnInteraction);
  };

  document.addEventListener('click', autoplayOnInteraction, { once: false });
  document.addEventListener('scroll', autoplayOnInteraction, { once: false });
  document.addEventListener('touchstart', autoplayOnInteraction, { once: false });
}

/* ============================================
   REPLAY BUTTON
============================================ */
function initReplayButton() {
  const btn = document.getElementById('replay-btn');
  if (!btn) return;

  btn.addEventListener('click', () => {
    // Reset all story card visibility for replay
    document.querySelectorAll('[data-reveal], .replay-btn').forEach(el => {
      el.classList.remove('visible');
    });

    // Smooth scroll to top
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });

    // Re-observe after scrolling to top
    setTimeout(() => {
      initScrollObserver();
    }, 1500);
  });
}
