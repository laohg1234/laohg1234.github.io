(() => {
  const $ = sel=>document.querySelector(sel);
  const greetings = ['Hallo!','Hello!','你好！','Ciao!','Hola!','Hej!','嗨！','Olá!','Bonjour!','안녕!','やあ！'];
  $('#greeting').textContent = greetings[Math.floor(Math.random()*greetings.length)];
  const gallery=[
    ['avatar-lahg.jpg','黄瓜 LaHG'],
    ['assets/about/command-tool.png','命令工具'],
    ['assets/about/craft-whitelist.png','合成白名单'],
    ['assets/about/invisibility-glow.png','完全隐身 & 发光效果']
  ];
  let slide=0;
  function show(step){
    slide=(slide+step+gallery.length)%gallery.length;
    const [url,label]=gallery[slide];
    for(const photo of [$('#photo'),$('#bigPhoto')]){
      photo.src='./'+url;
      photo.alt=label;
    }
    $('#photoView-title').textContent=label;
  }
  $('.pad').onclick=$('#next').onclick=()=>show(1);
  $('#padB').onclick=$('#prev').onclick=()=>show(-1);
  const input=$('#projectSearch'), buttons=[...document.querySelectorAll('[data-filter]')];
  let filter='all';
  function search(){
    const query=input.value.toLowerCase().trim();
    let count=0;
    for(const entry of document.querySelectorAll('.item')){
      const searchText = (entry.textContent+' '+entry.getAttribute('href')).toLowerCase();
      entry.hidden=!(filter==='all'||entry.dataset.category===filter)||!searchText.includes(query);
      if(!entry.hidden) count++;
    }
    $('#projectCount').textContent=count+' 个项目';
    $('.empty').hidden=count>0;
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(filter===b.dataset.filter)));
  }
  buttons.forEach(b=>b.onclick=()=>{filter=b.dataset.filter;search()});
  input.oninput=search;
  $('#reset').onclick=()=>{filter='all';input.value='';search();input.focus()};
  search();
  $('#versionButton').onclick=async e=>{
    const button=e.currentTarget,output=$('#versionValue');
    if(location.protocol==='file:'){
      location.href='./version.json';
      return;
    }
    button.disabled=true;
    const wait=setTimeout(()=>output.textContent='查询中…',350);
    try {
      const r=await fetch('./version.json',{cache:'no-store'});
      const data=await r.json();
      if(!r.ok||!data.version) throw Error();
      output.textContent=data.version;
    } catch { output.textContent='没查到版本，请重试' }
    finally {clearTimeout(wait);button.disabled=false}
  };
})();
