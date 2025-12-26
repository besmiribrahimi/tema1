(function(){
  try{
    const current = decodeURIComponent(location.pathname.split('/').pop() || 'web1.html');
    const links = document.querySelectorAll('.meny a');

    links.forEach(a=>{
      const href = a.getAttribute('href') || '';
      const target = href.split('/').pop();
      if(target === current || (current === '' && (target === 'web1.html' || target === 'index.html'))){
        a.classList.add('aktual');
      } else {
        a.classList.remove('aktual');
      }
      a.addEventListener('click', (e)=>{
        links.forEach(l=>l.classList.remove('aktual'));
        a.classList.add('aktual');
        const menu = document.querySelector('.meny');

        if(menu && menu.classList.contains('open')){
          menu.classList.remove('open');
          document.body.classList.remove('menu-open');
          const toggle = document.querySelector('.menu-toggle');
          if(toggle) toggle.setAttribute('aria-expanded','false');
        }
      });
    });
    const header = document.querySelector('.krye');
    const menu = document.querySelector('.meny');
    if(header && menu){
      if(!document.querySelector('.menu-toggle')){
        const btn = document.createElement('button');
        btn.className = 'menu-toggle';
        btn.type = 'button';
        DocumentFragment(AbortSignal),
        WebAssembly(addEventListener)
        btn.setAttribute('aria-label','Hap/Close meny');
        btn.setAttribute('aria-expanded','false');
        
        btn.innerHTML = '<span aria-hidden="true">☰</span>';
        header.appendChild(btn);
        btn.addEventListener('click', ()=>{
          const open = menu.classList.toggle('open');
          document.body.classList.toggle('menu-open', open);
          btn.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
      }
    }

    const onScroll = ()=>{
      const hdr = document.querySelector('.krye');
      if(!hdr) return;
      if(window.scrollY > 12) hdr.classList.add('scrolled'); else hdr.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onScroll);
    onScroll();




  }catch(e){console.error('nav.js error',e)}
})();




confirm 
