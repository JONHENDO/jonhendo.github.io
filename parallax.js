// Find everything in the HTML that has a data-speed.
const layers = document.querySelectorAll("[data-speed]");

// Some people get motion sick, so check their computer's setting.
const lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function moveLayers() {
  if (lessMotion.matches) return;

  for (const layer of layers) {
    // How far has this layer's section scrolled past the top of the screen?
    const scrolled = -layer.parentElement.getBoundingClientRect().top;

    // Push the layer back down by part of that distance, so it seems to
    // scroll more slowly than the page. That's what makes it look far away.
    const distance = Math.round(scrolled * layer.dataset.speed);
    layer.style.transform = `translateY(${distance}px)`;
  }
}

// Move the layers whenever the page scrolls or changes size, and once at the start.
window.addEventListener("scroll", moveLayers, { passive: true });
window.addEventListener("resize", moveLayers);
moveLayers();
