import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
// smooth parallax controller
let target = 0;
let current = 0;

window.addEventListener("scroll", () => {
  target = window.scrollY;
});

function smoothParallax() {
  const hero = document.querySelector(".parallax");
  if (hero) {
    current += (target - current) * 0.08; // smoothness (lower = smoother)
    hero.style.transform = `translateY(${current * 0.35}px)`;
    hero.style.opacity = 1 - current / 600;
  }

  requestAnimationFrame(smoothParallax);
}

smoothParallax();
