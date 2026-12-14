(() => {
  document.addEventListener('click',event=>{
    const button=event.target.closest('#giftButton');
    if(!button || button.dataset.opened === 'true') return;
    button.dataset.opened='true';
    button.classList.add('is-open');
    button.setAttribute('aria-expanded','true');
    document.getElementById('giftHint').textContent='A LITTLE SURPRISE, JUST FOR YOU';
    setTimeout(()=>document.getElementById('giftReveal').classList.add('is-visible'),650);
    if(window.gsap) gsap.fromTo('.gift-reveal__heart',{scale:.3,opacity:0,rotation:-20},{scale:1,opacity:1,rotation:0,duration:1,ease:'elastic.out(1,.55)',delay:.65});
  });
})();
