(() => {
  const nav = document.getElementById('contentsNav');
  const links = [...document.querySelectorAll('.nav-link')];
  const search = document.getElementById('searchInput');
  const noResults = document.getElementById('noResults');
  const sidebar = document.getElementById('sidebar');
  const menuToggle = document.getElementById('menuToggle');
  const backTop = document.getElementById('backTop');
  const currentFile = location.pathname.split('/').pop() || 'index.html';
  links.forEach(link => {
    const targetFile = (link.getAttribute('href') || '').split('#')[0];
    if (targetFile === currentFile && !link.classList.contains('active')) link.classList.add('active');
    link.addEventListener('click', () => sidebar.classList.remove('open'));
  });
  if (search) {
    search.addEventListener('input', () => {
      const query = search.value.trim().toLowerCase(); let matches = 0;
      links.forEach(link => {
        const targetFile = (link.getAttribute('href') || '').split('#')[0];
        const targetId = (link.getAttribute('href') || '').split('#')[1];
        const section = targetFile === currentFile && targetId ? document.getElementById(targetId) : null;
        const hit = !query || `${link.textContent} ${section?.innerText || ''}`.toLowerCase().includes(query);
        link.hidden = !hit; if (hit) matches++;
      });
      document.querySelectorAll('.nav-group').forEach(group => {
        let next=group.nextElementSibling, any=false;
        while(next && !next.classList.contains('nav-group')) { if(next.classList.contains('nav-link') && !next.hidden) any=true; next=next.nextElementSibling; }
        group.hidden=!any;
      });
      if (noResults) noResults.hidden = !query || matches > 0;
    });
  }
  document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); search?.focus(); }
    if (event.key === 'Escape') { if(search){search.value='';search.dispatchEvent(new Event('input'));search.blur();} sidebar?.classList.remove('open'); }
  });
  document.querySelectorAll('[data-tab]').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('[data-tab]').forEach(tab => tab.classList.toggle('active', tab === button));
    document.querySelectorAll('.tab-panel').forEach(panel => panel.classList.toggle('active', panel.id === `tab-${button.dataset.tab}`));
  }));
  document.querySelectorAll('pre').forEach(pre => {
    const button=document.createElement('button'); button.className='copy-code'; button.type='button'; button.textContent='COPY';
    button.addEventListener('click', async () => { const code=pre.querySelector('code')?.innerText || pre.innerText; try{await navigator.clipboard.writeText(code);button.textContent='COPIED';}catch{button.textContent='SELECT CODE';} setTimeout(()=>button.textContent='COPY',1500); }); pre.appendChild(button);
  });
  document.getElementById('themeToggle')?.remove();
  menuToggle?.addEventListener('click',()=>sidebar?.classList.toggle('open'));
  window.addEventListener('scroll',()=>backTop?.classList.toggle('visible',window.scrollY>500),{passive:true});
  backTop?.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
})();
