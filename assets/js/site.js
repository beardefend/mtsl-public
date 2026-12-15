{
  // mobile menu
  const menu = document.getElementById('menu'), nav = document.getElementById('nav');
  if (menu && nav) menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', open);
  });

  // hero slider: native scroll-snap, dots, arrows, keys, autoplay
  const track = document.getElementById('slides');
  if (track) {
    const slides = [...track.children];
    const dots = [...document.querySelectorAll('.hctl .dot')];
    let cur = 0, timer = null;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const go = i => {
      cur = (i + slides.length) % slides.length;
      track.scrollTo({ left: slides[cur].offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
    };
    const mark = () => dots.forEach((d, i) => d.setAttribute('aria-current', i === cur));
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting && en.intersectionRatio > .6) { cur = slides.indexOf(en.target); mark(); }
    }), { root: track, threshold: [.6] });
    slides.forEach(s => io.observe(s));
    dots.forEach((d, i) => d.addEventListener('click', () => { go(i); restart(); }));
    document.getElementById('prev').addEventListener('click', () => { go(cur - 1); restart(); });
    document.getElementById('next').addEventListener('click', () => { go(cur + 1); restart(); });
    track.addEventListener('keydown', ev => {
      if (ev.key === 'ArrowRight') { ev.preventDefault(); go(cur + 1); restart(); }
      if (ev.key === 'ArrowLeft') { ev.preventDefault(); go(cur - 1); restart(); }
    });
    const start = () => { if (!reduce) timer = setInterval(() => go(cur + 1), 6500); };
    const stop = () => { clearInterval(timer); timer = null; };
    const restart = () => { stop(); start(); };
    const hero = track.closest('.hero');
    hero.addEventListener('mouseenter', stop);
    hero.addEventListener('mouseleave', start);
    hero.addEventListener('focusin', stop);
    mark(); start();
  }
}
