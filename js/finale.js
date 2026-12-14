(() => {
  document.getElementById('replayButton').addEventListener('click',()=>{
    const envelope=document.getElementById('envelope');
    const gift=document.getElementById('giftButton');
    envelope.classList.remove('is-open');
    envelope.removeAttribute('data-opened');
    envelope.setAttribute('aria-expanded','false');
    gift.classList.remove('is-open');
    gift.removeAttribute('data-opened');
    gift.setAttribute('aria-expanded','false');
    document.getElementById('giftReveal').classList.remove('is-visible');
    document.getElementById('giftHint').textContent='TAP THE GIFT TO OPEN';
    window.scrollTo({top:0,behavior:'smooth'});
  });
})();
