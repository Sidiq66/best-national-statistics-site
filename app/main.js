// AngkaNusa router — hash routes, no framework, no network.
// Every route renders its page, then draws its charts once the canvas is in the DOM.

import { ROUTES } from "./views.js";

const view = document.getElementById("view");
const links = [...document.querySelectorAll(".nav a")];

function currentRoute() {
  const hash = window.location.hash || "#/";
  const path = hash.slice(1) || "/";
  return ROUTES[path] ? path : "/";
}

function render() {
  const path = currentRoute();
  const [viewFn, draw] = ROUTES[path];
  // The route table holds the view function itself — call it to get the page HTML.
  view.innerHTML = viewFn();
  links.forEach((a) => a.classList.toggle("active", a.dataset.route === path));
  // Charts need layout first: draw on the next frame so canvas.clientWidth is real.
  requestAnimationFrame(() => {
    draw();
    document.title = "AngkaNusa — Statistik Indonesia" +
      (path === "/" ? "" : " — " + path.slice(1).replace(/^\w/, (c) => c.toUpperCase()));
  });
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);

// A resize re-draws the charts at the new width (debounced).
let resizeTimer = null;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    const [, draw] = ROUTES[currentRoute()];
    draw();
  }, 150);
});

render();

