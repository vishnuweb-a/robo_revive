// Initialize Lenis for buttery smooth scrolling
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Canvas Frame Sequence Logic
const canvas = document.getElementById('hero-canvas');
const context = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const frameCount = 95;
const currentFrame = (index) => (
  `ezgif-frame-${(index + 1).toString().padStart(3, '0')}.jpg`
);

const images = [];
const airbnb = {
  frame: 0
};

const progressBar = document.getElementById('progress-bar');
const loader = document.getElementById('loader');
const mainContent = document.getElementById('main-content');

let loadedCount = 0;
for (let i = 0; i < frameCount; i++) {
  const img = new Image();
  img.onload = () => {
    loadedCount++;
    const progress = (loadedCount / frameCount) * 100;
    progressBar.style.width = progress + '%';

    if (loadedCount === frameCount) {
      setTimeout(() => {
        loader.style.opacity = '0';
        mainContent.style.opacity = '1';
        setTimeout(() => {
          loader.style.display = 'none';
          initAnimations();
        }, 1000);
      }, 500);
    }
  };
  img.src = currentFrame(i);
  images.push(img);
}

function initAnimations() {
  gsap.to(airbnb, {
    frame: frameCount - 1,
    snap: "frame",
    ease: "none",
    scrollTrigger: {
      trigger: "main",
      start: "top top",
      end: "bottom bottom",
      scrub: 0.5,
    },
    onUpdate: render
  });
  render();
}

function render() {
  context.clearRect(0, 0, canvas.width, canvas.height);
  const img = images[airbnb.frame];

  // Cover logic (similar to background-size: cover)
  const canvasAspect = canvas.width / canvas.height;
  const imgAspect = img.width / img.height;
  let drawWidth, drawHeight, offsetX, offsetY;

  if (canvasAspect > imgAspect) {
    drawWidth = canvas.width;
    drawHeight = canvas.width / imgAspect;
    offsetX = 0;
    offsetY = (canvas.height - drawHeight) / 2 + 40; // Shift down by 40px
  } else {
    drawWidth = canvas.height * imgAspect;
    drawHeight = canvas.height;
    offsetX = (canvas.width - drawWidth) / 2;
    offsetY = 40; // Shift down by 40px
  }

  context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
}

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  render();
});

// Text Animations
gsap.to("#hero-title", {
  opacity: 1,
  y: -20,
  duration: 1.5,
  ease: "power4.out",
  delay: 0.5
});

gsap.to("#hero-subtitle", {
  opacity: 1,
  y: -10,
  duration: 1.5,
  ease: "power4.out",
  delay: 0.8
});

// Section Reveal Animations
const sections = document.querySelectorAll('section');
sections.forEach(section => {
  gsap.from(section.querySelectorAll('h3, p, div'), {
    opacity: 0,
    y: 50,
    duration: 1,
    stagger: 0.2,
    scrollTrigger: {
      trigger: section,
      start: "top 80%",
      toggleActions: "play none none reverse"
    }
  });
});
