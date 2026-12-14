(() => {
  // Smooth in-page navigation with native browser scrolling.
  document.querySelectorAll('a[href^="#"]').forEach(link=>{
    link.addEventListener('click',event=>{
      const target=document.querySelector(link.getAttribute('href'));
      if(target){event.preventDefault();target.scrollIntoView({behavior:'smooth',block:'start'});}
    });
  });
})();
