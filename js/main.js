(() => {
  const loader = document.getElementById('loader');
  const progress = document.getElementById('progressBar');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  window.addEventListener('load', () => {
    setTimeout(() => loader.classList.add('is-hidden'), 650);
    if (window.gsap && !reducedMotion) {
      gsap.to('.hero .reveal', {opacity:1,y:0,duration:1,stagger:.13,ease:'power3.out',delay:.35});
    } else {
      document.querySelectorAll('.hero .reveal').forEach(el => {el.style.opacity=1;el.style.transform='none';});
    }
  });

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const elements = entry.target.querySelectorAll('.reveal');
      if (window.gsap && !reducedMotion) {
        gsap.to(elements,{opacity:1,y:0,duration:.9,stagger:.12,ease:'power3.out',overwrite:true});
      } else {
        elements.forEach(el=>{el.style.opacity=1;el.style.transform='none';});
      }
      revealObserver.unobserve(entry.target);
    });
  }, {threshold:.18});
  document.querySelectorAll('.scene:not(.hero)').forEach(scene=>revealObserver.observe(scene));

  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    progress.style.width = pct + '%';
  };
  window.addEventListener('scroll', updateProgress, {passive:true});
  updateProgress();

  // Ambient petals: intentionally restrained for mobile performance.
  const layer = document.getElementById('petalLayer');
  const count = window.innerWidth < 600 ? 8 : 15;
  for (let i=0;i<count;i++) {
    const petal=document.createElement('i');
    petal.className='petal';
    petal.style.left=(Math.random()*100)+'%';
    petal.style.animationDuration=(12+Math.random()*14)+'s';
    petal.style.animationDelay=(-Math.random()*20)+'s';
    petal.style.opacity=(.18+Math.random()*.3).toString();
    layer.appendChild(petal);
  }
})();
