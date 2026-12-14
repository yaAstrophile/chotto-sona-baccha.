(() => {
  const openEnvelope = () => {
    const envelope = document.getElementById('envelope');
    if (!envelope || envelope.dataset.opened === 'true') return;
    envelope.dataset.opened = 'true';
    envelope.classList.add('is-open');
    envelope.setAttribute('aria-expanded','true');
    if (window.gsap) gsap.to('.hero__title, .hero__copy, #openPrompt',{opacity:0,y:-15,duration:.45,stagger:.06});
    setTimeout(()=>document.getElementById('birthday').scrollIntoView({behavior:'smooth'}),1050);
  };
  document.addEventListener('click',event=>{
    if (event.target.closest('#envelope, #openPrompt')) openEnvelope();
  });
})();
