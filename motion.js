import { animate, stagger } from "framer-motion";

const reduced = matchMedia("(prefers-reduced-motion: reduce)");
document.documentElement.dataset.motion = reduced.matches ? "reduced" : "enabled";
if (!reduced.matches) {
  const items = document.querySelectorAll(".hero > div, figure, .card, .job-body, .about, .awards li");
  if (items.length) animate(Array.from(items), {opacity:[0.2,1], y:[14,0]},
    {duration:0.38, delay:stagger(0.055), ease:"easeOut"});
  window.addEventListener("projectopen",()=>{
    animate(document.querySelector("dialog"), {opacity:[0.4,1], scale:[0.97,1]}, {duration:0.18});
  });
}
