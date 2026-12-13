// Pixel scenery. Each depth is painted once per size or palette change.
(() => {
  const stage = document.querySelector('.meadow');
  if (!stage) return;
  const layers = ['sky','ridge','hills','grass'].map(name => {
    const canvas = document.createElement('canvas');
    canvas.className = name;
    stage.append(canvas);
    return canvas.getContext('2d');
  });
  const day = ['#ffffff','#def5ee','#caeee1','#abe1d3','#92d7bf','#70c6a9','#50ae87','#308863','#1e7153','#225c43','#39904e','#63b94e','#a6dc52','#dbef6c','#fffbee','#ffce46'];
  const night = ['#bacbfa','#49567c','#36496b','#2d4265','#2a4359','#23515c','#1d4953','#163843','#102c36','#0a252b','#185052','#278774','#50b77f','#a0e697','#e3ffff','#ffcf4d'];
  let previous = '';
  function paint() {
    const box = stage.getBoundingClientRect();
    const dark = document.documentElement.dataset.theme === 'night';
    const scale = Math.max(2, Math.round(Math.min(4, box.width/430)));
    const W = Math.ceil(box.width/scale), H = Math.ceil(box.height/scale);
    const signature = [W,H,dark].join(':');
    if (!W || !H || previous === signature) return;
    previous = signature;
    const c = dark ? night : day;
    const compact = W/H < 1.36;
    const rise = Math.min(H,210);
    let ctx,seed;
    function random() { seed = (Math.imul(seed,1664525)+1013904223)>>>0; return seed/4294967296 }
    const pick = (n) => Math.floor(random()*n);
    function start(layer, initialSeed) {
      ctx = layers[layer];
      ctx.canvas.width = W; ctx.canvas.height = H;
      seed = initialSeed;
    }
    function rect(x,y,w,h,t) {
      ctx.fillStyle = c[t] || t; ctx.fillRect(Math.floor(x),Math.floor(y),Math.ceil(w),Math.ceil(h));
    }
    function oval(x,y,rx,ry,t) {
      for(let j=-ry+1;j<ry;j++) {
        const d = Math.round(rx*Math.sqrt(1-j*j/(ry*ry)));
        rect(x-d,y+j,2*d+1,1,t);
      }
    }
    function cloud(x,y,r) {
      const blocks = [[-.65,.26],[-.35,.47],[.04,.63],[.42,.39],[.7,.22]];
      for (const [pos,size] of blocks) {
        const a = Math.round(r*size);
        oval(x+r*pos,y-a*.48,a,Math.ceil(a*.67),dark?2:0);
      }
      rect(x-r,y-2,2*r,3,dark?2:0);
      rect(x-r*.85,y+1,1.58*r,1,dark?3:1);
      rect(x-r*1.25,y+3,r*.6,1,dark?2:0);
      rect(x+r*.86,y-2,r*.46,2,dark?2:0);
    }
    start(0,193612);
    if (dark) for(let j=0;j<W*.45;j++) {
      const x=pick(W), y=pick(H);
      rect(x,y,1,1,random()>.6?0:1);
      if(random()<.08){ rect(x-1,y,3,1,0); rect(x,y-1,1,3,0) }
    }
    ctx.globalAlpha=dark?.66:.84;
    for(const [x,y,size] of [[-.006,.31,29],[.09,.14,15],[.456,.2,25],[.572,.53,15],[.849,.16,18],[.975,.37,38],[.34,.57,9]]) {
      cloud(x*W,H*y,Math.round(size*(compact?.55:1)));
    }
    ctx.globalAlpha=1;
    function bird(x,y) {
      rect(x-3,y-1,2,1,7);rect(x-1,y,1,1,7);rect(x,y+1,1,1,7);rect(x+1,y,1,1,7);rect(x+2,y-1,2,1,7);
    }
    if (!compact) {
      bird(.525*W,.34*H);bird(.548*W,.31*H);bird(.56*W,.36*H);
    }
    start(1,193625);
    // Stair-stepped peaks, foothills and distant pines.
    function ridge(points,shade,lit,roughness,woods) {
      let i=1, jitter=0;
      for(let x=0;x<W;x++) {
        while(x/W>points[i][0])i++;
        const [p0,y0]=points[i-1], [p1,y1]=points[i];
        const f=(x/W-p0)/(p1-p0);
        jitter=(jitter+random()-.5)*.88;
        const height=(y0+(y1-y0)*f)*(compact?.71:1);
        const y=Math.floor(H-rise*height+roughness*jitter);
        rect(x,y,1,H-y,shade);
        if(y1>y0) {
          const shadow=Math.round((1-f)*rise*.07+jitter*1.8);
          rect(x,y,1,Math.max(1,shadow),lit);
        }
        if(woods && random()>.5) {
          const h=pick(woods)+2;
          rect(x,y-h,1,h+1,shade);
          rect(x-1,y-Math.round(h*.5),3,h,shade);
          if(h>=6)rect(x-2,y-1,5,4,shade);
        }
      }
    }
    ridge([[0,.39],[.055,.3],[.112,.32],[.22,.19],[.32,.22],[.385,.18],[.535,.412],[.59,.34],[.65,.43],[.73,.315],[.798,.38],[.895,.51],[.92,.47],[.95,.49],[1,.395]],3,2,1.45,0);
    ridge([[0,.31],[.05,.26],[.15,.22],[.24,.15],[.34,.185],[.41,.138],[.54,.26],[.61,.225],[.75,.28],[.82,.245],[.93,.36],[1,.33]],4,3,1.25,0);
    if(!compact) {
      for(let i=0;i<22;i++) rect(pick(W),H-rise*(.16+random()*.08),pick(36)+4,1,dark?'#bbede317':'#f1ffe850');
    }
    start(2,seed); // Continue the same skyline across the two layers.
    ridge([[0,.29],[.07,.21],[.16,.135],[.22,.115],[.38,.13],[.45,.11],[.57,.19],[.63,.18],[.72,.145],[.83,.16],[.955,.26],[1,.33]],5,5,.88,3);
    ridge([[0,.21],[.12,.11],[.23,.08],[.5,.075],[.66,.14],[.79,.105],[.93,.19],[1,.23]],6,6,.86,5);
    function fir(x,y,h,t,l) {
      rect(x-1,y-h,2,h,t);
      for(let i=0;i<5;i++){
        const w=Math.round(h*(.07+.034*i));
        const top=y-h+i*h*.14;
        for(let j=0;j<w*1.5;j++){
          const a=Math.round(j*.68);
          rect(x-a,top+j,2*a+1,1,t);
          if (a>0) rect(x-a,top+j,a*.5,1,l);
        }
      }
    }
    for (const [x,h] of [[.018,.46],[.05,.32],[.078,.22],[.108,.17],[.62,.21],[.867,.22],[.9,.26],[.933,.34],[.968,.42],[.99,.53]]) {
      fir(x*W,H-4,Math.round(rise*h*(compact?.6:1)),7,6);
    }
    start(3,193638);
    function bush(x,y,r) {
      oval(x,y,r,r,9);
      for(let i=0;i<9;i++){
        const a=i/9*Math.PI,bx=x+r*.78*Math.cos(a),by=y-r*.8*Math.sin(a),s=Math.round(r*(.28+random()*.28));
        oval(bx,by,s,s,8);oval(bx,by-s*.4,s,Math.ceil(s*.64),10);
        oval(bx-1,by-s*.72,Math.ceil(s*.75),Math.ceil(s*.36),11);
        for(let j=0;j<s;j++)rect(bx+pick(s)-s*.5,by-pick(s),2,1,random()>.5?11:12);
      }
    }
    for(let x=0;x<W;x+=9+pick(10)) {
      const size=5+pick(6)+Math.max(0,.14-Math.min(x/W,1-x/W))*105;
      bush(x,H-3,Math.round(size*(compact?.7:1)));
    }
    function flower(x,y,k) {
      rect(x,y,1,5,10);rect(x-1,y+2,1,1,11);
      rect(x-1,y,3,1,k);rect(x,y-1,1,3,k);rect(x,y,1,1,k===14?15:14);
    }
    for(let x=0;x<W;x++){
      const y=H-Math.round(7+Math.sin(x*.041)*2+Math.cos(x*.023)*1.5);
      rect(x,y,1,14,11);rect(x,y-pick(3),1,5,12);rect(x,y-1,1,1,13);
      if(random()>.57)rect(x,y+pick(5),2,1,12);
      if(random()>.73)rect(x,y+3+pick(6),2,1,10);
      if(random()>.94)flower(x,y-3-pick(4),random()>.45?14:15);
    }
  }
  new ResizeObserver(paint).observe(stage);
  new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
})();
