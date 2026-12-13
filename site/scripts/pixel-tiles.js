// The six cartridge labels are drawn once, at their native pixel resolution.
(() => {
  "use strict";
  function draw(canvas) {
    canvas.width = 160;
    canvas.height = 90;
    canvas.style.imageRendering = "pixelated";
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let seed = 1213;
    const random = (n) => Math.floor(((seed = Math.imul(48271, seed) >>> 0) / 4294967296) * n);
    const round = Math.round;
    function box(c, x, y, w = 1, h = 1) {
      ctx.fillStyle = "#" + c;
      ctx.fillRect(round(x), round(y), round(w), round(h));
    }
    function bands(...colors) {
      colors.forEach((c, i) => box(c, 0, 90 * i / colors.length, 160, Math.ceil(90 / colors.length)));
    }
    function oval(c, x, y, a, b = a) {
      for (let j = -b; j <= b; j++) {
        const w = round(a * Math.sqrt(1 - (j * j) / ((b + 0.3) ** 2)));
        box(c, x - w, y + j, 2 * w + 1);
      }
    }
    function poly(c, ...p) {
      const ys = p.filter((_, i) => i % 2);
      const end = Math.max(...ys);
      for (let row = Math.min(...ys); row < end; row++) {
        const cuts = [];
        for (let i = 0, k = p.length - 2; i < p.length; k = i, i += 2) {
          const a = p[k + 1], b = p[i + 1];
          if ((a <= row && b > row) || (a > row && b <= row))
            cuts.push(round(p[k] + (p[i] - p[k]) * (row - a) / (b - a)));
        }
        cuts.sort((a, b) => a - b);
        for (let k = 0; k < cuts.length; k += 2)
          box(c, cuts[k], row, cuts[k + 1] - cuts[k]);
      }
    }
    function line(c, x, y, a, b, weight = 1) {
      const n = Math.max(Math.abs(x - a), Math.abs(y - b), 1);
      for (let k = 0; k <= n; k++) box(c, x + (a - x) * k / n, y + (b - y) * k / n, weight, weight);
    }
    function shine(x, y, r = 3, c = "fff8cb") {
      box(c, x - r, y, 2 * r + 1);
      box(c, x, y - r - 1, 1, 2 * r + 3);
      box(c, x - 1, y - 1, 3, 3);
    }
    function cloud(c, x, y, r) {
      oval(c, x, y, r, round(r * 0.75));
      oval(c, x + r, y + 2, round(r * 0.76), round(r * 0.55));
      oval(c, x - r, y + 1, round(r * 0.62), round(r * 0.42));
      box(c, x - 2 * r, y + 1, r * 4, round(r * 0.34));
    }
    const numerals = {
      0: ["01110","11011","11011","11011","11011","11011","01110"],
      1: ["00110","01110","00110","00110","00110","00110","01111"],
      2: ["11110","00011","00011","01110","11000","11000","11111"],
      3: ["11110","00011","00011","01110","00011","00011","11110"],
      4: ["11011","11011","11011","11111","00011","00011","00011"],
      8: ["01110","11011","11011","01110","11011","11011","01110"]
    };
    function number(x, y, text, c, scale) {
      for (const digit of String(text)) {
        numerals[digit].forEach((row, j) => {
          for (let i = 0; i < row.length; i++) {
            if (row[i] === "1") box(c, x + i * scale, y + j * scale, scale, scale);
          }
        });
        x += scale * 6;
      }
    }
    function lava() {
      bands("251d42","34234c","462455","592956","893052","b53642","f56034","ff982e","ffd747");
      for (let i = 0; i < 21; i++) {
        const x = i * 8, y = 44 + random(24);
        box("70284e",x,y,9,24);
        box("9c3045",x,y,2,24);
        box("b24047",x,y,8,2);
      }
      for (let i = 0; i < 15; i++) {
        const x = 12 * i, y = 3 + random(14);
        box("211932",x,0,13,y);
        box("452349",x,y,12,2);
        box("211932",x+2,y,6,3);
        if (i < 3 || i > 10) poly("211932",x,y-1,x+13,y-1,x+6,y+random(16)+9);
      }
      for (const x of [19,26,135,138]) {
        box("f54d2b",x,19,2,60);
        box("ffa72d",x,21,1,55);
      }
      for (let i=0; i<80; i++) box(i%3 ? "ff8840":"fff392",random(160),12+random(63),1,1+random(2));
      for (let x=0; x<160; x+=4) {
        const y = 74+random(3);
        box("fa4523",x,y,4,19);
        box("ffb42c",x,y,4,7);
        box("fffa95",x,y,4,3);
      }
      for (let i=0;i<60;i++) box(i%3 ? "ff8621":"ffc239",random(160),80+random(10),1+random(8));
      function ledge(x,y,w) {
        box("21172b",x,y,w,42);
        for (let j=0;j<4;j++) for(let i=0;i<w-3;i+=13) {
          box("392344",x+2+i,y+3+j*9,11,7);
          box("4b2b4a",x+2+i,y+3+j*9,4,4);
          box("632e4b",x+2+i,y+3+j*9,10);
        }
        box("a34c5b",x,y+1,w,3);
        box("ff9474",x,y,w,2);
        for (let i=0; i<w; i+=10) box("ffcd75",x+i,y,7);
      }
      ledge(-6,59,53); ledge(118,48,53);
      for (let k=0;k<8;k++) box("ffdb83",36+k*4,52-3*k+Math.floor(k*k*.13),2,2);
      for (const [x,y] of [[91,25],[108,22],[125,28]]) {
        oval("823b29",x,y+1,6,8); oval("ffae10",x,y,5,7);
        oval("fff270",x,y-1,5,6); oval("ef8d13",x,y,3,5);
        box("ffca2b",x-2,y-3,4,7); box("fff4a8",x-1,y-3,2,6);
      }
      const red = "ff4b3b", ink = "311c32";
      box(ink,54,23,29,29); box("af1f40",56,25,25,25); box(red,56,25,23,21);
      box("ff9867",56,25,23,2); box("ff7355",56,27,2,18);
      box("ffe090",58,27,5,2); box("ffe090",58,29,2,2);
      for(const x of [65,75]) {
        box("fff8e9",x-2,31,6,8); box(ink,x+1,32,3,6);
      }
      box(ink,69,41,6,2); box("be233a",60,40,4,2);
      shine(96,15); shine(132,36,2); shine(48,27,2);
    }
    function wood() {
      bands("123d3c","17514a","195549","1a594b","14483d","0e3939");
      for(let x=-90;x<180;x+=22) {
        line("236050",x,0,x+72,89); line("236050",x+72,0,x,89);
      }
      for (let i=0;i<500;i++) box(i%2?"28705b":"123c36",random(160),random(90));
      function piece(x,y,w,h,top,face,low,side) {
        box("0a302c",x+1,y+7,w+2,h+6);
        box("41232a",x-2,y+2,w+4,h+5); box("41232a",x,y-2,w,h+11);
        box(side,x,y+3,w,h+3); box(low,x+3,y+3,w-7,h+2);
        box(top,x,y,w,h-2); box(face,x+1,y+3,w-2,h-4);
        box(low,x+2,y+h-3,w-3,3);
        for(let i=0;i<round(w*0.4);i++) {
          box(i%2?low:top,x+2+random(w-11),y+4+random(h-9),2+random(6));
        }
        box("fff3af",x+4,y,w*.55); box("ffe092",x,y+3,1,h-8);
        box(side,x+4,y+5,w-8); box(side,x+4,y+h-6,w-8);
        box(side,x+4,y+5,1,h-11); box(side,x+w-5,y+5,1,h-10);
      }
      piece(6,23,33,33,"ffb581","ed7050","c34839","903031");
      number(15,29,8,"fff5c3",3);
      piece(121,31,33,33,"b3f2a4","57ca90","2f997d","205952");
      number(130,37,4,"fff5c3",3);
      piece(37,18,87,48,"ffeb89","ffbf50","e99736","a65a25");
      number(46,34,2048,"ffed97",3); number(46,31,2048,"8e4121",3);
      for (const [x,y] of [[21,72],[35,14],[63,10],[112,77],[144,18]]) shine(x,y,2,"ffda61");
      shine(124,20,5); shine(39,64); shine(84,17,2);
    }
    function field() {
      bands("3ca6ce","53c5df","80e0e5","b1ecd7","86dfa4","57c38b","339993");
      cloud("fffce7",29,22,10); cloud("fffce7",149,29,16); cloud("d1f6e8",110,15,7);
      oval("50b977",34,52,55,17); oval("379970",138,63,74,25);
      const digits = [[0,0,2,0,0,1,0],[0,1,0,0,2,0,0],[1,0,0,0,0,1,0],[0,0,2,0,1,0,0]];
      for(let j=0; j<4; j++) for(let i=0;i<7;i++) {
        const x=i*27-14, y=38+j*15;
        const value = digits[j][i];
        box("1d4560",x,y,27,25);
        if(value) {
          box("c8ede1",x+1,y+4,25,14);
          if (value === 1) {
            box("366cc1",x+13,y+5,3,10);
            box("366cc1",x+10,y+6,3,2);
          } else {
            box("218659",x+8,y+5,10,2);
            box("218659",x+15,y+7,3,2);
            box("218659",x+8,y+9,10,2);
            box("218659",x+8,y+11,3,2);
            box("218659",x+8,y+13,10,2);
          }
        } else {
          box("457e99",x+1,y,25,22); box("84c1cb",x+2,y+1,24,16);
          box("fafffc",x+1,y,25,2); box("d8f6f1",x+1,y,2,13);
          box("addee0",x+4,y+3,19,8);
          box("69a9c2",x+4,y+13,21,3);
        }
      }
      oval("306681",82,59,13,3); oval("153b57",76,57,9,3);
      box("172e46",67,10,6,48); box("ffe76e",68,13,3,43); box("ff9938",70,13,1,43);
      poly("722742",71,11,86,8,104,15,124,13,117,25,124,39,103,41,86,34,71,37);
      poly("ff4a49",72,13,86,10,104,17,120,15,115,25,120,37,104,39,86,32,72,35);
      poly("cd2440",85,10,103,17,104,39,85,32,93,30,95,20);
      poly("ff864c",73,14,85,11,90,16,85,15,73,18);
      poly("ff7146",105,18,118,16,116,20,105,22);
      oval("763542",70,11,5); oval("f7ad19",70,10,4); oval("ffe675",69,9,3);
      shine(67,7,2); shine(49,20,3); shine(131,27,2);
    }
    function desert() {
      bands("a8518a","d5648d","ef7582","ff8870","ffb35f","ffd37a","ffd67c","f09158","ba5055");
      oval("ffba6b",116,40,29); oval("ffea92",116,40,25); oval("fff9bc",116,40,21);
      for (const [x,y,w] of [[4,17,28],[22,14,18],[129,21,30],[114,23,14],[94,36,37],[17,32,31]]) {
        box("ffd1a1",x,y,w,2); box("ffaa86",x+5,y+2,w/2);
      }
      poly("ce5a61",0,34,11,34,17,55,26,54,30,44,55,44,62,57,79,56,112,62,122,55,126,42,132,42,136,35,155,35,160,52,160,78,0,78);
      poly("a44665",0,49,20,64,58,56,90,68,124,64,160,51,160,78,0,78);
      for(const [x,y] of [[15,43],[142,48]]) {
        box("5f455b",x,y,6,32); box("4b5260",x+1,y-1,4,32);
        box("587068",x+4,y,2,27); box("4b5260",x-6,y+9,4,9);
        box("4b5260",x-5,y+15,7,5); box("4b5260",x+9,y+5,4,9);
        box("4b5260",x+5,y+11,7,5);
      }
      box("ffed95",0,71,160,4); box("ef9350",0,75,160,4);
      for (let i=0;i<70;i++) box(i%2?"d5674d":"74395a",random(160),78+random(14),1+random(10),2);
      oval("b55a54",78,74,25,2);
      for(const [x,y,r] of [[28,64,4],[39,69,6],[52,71,3]]) oval("ffedac",x,y,r);
      box("fff4bc",20,53,22,2); box("fff4bc",34,58,14,2);
      const ink="183c45", shade="219879", mint="52e4a4", lime="a5f8ae";
      // Wedge-shaped tail, coral dorsal plates and two running feet.
      poly(ink,35,34,41,34,50,43,69,43,85,56,78,66,55,62,43,54,35,40);
      poly(mint,38,38,40,37,49,46,74,46,68,61,56,59,45,52,38,41);
      poly(shade,42,48,54,54,71,54,65,61,54,58);
      for(const [x,y] of [[54,41],[61,34],[68,27],[75,20],[86,16]]) {
        poly(ink,x-6,y-2,x+3,y-3,x+9,y+6,x+2,y+10,x-5,y+6);
        poly("ff6d57",x-3,y,x+2,y-1,x+6,y+5,x+1,y+7,x-3,y+4);
      }
      poly(ink,53,45,73,25,78,40,68,49);
      poly(mint,54,47,74,27,78,40,68,49);
      poly(ink,63,55,76,61,66,71,56,68,55,63,58,59,64,61);
      poly(shade,65,58,73,61,65,68,58,66,58,62,65,64);
      oval(ink,75,49,19,16); oval(ink,89,35,20,17); oval(ink,105,40,12,10);
      oval(mint,75,49,17,14); oval(mint,89,35,18,15); oval(mint,104,40,11,8);
      box(mint,70,37,26,16);
      poly(lime,71,32,75,24,84,20,95,21,103,26,88,24,79,27,74,35);
      oval(shade,73,54,14,8); oval("fff4be",82,55,9,7);
      poly(ink,80,61,89,58,94,63,102,63,104,68,103,71,88,71,80,65);
      poly(mint,82,60,88,58,93,65,100,65,101,69,89,69,83,64);
      oval(ink,92,52,7,4); oval(mint,91,51,6,3);
      oval(ink,94,32,3,5); box("ffffff",93,29,2,3);
      box(ink,109,36,3,2); box(ink,98,42,15,2); box(ink,97,40,2,3);
      box("fffeda",102,44,3,2); box("ff8b72",84,39,7,3);
      box(lime,62,46,3,3); box(lime,68,42,4,4);
    }
    function sea() {
      bands("2480cd","2b9ae0","45b3e1","70d8ea","97e1e6","c9f8e7","37b9d1","1577b8");
      oval("fff7a4",126,24,14); oval("fffacb",126,24,12);
      cloud("ddfcff",150,34,14); cloud("fffdec",105,36,7);
      cloud("fffdec",24,15,12); cloud("d2f9fb",43,17,7);
      box("11b4c8",0,47,160,34); box("e3ffec",0,47,160,2);
      for(let i=0;i<90;i++) box(i%2?"70e5da":"1f95bd",96+random(64),49+random(16),1+random(9));
      function wave(c, offset) {
        const points=[0,17,16,10,37,9,57,16,69,26,75,36,65,31,53,34,48,39,49,51,57,57,72,65,91,69,113,68,158,56,166,60,166,96,0,96];
        poly(c,...points.map((v,i)=>i%2?v+offset:v));
      }
      wave("e1ffff",0); wave("62ecdf",4); wave("15c6c7",8); wave("008dbd",14);
      oval("176dab",29,74,31); oval("155198",25,78,23);
      poly("1262a8",0,62,16,49,40,48,65,71,94,81,123,78,160,68,160,90,0,90);
      poly("2181bd",0,90,0,76,27,63,60,79,93,87,126,84,160,74,160,90);
      for (let i=0;i<8;i++) {
        const y=25+i*5, x=2+random(13);
        line("62e8dd",x,y,x+14,y-7); line("62e8dd",x+14,y-7,x+24,y-9);
      }
      for(let i=0;i<15;i++) oval("f3fff2",7+i*4,11+round(((i-5)**2)/6),2+random(4));
      for(let i=0;i<45;i++) oval("c3fff4",2+random(67),3+random(23),random(2));
      // A lacquered board crossing the crest.
      poly("692e4a",57,74,67,55,94,27,109,19,121,18,120,31,110,48,77,77,64,79);
      poly("ef5534",59,73,68,55,95,29,109,21,119,20,118,30,108,46,76,75,65,77);
      poly("ffc148",60,72,70,55,96,30,110,22,118,21,108,41,83,63,63,75);
      poly("fff0a5",61,73,117,21,116,24,66,75);
      poly("fff5d0",86,39,91,34,104,49,99,53);
      poly("ff7c37",82,43,86,39,99,53,94,58);
      poly("fff5d0",79,46,82,43,94,58,91,61);
      for (let i=0;i<23;i++) {
        const x=17+i*6, y=75-round((x-77)**2/215)+random(6);
        oval("9ef8ed",x,y,3+random(4),4);
        oval("f8fff2",x,y-3,3+random(4),3);
      }
      for(let i=0;i<35;i++) oval("edfff7",36+random(51),43+random(28),random(3));
      shine(118,17); shine(134,53,2); shine(33,38,2);
    }
    function flight() {
      bands("225eb6","2b77cf","368de2","50acf2","6bc5fc","96ddff","bbeaff");
      for(let i=0;i<9;i++) {
        const x=random(160),y=3+random(45);
        box("92ddfb",x,y,5+random(20)); box("bcecff",x+6,y+2,random(8));
      }
      for (const [x,y,r] of [[2,25,18],[22,31,9],[150,13,16],[18,69,24],[53,82,21],[114,82,17],[156,61,22]]) {
        cloud("82c3f3",x,y+8,r+2); cloud("c8efff",x,y+4,r+1); cloud("fffef4",x,y,r);
      }
      cloud("c0e8ff",39,98,25); cloud("d1f1ff",139,96,24);
      const outline="2b2843", red="f74136", shadow="a1253a";
      box("fffbec",3,45,34,2); box("fffbec",17,50,23); box("fffbec",7,55,20);
      poly(outline,83,37,51,14,52,11,68,10,105,34);
      poly(red,84,35,54,14,68,12,101,35);
      poly("fff3cf",68,22,61,17,76,16,83,21);
      oval(outline,95,57,5,8); oval("7895ae",95,58,2,4);
      oval(outline,85,34,15,15); oval("81d6e5",85,34,13,13);
      poly("e5faff",74,29,82,22,91,23,84,25,77,34);
      oval(outline,85,33,7); oval("ffd595",86,33,5);
      box("c27636",80,28,9,4); box(outline,87,30,5,4); box("fffbcd",89,30,2,2);
      poly(outline,27,32,37,30,52,42,89,35,111,30,120,35,122,48,113,55,88,61,65,59,33,51);
      poly(red,30,34,36,32,51,44,90,37,111,32,118,36,119,47,112,53,88,59,65,57,35,49);
      poly(shadow,35,46,67,53,90,52,119,44,118,48,111,53,87,59,64,57,35,49);
      poly("fffbde",33,42,110,39,112,42,57,47,34,45);
      poly("ffd53a",35,44,110,41,112,45,56,49,34,47);
      poly(outline,110,32,117,31,122,35,125,47,121,51,115,53);
      poly("ffb629",112,33,117,33,120,36,123,46,120,50,116,51);
      box("fff699",114,34,4,4);
      poly(outline,75,49,100,46,76,77,53,78,52,74);
      poly(red,76,50,97,48,75,75,55,76);
      poly(shadow,93,49,97,48,75,75,71,76);
      poly("fff6df",64,65,68,60,87,59,83,64);
      poly("ffbc27",61,69,64,65,83,64,80,68);
      poly(outline,40,47,53,46,42,59,27,60);
      poly(red,41,49,49,48,41,57,31,58);
      poly("fff4da",117,21,120,19,125,31,126,41,134,54,133,61,129,58,124,42,117,29);
      line("849dcb",121,27,130,54,2); oval(outline,125,40,5); oval("ffdd55",126,39,4);
      box("fff9c8",126,37,2,2);
      line("fafbff",114,24,115,19); line("fafbff",115,19,119,16);
      line("fafbff",137,52,136,59); line("fafbff",136,59,132,64);
      shine(107,33,2);
    }
    const render = {n:lava, "2048":wood, b:field, d:desert, surf:sea, plane:flight};
    render[canvas.dataset.tile]?.();
  }
  document.querySelectorAll("canvas[data-tile]").forEach(draw);
})();
