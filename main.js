// CAD-style crosshair that follows a mouse or pen across the hero.
(function () {
  const hero = document.querySelector(".hero");
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  if (!hero || !finePointer.matches) return;

  const x = hero.querySelector(".crosshair-x");
  const y = hero.querySelector(".crosshair-y");
  const readout = hero.querySelector(".crosshair-readout");
  const GRID = 24; // matches the minor grid in styles.css
  let frame = null;

  function place(e) {
    const rect = hero.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    if (frame) cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      x.style.transform = `translateY(${py}px)`;
      y.style.transform = `translateX(${px}px)`;

      // Keep the readout on screen near the right and bottom edges.
      const flipX = px > rect.width - 140;
      const flipY = py > rect.height - 40;
      const rx = flipX ? px - 12 : px + 12;
      const ry = flipY ? py - 12 : py + 12;
      readout.style.transform =
        `translate(${rx}px, ${ry}px) translate(${flipX ? "-100%" : "0"}, ${flipY ? "-100%" : "0"})`;
      readout.textContent =
        `x ${(px / GRID).toFixed(1)}  y ${(py / GRID).toFixed(1)}`;
    });
  }

  hero.addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    hero.classList.add("is-tracking");
    place(e);
  });

  hero.addEventListener("pointerleave", () => {
    hero.classList.remove("is-tracking");
  });
})();

// Keep the footer year current.
document.getElementById("year").textContent = new Date().getFullYear();
