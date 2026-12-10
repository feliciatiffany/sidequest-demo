// Two small behaviours. Without JavaScript the page still reads top to bottom: every persona shows, and each story beat carries its own screen.

// "Who are you?" tabs (arrow keys move between them, as tabs should).
(function personas() {
  const tabs = [...document.querySelectorAll('.who__tab')];
  if (!tabs.length) return;
  function select(tab, focus) {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (e) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (step) { e.preventDefault(); select(tabs[(i + step + tabs.length) % tabs.length], true); }
      if (e.key === 'Home') { e.preventDefault(); select(tabs[0], true); }
      if (e.key === 'End') { e.preventDefault(); select(tabs[tabs.length - 1], true); }
    });
  });
})();

// The scrolly story: whichever beat crosses the middle of the screen sets the phone's screen, the clock and the dots.
(function story() {
  const beats = [...document.querySelectorAll('.beat')];
  const shots = [...document.querySelectorAll('.device--story img')];
  const dots = [...document.querySelectorAll('.story__dots li')];
  const clock = document.querySelector('[data-clock]');
  if (!beats.length || !shots.length || !('IntersectionObserver' in window)) return;
  let current = -1;
  function show(i) {
    if (i === current) return;
    current = i;
    beats.forEach((b, n) => b.classList.toggle('is-on', n === i));
    const shot = Number(beats[i].dataset.shot);
    shots.forEach((s, n) => s.classList.toggle('is-on', n === shot));
    dots.forEach((d, n) => d.classList.toggle('is-on', n <= i));
    clock.textContent = beats[i].dataset.clock;
  }
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => { if (e.isIntersecting) show(beats.indexOf(e.target)); }),
    { rootMargin: '-45% 0px -45% 0px' },
  );
  beats.forEach((b) => io.observe(b));
})();
