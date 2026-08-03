// Typewriter Effect

const texts = [
  " SOC Analyst",
  " AppSec Engineer",
  " Cloud Security Engineer",
  " Front-end Developer",
  " Game Developer"
];

const el = document.getElementById("typewriter");

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const TYPE_SPEED   = 70;
const DELETE_SPEED = 40;
const PAUSE_AFTER_TYPE   = 1800;
const PAUSE_AFTER_DELETE = 400;

function type() {
  const current = texts[textIndex];

  if (!isDeleting) {
    charIndex++;
    el.textContent = current.slice(0, charIndex);

    if (charIndex === current.length) {
      isDeleting = true;
      setTimeout(type, PAUSE_AFTER_TYPE);
      return;
    }

    setTimeout(type, TYPE_SPEED);

  } else {
    charIndex--;
    el.textContent = current.slice(0, charIndex);

    if (charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      setTimeout(type, PAUSE_AFTER_DELETE);
      return;
    }

    setTimeout(type, DELETE_SPEED);
  }
}
type();

// Custom Cursor

const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');

let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
});

function animRing() {
  rx += (mx - rx) * 0.05;
  ry += (my - ry) * 0.05;
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
  requestAnimationFrame(animRing);
}
animRing();

document.querySelectorAll('a, button, .PrimaryBtn, .SecondaryBtn').forEach(el => {
  el.addEventListener('mouseenter', () => {
    ring.style.transform = 'translate(-50%,-50%) scale(1.4)';
    ring.style.borderColor = 'rgba(0,255,157,0.8)';
  });
  el.addEventListener('mouseleave', () => {
    ring.style.transform = 'translate(-50%,-50%) scale(1)';
    ring.style.borderColor = 'rgba(0,255,157,0.5)';
  });
});