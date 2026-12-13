(() => {
  const $ = sel => document.querySelector(sel);
  const icons = {
    moon:'M20.7 14A9 9 0 0 1 10 3.3 9 9 0 1 0 20.7 14Z',
    sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
    headset:'M3 15v-4a9 9 0 0 1 18 0v5c0 3-2 5-6 5h-3M5 11h1q1 0 1 1v5H5q-2 0-2-2v-2q0-2 2-2ZM19 11h-2v6h2q2 0 2-2v-2q0-2-2-2Z',
    menu:'M3 7h18M3 16h18', x:'M6 6l12 12M6 18 18 6',
    up:'M5 19 18 6M6 6h12v12', down:'M12 3v17m-7-7 7 7 7-7',
    right:'M3 12h17m-7-7 7 7-7 7', left:'M21 12H4m7-7-7 7 7 7',
    bili:'M9 6 6 3m9 3 3-3M5 6h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V9a3 3 0 0 1 3-3ZM8 12v2m8-2v2',
    search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
    copy:'M9 9h12v12H9zM15 5V3H3v12h2', check:'m4 12 5 5L20 6',
    heart:'M12 21 3.6 12.6C-2 6.9 6 .1 12 6c6-5.9 14 1 8.4 6.6Z',
    game:'M4 20c-4-.5-2-8 0-12q1-3 5-2l3 .5 3-.5q4-1 5 2c2 4 4 11.5 0 12q-2 0-5-4H9q-3 4-5 4ZM6 11h4m-2-2v4m7-1 .01 0M18 10h.01',
    code:'M7 6 1.5 12 7 18M17 6l5.5 6-5.5 6m-3-15-4 18',
    folder:'M2 18V6a2 2 0 0 1 2-2h6l2 3h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2Z',
    cube:'M12 2 2.5 7v10l9.5 5 9.5-5V7ZM2.5 7l9.5 5 9.5-5M12 12v10',
    music:'M9 17V5l12-2v12M9 9l12-2M9 17a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0ZM21 15a3.5 3 0 1 1-7 0 3.5 3 0 1 1 7 0Z',
    spark:'m10 4 2.5 7L20 14l-7.5 2.5L10 23l-2.5-6.5L1 14l6.5-3ZM19 1v6m-3-3h6',
    download:'M12 2v13m-5-5 5 5 5-5M3 15v5h18v-5',
    lock:'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3m-4 5v2',
    chat:'M21 11a9 8 0 0 1-9 8q-2.5 0-4-.7L3 21l1.2-5.5A9 8 0 1 1 21 11Zm-13 0h.01m4 0h.01m4 0h.01',
    gift:'M3 9h18v4H3zM5 13v8h14v-8M12 9v12m0-12c-8 0-8-6-4-6q3 0 4 6Zm0 0c8 0 8-6 4-6q-3 0-4 6Z',
    monitor:'M2 4h20v13H2zM8 21h8m-4-4v4',
    video:'M3 6h12v12H3zM15 10l6-3v10l-6-3',
    expand:'M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6'
  };
  function draw(node,name) {
    node.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[name]+'"/></svg>';
  }
  document.querySelectorAll('[data-icon]').forEach(n=>draw(n,n.dataset.icon));
  const root = document.documentElement;
  const theme = $('.theme');
  function syncTheme() {
    const dark = root.dataset.theme === 'night';
    document.querySelector('meta[name="theme-color"]').content=dark?'#12222a':'#fcfdf8';
    if (!theme) return;
    draw(theme.firstElementChild, dark?'sun':'moon');
    theme.title=dark?'切换到白天':'切换到夜晚';
    theme.setAttribute('aria-label',theme.title);
  }
  syncTheme();
  theme?.addEventListener('click',()=>{
    root.dataset.theme=root.dataset.theme==='night'?'day':'night';
    try { localStorage.setItem('flavor-palette',root.dataset.theme) } catch {}
    syncTheme();
  });
  const menu=$('.menu');
  if(menu) {
    function toggle(open) {
      menu.setAttribute('aria-expanded',String(open));
      menu.setAttribute('aria-label',open?'关闭导航':'打开导航');
      draw(menu.firstElementChild,open?'x':'menu');
      $('.mast').classList.toggle('expanded',open);
    }
    menu.onclick=()=>toggle(menu.getAttribute('aria-expanded')!=='true');
    document.addEventListener('keydown',e=>{
      if(e.key==='Escape' && $('.expanded')) { toggle(false); menu.focus() }
    });
    for(const type of ['click','focusin']) document.addEventListener(type,e=>{
      if($('.expanded') && !e.composedPath().some(el=>el===menu || el.id==='links')) toggle(false);
    });
  }
  window.addEventListener('keydown',()=>root.classList.add('keyboard'),true);
  window.addEventListener('pointerdown',()=>root.classList.remove('keyboard'),true);
  // Only introduce offscreen artwork. Search results and controls stay put.
  if ('IntersectionObserver' in window && Element.prototype.animate) {
    const reduce=matchMedia('(prefers-reduced-motion: reduce)');
    const easing=getComputedStyle(root).getPropertyValue('--ease').trim();
    const active=new Set();
    function finishEntrances(){
      for(const effect of active) effect.cancel();
      active.clear();
    }
    reduce.addEventListener('change',finishEntrances);
    document.addEventListener('keydown',finishEntrances,true);
    function enter(el,from,delay){
      const effect=el.animate([from,{transform:'none',opacity:1}],
        {duration:300,easing,delay,fill:'backwards'});
      active.add(effect);
      effect.oncancel=effect.onfinish=()=>active.delete(effect);
    }
    const observer=new IntersectionObserver(entries=>{
      let delay=0;
      for(const entry of entries){
        if(!entry.isIntersecting) continue;
        const el=entry.target;
        observer.unobserve(el);
        if(reduce.matches || root.classList.contains('keyboard') ||
           entry.boundingClientRect.top<innerHeight*.65 || el.matches(':focus-within,:target')) continue;
        enter(el,{opacity:.35,transform:'translateY(12px)'},delay);
        if(el.querySelector('.prize')) el.classList.add('has-arrived');
        delay=Math.min(100,delay+50);
      }
    });
    document.querySelectorAll('[data-arrive],.mods > div').forEach(el=>observer.observe(el));
  }
  document.querySelectorAll('[data-open]').forEach(button=>{
    button.addEventListener('click',()=>{
      const dialog=document.getElementById(button.dataset.open);
      if (!dialog.open) dialog.showModal();
    });
  });
  for(const d of document.querySelectorAll('dialog')) {
    d.querySelector('[data-close]').onclick=()=>d.close();
    d.addEventListener('click',e=>{ if(e.target===d) d.close() });
  }
  document.querySelectorAll('[data-copy]').forEach(button=> {
    let timer;
    button.addEventListener('click',async()=>{
      const out=button.parentElement.querySelector('[role=status]');
      clearTimeout(timer);
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        out.textContent='已复制';
      } catch {
        const source = button.parentElement.querySelector('code');
        const range=document.createRange();
        range.selectNodeContents(source);
        const selection=window.getSelection();
        selection.removeAllRanges();selection.addRange(range);
        out.textContent='请手动复制选中的内容';
      }
      timer=setTimeout(()=>out.textContent='',2600);
    });
  });
})();
