(function(){
var $=function(s){return document.querySelector(s)},$$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches,root=document.documentElement;

/* loader */
var env=$('#env'),ld=$('#loader'),started=false;
function openEnv(){if(started)return;started=true;env.classList.add('open');setTimeout(function(){env.classList.add('rise')},1900);setTimeout(function(){ld.classList.add('done')},2600)}
$('#seal').onclick=openEnv;
$('#skip').onclick=function(){started=true;ld.classList.add('done')};
setTimeout(openEnv,rm?0:2800);

/* butterflies fly out of buttons */
var BF='<svg viewBox="0 0 32 32"><g style="fill:hsl(var(--h) 100% COL%)"><path d="M16 15C12 4 3 3 2 9c-1 6 6 8 14 6z"/><path d="M16 17C11 19 5 22 8 27c3 4 8-2 8-10z"/><path d="M16 15c4-11 13-12 14-6 1 6-6 8-14 6z"/><path d="M16 17c5 2 11 5 8 10-3 4-8-2-8-10z"/></g><rect x="15" y="11" width="2" height="12" rx="1" fill="#2a1020"/></svg>';
function fly(x,y,n){
  if(rm)return;
  for(var i=0;i<n;i++){(function(){
    var d=document.createElement('div');d.className='bf';d.innerHTML=BF.replace('COL',String(70+Math.round(Math.random()*18)));
    var s=.5+Math.random()*.7,dx=(Math.random()-.5)*360,dy=120+Math.random()*220,r=(Math.random()-.5)*50;
    document.body.appendChild(d);
    var a=d.animate([
      {transform:'translate('+x+'px,'+y+'px) scale('+s+') rotate(0deg)',opacity:0},
      {transform:'translate('+(x+dx*.3+40)+'px,'+(y-dy*.3)+'px) scale('+s+') rotate('+r+'deg)',opacity:1,offset:.2},
      {transform:'translate('+(x+dx*.6-50)+'px,'+(y-dy*.65)+'px) scale('+s+') rotate('+(-r)+'deg)',opacity:1,offset:.6},
      {transform:'translate('+(x+dx)+'px,'+(y-dy)+'px) scale('+(s*.8)+') rotate('+r+'deg)',opacity:0}
    ],{duration:1800+Math.random()*1200,delay:i*120,easing:'ease-out'});
    a.onfinish=function(){d.remove()};
  })()}
}
var last=new WeakMap();
function burst(el){
  var t=Date.now();if(last.get(el)&&t-last.get(el)<900)return;last.set(el,t);
  var r=el.getBoundingClientRect();fly(r.left+r.width/2-16,r.top+r.height/2-16,5);
}
document.addEventListener('pointerover',function(e){var b=e.target.closest&&e.target.closest('.btn,.seal,.pill,.switch__btn');if(b)burst(b)});

/* cursor, magnet */
var curEl=$('#cur');
document.addEventListener('pointermove',function(e){
  curEl.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)';
  curEl.classList.toggle('big',!!(e.target.closest&&e.target.closest('a,button,.case,.bubbles b')));
  var b=e.target.closest&&e.target.closest('.btn');
  if(b){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.18)+'px,'+((e.clientY-r.top-r.height/2)*.28)+'px)'}
});
document.addEventListener('pointerout',function(e){var b=e.target.closest&&e.target.closest('.btn');if(b)b.style.transform=''});

/* theme, palette, scroll */
var themeBtn=$('#theme');
function setTheme(t){root.setAttribute('data-theme',t);$$('img.flower,img.flower-fx__img,img.cases__bloom').forEach(function(i){i.src='assets/flower2.png'});$$('img.petal').forEach(function(i){i.src=t==='dark'?'assets/lepestop.png':'assets/lepestok.png'});themeBtn.setAttribute('aria-label',t==='dark'?'Включить светлую тему':'Включить тёмную тему')}
setTheme('light');
themeBtn.onclick=function(){setTheme(root.getAttribute('data-theme')==='light'?'dark':'light')};
$$('#sw button').forEach(function(b){b.onclick=function(){root.style.setProperty('--h',b.dataset.h);$$('#sw button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});var r=b.getBoundingClientRect();fly(r.left,r.top,3)}});
var bar=$('#bar'),steps=$('#steps');
function onScroll(){
  var h=document.documentElement.scrollHeight-innerHeight;bar.style.width=(h>0?scrollY/h*100:0)+'%';
  var r=steps.getBoundingClientRect();steps.style.setProperty('--p',Math.max(0,Math.min(100,(innerHeight*.8-r.top)/(r.height+innerHeight*.2)*130))+'%');
}
addEventListener('scroll',onScroll,{passive:true});onScroll();
if('IntersectionObserver' in window&&!rm){
  var io=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;io.unobserve(en.target);var el=en.target,n=+el.dataset.n,t0=performance.now();
    (function tick(t){var k=Math.min(1,(t-t0)/1200);el.textContent=Math.round(n*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(tick)})(t0)})},{threshold:.6});
  $$('[data-n]').forEach(function(el){io.observe(el)});
}

var C=[{"n": "Studio 11", "t": "сайт цветочной студии", "img": "assets/studio.jpg", "b": "#5a2d3f", "a": "#fbd6e4", "pg": "#fbd6e4", "desc": "Сайт цветочной студии. Акварельная шапка, пудровые блоки и изящный шрифт с засечками.", "role": "Дизайн сайта, типографика, вёрстка", "task": "Передать нежность букетов и собрать заказы на доставку.", "res": "Заказ в два шага, спокойная страница с живой атмосферой.", "ic": "flower"}, {"n": "Everette's", "t": "сайт кофейни", "img": "assets/everette.jpg", "b": "#2f5d70", "a": "#fdeef2", "pg": "#fdeef2", "desc": "Сайт кофейни с протеиновым латте. Пудровый фон, тёплые фото и волнистая линия, которая ведёт взгляд.", "role": "Дизайн сайта, айдентика, вёрстка", "task": "Продать новый напиток и показать, как он готовится.", "res": "Меню, процесс и заказ собраны на одной странице.", "ic": "cup"}, {"n": "GlowSkin", "t": "интернет-магазин косметики", "img": "assets/glowskin.jpg", "b": "#f48fb1", "a": "#ffffff", "pg": "#fff4f7", "ic": "drop", "desc": "Магазин натуральной косметики. Нежно-розовая палитра, крупный герой с сывороткой, чистые карточки хитов продаж и блок отзывов.", "role": "Дизайн магазина, главная, UI-кит", "task": "Показать натуральность бренда и быстро довести до покупки.", "res": "Понятная главная с преимуществами, хитами и отзывами в одном экране."}, {"n": "GiftVerse", "t": "магазин подарков для неё", "img": "assets/giftverse.jpg", "b": "#e0457f", "a": "#ffffff", "pg": "#fff3f8", "ic": "gift", "desc": "Магазин милых и вирусных подарков. Журнальный коллаж в шапке, рукописные акценты, яркие бейджи и аккуратные карточки товаров.", "role": "Дизайн магазина, коллажи, UI", "task": "Помочь быстро выбрать подарок подруге или девушке.", "res": "Категории, хиты и причины купить собраны на одной странице."}, {"n": "Alina & Daniel", "t": "свадебное приглашение", "img": "assets/wedding.jpg", "b": "#7d8a5b", "a": "#fbeee9", "pg": "#f6f0e6", "ic": "rings", "desc": "Страница-приглашение на свадьбу у озера Комо. Орхидеи по краям, тонкая серифная типографика и тёплые натуральные цвета.", "role": "Дизайн, иллюстрация, вёрстка", "task": "Передать настроение праздника и собрать ответы гостей.", "res": "Все детали дня на одной красивой странице и удобная форма RSVP."}, {"n": "Velvet Paws", "t": "питомник канадских сфинксов", "img": "assets/velvet.jpg", "b": "#9b4a68", "a": "#ffe3ec", "pg": "#f7f2f5", "ic": "paw", "desc": "Концепт сайта питомника. Глубокий бордовый, нежно-розовые блоки, фирменные следы лап и декоративный шрифт для заголовков.", "role": "UX/UI, прототип, мудборд, UI-кит", "task": "Вызвать доверие к питомнику и привлечь новых владельцев котят.", "res": "Полный путь от карты сайта и прототипа до готового дизайна."}];
/* ---------- 3D phone: glTF model + a tiny phone OS drawn on canvases ---------- */
var stage=$('#stage'),glwrap=$('#glwrap'),cv=$('#gl'),glmsg=$('#glmsg'),pingEl=$('#ping');
var st={on:false,boot:false,unlocked:false,app:-1,folded:false,sy:0,wall:0},sel=0;
var IW=1600,OW=776,SH=1120,TOP=120;           /* inner screen = two halves of 800 x 1120, outer screen 776 x 1120 */
var cvI=document.createElement('canvas'),cvO=document.createElement('canvas');
cvI.width=IW;cvI.height=SH;cvO.width=OW;cvO.height=SH;
var gI=cvI.getContext('2d'),gO=cvO.getContext('2d'),hits={i:[],o:[]},dirty=true,animUntil=0;
var HEART=new Path2D('M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z');
var DF='600 CCpx Oswald,Impact,sans-serif',BF2='600 CCpx Manrope,system-ui,sans-serif';
function fnt(t,px){return t.replace('CC',px)}
function hm(){var d=new Date();return ('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2)}
function hue(){return parseFloat(getComputedStyle(root).getPropertyValue('--h'))||340}
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
var WALLS=['assets/wallpaper.jpg','assets/wp1.jpg','assets/wp2.jpg','assets/wp3.jpg','assets/wp4.jpg','assets/wp5.jpg','assets/wp6.jpg'],WPS=[],ink='#2a1020';
function lum(im){try{var c=document.createElement('canvas');c.width=c.height=8;var x=c.getContext('2d');x.drawImage(im,0,0,8,8);var d=x.getImageData(0,0,8,8).data,t=0;for(var i=0;i<d.length;i+=4)t+=.3*d[i]+.59*d[i+1]+.11*d[i+2];return t/64/255}catch(e){return .7}}
function setInk(){var im=WPS[st.wall];ink=(im&&im.complete&&im.naturalWidth&&lum(im)<.48)?'#fff6fa':'#2a1020'}
function loadWalls(all){WALLS.forEach(function(u,i){if(WPS[i]||(!all&&i>0))return;var im=new Image();im.onload=function(){if(i===st.wall)setInk();dirty=true};im.src=u;WPS[i]=im})}
loadWalls(false);
function wall(g,x,w){
  var WP=WPS[st.wall]||{};
  if(WP.complete&&WP.naturalWidth){
    var full=w===800?1600:w,off=w===800?x:0,s=Math.max(full/WP.naturalWidth,SH/WP.naturalHeight),fw=full/s,sx=(WP.naturalWidth-fw)/2+off/full*fw,sy=(WP.naturalHeight-SH/s)/2;
    g.drawImage(WP,sx,sy,w/s,SH/s,x,0,w,SH);return;
  }
  var h=hue(),gr=g.createLinearGradient(x,0,x+w*.5,SH);gr.addColorStop(0,'hsl('+h+',100%,90%)');gr.addColorStop(1,'hsl('+(h-28)+',55%,60%)');g.fillStyle=gr;g.fillRect(x,0,w,SH);
}
function drawLock(g,x,w,list){
  wall(g,x,w);g.fillStyle=ink;g.textAlign='center';
  g.font=fnt(DF,280);g.fillText(hm(),x+w/2,380);
  g.font=fnt(BF2,44);g.fillText(new Date().toLocaleDateString('ru-RU',{weekday:'long',day:'numeric',month:'long'}),x+w/2,460);
  g.globalAlpha=.6;rr(g,x+w/2-120,1040,240,12,6);g.fill();g.globalAlpha=1;
  list.push({x:x,y:0,w:w,h:SH,act:'unlock'});
}
function drawHome(g,x,w,list){
  wall(g,x,w);g.fillStyle=ink;g.textAlign='left';g.font=fnt(BF2,40);g.fillText(hm(),x+48,84);
  g.lineWidth=6;g.strokeStyle=ink;rr(g,x+w-120,56,64,30,8);g.stroke();
  g.font=fnt(DF,190);g.fillText(hm(),x+48,340);
  ALL().forEach(function(c,i){
    var col=i%3,row=(i/3)|0,cx=x+w*(col*2+1)/6,top=392+row*232,R=168,L=cx-R/2;
    g.save();g.shadowColor='rgba(60,10,40,.35)';g.shadowBlur=36;g.shadowOffsetY=16;
    var bg=g.createLinearGradient(L,top,L+R,top+R);bg.addColorStop(0,'rgba(255,255,255,.0)');g.fillStyle=c.b;rr(g,L,top,R,R,52);g.fill();g.restore();
    g.save();rr(g,L,top,R,R,52);g.clip();
    var sh=g.createLinearGradient(L,top,L+R*.7,top+R);sh.addColorStop(0,'rgba(255,255,255,.42)');sh.addColorStop(.55,'rgba(255,255,255,.04)');sh.addColorStop(1,'rgba(0,0,0,.16)');g.fillStyle=sh;g.fillRect(L,top,R,R);
    var gl=g.createRadialGradient(L+R*.3,top+R*.12,4,L+R*.3,top+R*.12,R*.7);gl.addColorStop(0,'rgba(255,255,255,.35)');gl.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gl;g.fillRect(L,top,R,R);
    g.restore();
    g.lineWidth=3;g.strokeStyle='rgba(255,255,255,.55)';rr(g,L+2,top+2,R-4,R-4,50);g.stroke();
    glyph(g,c.ic,cx,top+R/2,92,c.a,c.b);
    g.save();g.shadowColor=ink==='#2a1020'?'rgba(255,255,255,.7)':'rgba(0,0,0,.65)';g.shadowBlur=12;g.textAlign='center';g.fillStyle=ink;g.font=fnt(BF2,32);g.fillText(c.n,cx,top+R+42,w/3-12);g.restore();
    list.push({x:cx-110,y:top,w:220,h:R+60,act:'app',i:i});
  });
}
function glyph(g,n,cx,cy,s,col,bg){
  g.save();g.translate(cx,cy);g.fillStyle=col;g.strokeStyle=col;g.lineWidth=s*.075;g.lineCap='round';g.lineJoin='round';
  if(n==='flower'){
    for(var k=0;k<6;k++){g.save();g.rotate(k*Math.PI/3);g.beginPath();g.ellipse(0,-s*.27,s*.15,s*.25,0,0,Math.PI*2);g.fill();g.restore()}
    g.fillStyle=bg;g.beginPath();g.arc(0,0,s*.13,0,Math.PI*2);g.fill();
  }else if(n==='cup'){
    rr(g,-s*.34,-s*.1,s*.6,s*.5,s*.14);g.fill();
    g.beginPath();g.arc(s*.28,s*.13,s*.15,-Math.PI/2,Math.PI/2);g.stroke();
    g.beginPath();g.moveTo(-s*.14,-s*.2);g.bezierCurveTo(-s*.24,-s*.32,-s*.04,-s*.36,-s*.14,-s*.48);g.moveTo(s*.1,-s*.2);g.bezierCurveTo(s*0,-s*.32,s*.2,-s*.36,s*.1,-s*.48);g.stroke();
  }else if(n==='bag'){
    rr(g,-s*.42,-s*.08,s*.84,s*.52,s*.12);g.fill();
    g.beginPath();g.moveTo(-s*.22,-s*.08);g.bezierCurveTo(-s*.22,-s*.5,s*.22,-s*.5,s*.22,-s*.08);g.stroke();
    g.fillStyle=bg;g.beginPath();g.arc(0,s*.14,s*.07,0,Math.PI*2);g.fill();
  }else if(n==='cat'){
    g.beginPath();g.moveTo(-s*.4,-s*.06);g.lineTo(-s*.36,-s*.46);g.lineTo(-s*.08,-s*.28);g.closePath();g.fill();
    g.beginPath();g.moveTo(s*.4,-s*.06);g.lineTo(s*.36,-s*.46);g.lineTo(s*.08,-s*.28);g.closePath();g.fill();
    g.beginPath();g.ellipse(0,s*.08,s*.42,s*.36,0,0,Math.PI*2);g.fill();
    g.fillStyle=bg;g.beginPath();g.arc(-s*.15,s*.04,s*.06,0,Math.PI*2);g.arc(s*.15,s*.04,s*.06,0,Math.PI*2);g.fill();
    g.beginPath();g.moveTo(-s*.06,s*.17);g.lineTo(s*.06,s*.17);g.lineTo(0,s*.25);g.closePath();g.fill();
  }else if(n==='rings'){
    g.lineWidth=s*.1;g.beginPath();g.arc(-s*.17,s*.06,s*.28,0,Math.PI*2);g.stroke();g.beginPath();g.arc(s*.17,s*.06,s*.28,0,Math.PI*2);g.stroke();
    g.beginPath();g.moveTo(-s*.08,-s*.38);g.lineTo(0,-s*.26);g.lineTo(s*.08,-s*.38);g.closePath();g.fill();
  }else if(n==='drop'){
    g.beginPath();g.moveTo(0,-s*.46);g.bezierCurveTo(s*.1,-s*.2,s*.36,s*.02,s*.36,s*.2);g.arc(0,s*.2,s*.36,0,Math.PI,false);g.bezierCurveTo(-s*.36,s*.02,-s*.1,-s*.2,0,-s*.46);g.closePath();g.fill();
    g.strokeStyle=bg;g.lineWidth=s*.07;g.beginPath();g.arc(0,s*.2,s*.2,Math.PI*.15,Math.PI*.6);g.stroke();
  }else if(n==='gift'){
    rr(g,-s*.38,-s*.06,s*.76,s*.46,s*.08);g.fill();rr(g,-s*.44,-s*.22,s*.88,s*.2,s*.06);g.fill();
    g.fillStyle=bg;g.fillRect(-s*.05,-s*.22,s*.1,s*.62);
    g.strokeStyle=col;g.lineWidth=s*.07;g.beginPath();g.moveTo(0,-s*.24);g.bezierCurveTo(-s*.1,-s*.5,-s*.34,-s*.46,-s*.24,-s*.3);g.bezierCurveTo(-s*.18,-s*.22,-s*.04,-s*.24,0,-s*.24);g.bezierCurveTo(s*.04,-s*.24,s*.18,-s*.22,s*.24,-s*.3);g.bezierCurveTo(s*.34,-s*.46,s*.1,-s*.5,0,-s*.24);g.stroke();
  }else if(n==='sun'){
    g.fillStyle='#ffd54a';g.strokeStyle='#ffd54a';g.lineWidth=s*.07;g.beginPath();g.arc(-s*.1,-s*.1,s*.2,0,Math.PI*2);g.fill();
    for(var q=0;q<8;q++){var an=q*Math.PI/4;g.beginPath();g.moveTo(-s*.1+Math.cos(an)*s*.3,-s*.1+Math.sin(an)*s*.3);g.lineTo(-s*.1+Math.cos(an)*s*.4,-s*.1+Math.sin(an)*s*.4);g.stroke()}
    g.fillStyle='#fff';g.beginPath();g.arc(-s*.02,s*.2,s*.16,0,Math.PI*2);g.arc(s*.16,s*.1,s*.22,0,Math.PI*2);g.arc(s*.34,s*.22,s*.14,0,Math.PI*2);g.fill();rr(g,-s*.18,s*.2,s*.66,s*.16,s*.08);g.fill();
  }else if(n==='gear'){
    g.beginPath();for(var t=0;t<16;t++){var a1=t*Math.PI/8,r1=t%2?s*.34:s*.44;g.lineTo(Math.cos(a1)*r1,Math.sin(a1)*r1)}g.closePath();g.fill();
    g.fillStyle=bg;g.beginPath();g.arc(0,0,s*.16,0,Math.PI*2);g.fill();
  }else if(n==='calc'){
    rr(g,-s*.36,-s*.44,s*.72,s*.88,s*.12);g.fill();g.fillStyle=bg;rr(g,-s*.26,-s*.34,s*.52,s*.2,s*.05);g.fill();
    g.fillStyle=bg;for(var u=0;u<3;u++)for(var v=0;v<3;v++){g.beginPath();g.arc(-s*.16+u*s*.16,s*.02+v*s*.16,s*.05,0,Math.PI*2);g.fill()}
  }else if(n==='paw'){
    g.beginPath();g.ellipse(0,s*.2,s*.3,s*.24,0,0,Math.PI*2);g.fill();
    [[-.34,-.06,-.4],[-.12,-.28,-.12],[.12,-.28,.12],[.34,-.06,.4]].forEach(function(p){g.beginPath();g.ellipse(p[0]*s,p[1]*s,s*.1,s*.14,p[2],0,Math.PI*2);g.fill()});
  }else{g.font=fnt(DF,s);g.textAlign='center';g.fillText('•',0,s*.3)}
  g.restore();
}
function drawWallEmpty(g,x,w){
  wall(g,x,w);var gr=g.createRadialGradient(x+w/2,SH/2,0,x+w/2,SH/2,260);gr.addColorStop(0,'rgba(255,255,255,.75)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(x,0,w,SH);
}
function drawApp(g,x,w,i,list){
  var c=C[i],im=c.im;g.fillStyle=c.pg;g.fillRect(x,0,w,SH);
  var view=SH-TOP;
  if(im&&im.complete&&im.naturalWidth){
    var ih=im.naturalHeight*w/im.naturalWidth,max=Math.max(0,ih-view);
    st.sy=Math.min(Math.max(st.sy,0),max);
    var off=ih<view?(view-ih)/2:-st.sy;
    g.save();g.beginPath();g.rect(x,TOP,w,view);g.clip();g.drawImage(im,x,TOP+off,w,ih);g.restore();
    if(max>0){var bh=Math.max(64,view*view/ih),by=TOP+(view-bh)*st.sy/max;g.fillStyle='rgba(30,20,26,.55)';rr(g,x+w-22,by,10,bh,5);g.fill()}
  }
  g.fillStyle='#151215';g.fillRect(x,0,w,TOP);
  g.fillStyle='#2a2327';g.beginPath();g.arc(x+72,60,40,0,Math.PI*2);g.fill();
  g.strokeStyle='#fff';g.lineWidth=8;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(x+82,40);g.lineTo(x+62,60);g.lineTo(x+82,80);g.stroke();
  g.fillStyle='#fff';g.textAlign='right';g.font=fnt(BF2,40);g.fillText(hm(),x+w-48,76);
  list.push({x:x+8,y:0,w:128,h:TOP,act:'back'});
}

/* ---------- phone apps: weather, settings, calculator ---------- */
var SYS=[{n:'Погода',ic:'sun',b:'#4fa3ee',a:'#ffffff'},{n:'Настройки',ic:'gear',b:'#8c8a99',a:'#ffffff'},{n:'Калькулятор',ic:'calc',b:'#2b2530',a:'#ff9ec2'}];
function ALL(){return C.concat(SYS)}
function drawAny(g,x,w,i,list){if(i<C.length)drawApp(g,x,w,i,list);else if(i===C.length)drawWx(g,x,w,list);else if(i===C.length+1)drawSet(g,x,w,list);else drawCalc(g,x,w,list)}
function appbar(g,x,w,title,list,col,fg){
  g.fillStyle=col;g.fillRect(x,0,w,TOP);
  g.fillStyle=fg==='#fff'?'rgba(255,255,255,.18)':'rgba(0,0,0,.12)';g.beginPath();g.arc(x+72,60,40,0,Math.PI*2);g.fill();
  g.strokeStyle=fg;g.lineWidth=8;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(x+82,40);g.lineTo(x+62,60);g.lineTo(x+82,80);g.stroke();
  g.fillStyle=fg;g.textAlign='center';g.font=fnt(BF2,40);g.fillText(title,x+w/2,76);
  g.textAlign='right';g.font=fnt(BF2,32);g.fillText(hm(),x+w-40,74);
  list.push({x:x+8,y:0,w:128,h:TOP,act:'back'});
}
function cover(g,im,x,y,w,h,r){
  g.save();rr(g,x,y,w,h,r);g.clip();
  if(im&&im.complete&&im.naturalWidth){var s=Math.max(w/im.naturalWidth,h/im.naturalHeight),dw=im.naturalWidth*s,dh=im.naturalHeight*s;g.drawImage(im,x+(w-dw)/2,y+(h-dh)/2,dw,dh)}
  else{g.fillStyle='#e6dde2';g.fillRect(x,y,w,h)}
  g.restore();
}
/* weather: Open-Meteo, no key, Minsk */
var WX={s:'idle',d:null,t:0};
var WCODE={0:'Ясно',1:'Почти ясно',2:'Переменная облачность',3:'Пасмурно',45:'Туман',48:'Изморозь',51:'Лёгкая морось',53:'Морось',55:'Сильная морось',56:'Ледяная морось',57:'Ледяная морось',61:'Небольшой дождь',63:'Дождь',65:'Сильный дождь',66:'Ледяной дождь',67:'Ледяной дождь',71:'Небольшой снег',73:'Снег',75:'Сильный снег',77:'Снежная крупа',80:'Ливень',81:'Ливень',82:'Сильный ливень',85:'Снегопад',86:'Сильный снегопад',95:'Гроза',96:'Гроза с градом',99:'Гроза с градом'};
function wk(c){if(c===0)return 'sun';if(c<=2)return 'partly';if(c===3)return 'cloud';if(c===45||c===48)return 'fog';if(c>=51&&c<=67||c>=80&&c<=82)return 'rain';if(c>=71&&c<=77||c===85||c===86)return 'snow';if(c>=95)return 'storm';return 'cloud'}
function loadWx(force){
  if(WX.s==='load')return;if(!force&&WX.s==='ok'&&Date.now()-WX.t<6e5)return;
  WX.s='load';dirty=true;
  fetch('https://api.open-meteo.com/v1/forecast?latitude=53.9&longitude=27.5667&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Europe%2FMinsk&forecast_days=5&wind_speed_unit=ms')
    .then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){if(!d||!d.current)throw 0;WX.d=d;WX.s='ok';WX.t=Date.now();dirty=true})
    .catch(function(){WX.s='err';dirty=true});
}
function cloud(g,cx,cy,s,col){g.fillStyle=col;g.beginPath();g.arc(cx-s*.2,cy+s*.06,s*.2,0,Math.PI*2);g.arc(cx,cy-s*.08,s*.27,0,Math.PI*2);g.arc(cx+s*.23,cy+s*.06,s*.19,0,Math.PI*2);g.fill();rr(g,cx-s*.4,cy+s*.04,s*.82,s*.22,s*.11);g.fill()}
function sunDisc(g,cx,cy,s,day){
  if(!day){g.fillStyle='#f7f0c4';g.beginPath();g.arc(cx,cy,s*.26,0,Math.PI*2);g.fill();g.globalCompositeOperation='destination-out';g.beginPath();g.arc(cx+s*.12,cy-s*.06,s*.24,0,Math.PI*2);g.fill();g.globalCompositeOperation='source-over';return}
  g.fillStyle='#ffd54a';g.strokeStyle='#ffd54a';g.lineWidth=s*.05;g.lineCap='round';g.beginPath();g.arc(cx,cy,s*.22,0,Math.PI*2);g.fill();
  for(var k=0;k<8;k++){var a=k*Math.PI/4;g.beginPath();g.moveTo(cx+Math.cos(a)*s*.32,cy+Math.sin(a)*s*.32);g.lineTo(cx+Math.cos(a)*s*.42,cy+Math.sin(a)*s*.42);g.stroke()}
}
function wicon(g,k,cx,cy,s,day){
  g.save();g.lineCap='round';
  if(k==='sun')sunDisc(g,cx,cy,s,day);
  else if(k==='partly'){sunDisc(g,cx+s*.16,cy-s*.16,s*.8,day);cloud(g,cx-s*.04,cy+s*.1,s*.86,'#fff')}
  else{
    cloud(g,cx,cy-s*.06,s,k==='storm'?'#8f9bb3':'#fff');
    g.strokeStyle='#bfe3ff';g.fillStyle='#fff';g.lineWidth=s*.045;
    if(k==='rain'){g.strokeStyle='#7cc4ff';for(var i=0;i<3;i++){g.beginPath();g.moveTo(cx-s*.2+i*s*.2,cy+s*.3);g.lineTo(cx-s*.28+i*s*.2,cy+s*.46);g.stroke()}}
    else if(k==='snow'){for(var j=0;j<3;j++){g.beginPath();g.arc(cx-s*.2+j*s*.2,cy+s*.38+(j%2)*s*.06,s*.036,0,Math.PI*2);g.fill()}}
    else if(k==='fog'){g.strokeStyle='#fff';for(var m=0;m<3;m++){g.beginPath();g.moveTo(cx-s*.34,cy+s*.3+m*s*.09);g.lineTo(cx+s*.34,cy+s*.3+m*s*.09);g.stroke()}}
    else if(k==='storm'){g.fillStyle='#ffd54a';g.beginPath();g.moveTo(cx+s*.02,cy+s*.24);g.lineTo(cx-s*.12,cy+s*.44);g.lineTo(cx-s*.01,cy+s*.44);g.lineTo(cx-s*.07,cy+s*.6);g.lineTo(cx+s*.14,cy+s*.38);g.lineTo(cx+s*.03,cy+s*.38);g.closePath();g.fill()}
  }
  g.restore();
}
function drawWx(g,x,w,list){
  var d=WX.d,cur=d&&d.current,ok=WX.s==='ok'&&cur,day=ok?cur.is_day!==0:true,code=ok?cur.weather_code:0,kind=wk(code),clear=kind==='sun'||kind==='partly';
  var gr=g.createLinearGradient(x,0,x,SH);
  if(day){gr.addColorStop(0,clear||!ok?'#3f9cf0':'#7690aa');gr.addColorStop(1,clear||!ok?'#bfe3ff':'#c9d6e2')}else{gr.addColorStop(0,'#141d3b');gr.addColorStop(1,'#3b4a7c')}
  g.fillStyle=gr;g.fillRect(x,0,w,SH);
  appbar(g,x,w,'Погода',list,'rgba(0,0,0,0)','#fff');
  g.textAlign='center';g.fillStyle='#fff';g.font=fnt(BF2,56);g.fillText('Минск',x+w/2,230);
  if(ok){
    wicon(g,kind,x+w/2,370,170,day);
    g.font=fnt(DF,210);g.fillText(Math.round(cur.temperature_2m)+'°',x+w/2,620);
    g.font=fnt(BF2,44);g.fillText(WCODE[code]||'',x+w/2,684,w-64);
    g.font=fnt(BF2,32);g.globalAlpha=.92;g.fillText('Ощущается как '+Math.round(cur.apparent_temperature)+'°',x+w/2,736);g.fillText('Ветер '+Math.round(cur.wind_speed_10m)+' м/с · влажность '+cur.relative_humidity_2m+'%',x+w/2,782,w-64);g.globalAlpha=1;
    var D=d.daily,n=Math.min(5,D.time.length);
    g.fillStyle='rgba(255,255,255,.2)';rr(g,x+32,800,w-64,n*48+24,36);g.fill();
    for(var i=0;i<n;i++){
      var yy=800+12+i*48+34,dn=i===0?'Сегодня':new Date(D.time[i]+'T12:00:00').toLocaleDateString('ru-RU',{weekday:'long'});
      g.fillStyle='#fff';g.textAlign='left';g.font=fnt(BF2,30);g.fillText(dn.charAt(0).toUpperCase()+dn.slice(1),x+64,yy);
      wicon(g,wk(D.weather_code[i]),x+w/2+10,yy-12,46,true);
      g.textAlign='right';g.fillText(Math.round(D.temperature_2m_max[i])+'°',x+w-64,yy);g.globalAlpha=.7;g.fillText(Math.round(D.temperature_2m_min[i])+'°',x+w-140,yy);g.globalAlpha=1;
    }
    g.textAlign='center';g.globalAlpha=.75;g.font=fnt(BF2,24);g.fillText('Данные: Open-Meteo.com',x+w/2,SH-20);g.globalAlpha=1;
  }else{
    wicon(g,'cloud',x+w/2,400,170,true);
    g.fillStyle='#fff';g.textAlign='center';g.font=fnt(BF2,48);
    if(WX.s==='load'||WX.s==='idle'){g.fillText('Загружаю погоду…',x+w/2,640)}
    else{
      g.fillText('Нет данных о погоде',x+w/2,640);g.font=fnt(BF2,32);g.globalAlpha=.9;g.fillText('Проверь интернет и нажми «Обновить»',x+w/2,696,w-64);g.globalAlpha=1;
      g.fillStyle='rgba(255,255,255,.92)';rr(g,x+w/2-150,760,300,100,50);g.fill();g.fillStyle='#2b6cb0';g.font=fnt(BF2,38);g.fillText('Обновить',x+w/2,824);
      list.push({x:x+w/2-150,y:760,w:300,h:100,act:'wxr'});
    }
  }
}
function drawSet(g,x,w,list){
  g.fillStyle='#f6eff3';g.fillRect(x,0,w,SH);appbar(g,x,w,'Настройки',list,'#151215','#fff');
  var px=x+48,pw=w-96,py=156,ph=360;
  g.save();g.shadowColor='rgba(60,10,40,.25)';g.shadowBlur=30;g.shadowOffsetY=10;g.fillStyle='#fff';rr(g,px,py,pw,ph,36);g.fill();g.restore();
  cover(g,WPS[st.wall],px,py,pw,ph,36);
  g.fillStyle='#2a1020';g.textAlign='left';g.font=fnt(BF2,42);g.fillText('Обои',px,py+ph+80);
  g.textAlign='right';g.fillStyle='#8a6e7a';g.font=fnt(BF2,28);g.fillText('Нажми на картинку',px+pw,py+ph+78);
  var cols=4,gap=20,tw=(pw-gap*(cols-1))/cols,th=tw*1.3,y0=py+ph+110;
  for(var i=0;i<WALLS.length;i++){
    var tx=px+(i%cols)*(tw+gap),ty=y0+((i/cols)|0)*(th+gap);
    cover(g,WPS[i],tx,ty,tw,th,26);
    if(i===st.wall){g.strokeStyle='#ff5c9a';g.lineWidth=8;rr(g,tx,ty,tw,th,26);g.stroke();
      g.fillStyle='#ff5c9a';g.beginPath();g.arc(tx+tw-30,ty+30,22,0,Math.PI*2);g.fill();g.strokeStyle='#fff';g.lineWidth=5;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(tx+tw-40,ty+30);g.lineTo(tx+tw-32,ty+38);g.lineTo(tx+tw-19,ty+22);g.stroke()}
    list.push({x:tx,y:ty,w:tw,h:th,act:'wall',i:i});
  }
}
var CK=[['AC','±','%','÷'],['7','8','9','×'],['4','5','6','−'],['1','2','3','+'],['0','.','=']];
var calc={cur:'0',prev:null,op:null,fresh:false};
function nfmt(n){if(!isFinite(n))return 'Ошибка';var t=String(parseFloat(n.toPrecision(10)));if(t.indexOf('e')>=0)t=n.toExponential(3);return t}
function calcDo(a,b,op){return op==='+'?a+b:op==='−'?a-b:op==='×'?a*b:b===0?NaN:a/b}
function calcPress(k){
  var c=calc;if(c.cur==='Ошибка'&&k!=='AC'){dirty=true;return}
  if(k>='0'&&k<='9'){if(c.fresh||c.cur==='0'){c.cur=k;c.fresh=false}else if(c.cur.replace(/[-.]/g,'').length<9)c.cur+=k}
  else if(k==='.'){if(c.fresh){c.cur='0.';c.fresh=false}else if(c.cur.indexOf('.')<0)c.cur+='.'}
  else if(k==='AC'){c.cur='0';c.prev=null;c.op=null;c.fresh=false}
  else if(k==='±'){if(c.cur!=='0')c.cur=c.cur.charAt(0)==='-'?c.cur.slice(1):'-'+c.cur}
  else if(k==='%'){c.cur=nfmt(parseFloat(c.cur)/100);c.fresh=true}
  else if(k==='='){if(c.op!==null&&c.prev!==null){c.cur=nfmt(calcDo(c.prev,parseFloat(c.cur),c.op));c.op=null;c.prev=null;c.fresh=true}}
  else{if(c.op!==null&&c.prev!==null&&!c.fresh){c.cur=nfmt(calcDo(c.prev,parseFloat(c.cur),c.op))}c.prev=parseFloat(c.cur);c.op=k;c.fresh=true;if(c.cur==='Ошибка'){c.prev=null;c.op=null}}
  dirty=true;
}
function drawCalc(g,x,w,list){
  g.fillStyle='#17131a';g.fillRect(x,0,w,SH);appbar(g,x,w,'Калькулятор',list,'#17131a','#fff');
  var t=calc.cur.replace('.',','),n=t.length;g.textAlign='right';g.fillStyle='#fff';g.font=fnt(DF,n>9?110:n>7?140:180);g.fillText(t,x+w-48,400,w-96);
  var gap=16,bw=(w-96-gap*3)/4,bh=104,y0=448;
  CK.forEach(function(row,r){var c=0;row.forEach(function(k){
    var span=k==='0'?2:1,bx=x+48+c*(bw+gap),bwid=span*bw+(span-1)*gap,by=y0+r*(bh+gap),isOp='÷×−+='.indexOf(k)>=0,act=isOp&&k!=='='&&calc.op===k&&calc.fresh;
    g.fillStyle=act?'#fff':isOp?'#ff6fa5':r===0&&c<3?'#d9d2dc':'#2f2833';rr(g,bx,by,bwid,bh,bh/2);g.fill();
    g.fillStyle=act?'#ff6fa5':r===0&&c<3?'#17131a':'#fff';g.textAlign='center';g.font=fnt(BF2,52);g.fillText(k,bx+bwid/2,by+bh/2+18);
    list.push({x:bx,y:by,w:bwid,h:bh,act:'calc',k:k});c+=span;
  })});
}
function drawHeart(g,cx,cy,t){var s=1+.12*Math.sin(t/160),k=10*s;g.save();g.translate(cx-12*k,cy-12*k);g.scale(k,k);g.fillStyle='hsl('+hue()+',100%,89%)';g.fill(HEART);g.restore()}
function drawInner(t){
  var g=gI;hits.i=[];g.clearRect(0,0,IW,SH);g.fillStyle='#000';g.fillRect(0,0,IW,SH);
  if(!st.on)return;
  if(st.boot){drawHeart(g,IW/2,SH/2,t);return}
  if(!st.unlocked){drawLock(g,0,800,hits.i);drawWallEmpty(g,800,800)}
  else{drawHome(g,0,800,hits.i);if(st.app>=0)drawAny(g,800,800,st.app,hits.i);else drawWallEmpty(g,800,800)}
  g.fillStyle='rgba(0,0,0,.6)';g.fillRect(792,0,16,SH);
}
function drawOuter(t){
  var g=gO;hits.o=[];g.fillStyle='#000';g.fillRect(0,0,OW,SH);
  if(!st.on)return;
  if(st.boot){drawHeart(g,OW/2,SH/2,t);return}
  if(!st.unlocked)drawLock(g,0,OW,hits.o);
  else if(st.app>=0)drawAny(g,0,OW,st.app,hits.o);
  else drawHome(g,0,OW,hits.o);
}
function redraw(t){drawInner(t||0);drawOuter(t||0);if(texI){texI.needsUpdate=true;texO.needsUpdate=true}}
function loadImgs(){loadWalls(true);C.forEach(function(c){if(c.im)return;c.im=new Image();c.im.onload=function(){dirty=true};c.im.src=c.img})}
if(document.fonts&&document.fonts.load){document.fonts.load('600 100px Oswald');document.fonts.load('600 40px Manrope');document.fonts.ready.then(function(){dirty=true})}

/* state changes */
function ui(){$('#hint').classList.toggle('off',st.on)}
function power(){
  if(st.on){st.on=false;st.boot=false;st.unlocked=false;st.app=-1;st.sy=0}
  else{st.on=true;st.boot=true;animUntil=performance.now()+1100;setTimeout(function(){if(st.on&&st.boot){st.boot=false;dirty=true}},1100)}
  dirty=true;ui();panel();
}
function unlock(){st.unlocked=true;st.sy=0;dirty=true;loadWx()}
function runHit(h){
  if(h.act==='unlock')unlock();
  else if(h.act==='app'){st.app=h.i;sel=h.i;st.sy=0;dirty=true;if(h.i===C.length)loadWx(true);panel()}
  else if(h.act==='wall'){st.wall=h.i;setInk();dirty=true}
  else if(h.act==='calc')calcPress(h.k);
  else if(h.act==='wxr')loadWx(true);
  else if(h.act==='back'){st.app=-1;st.sy=0;dirty=true;panel()}
}
function hitAt(p){var l=p.inner?hits.i:hits.o;for(var k=0;k<l.length;k++){var h=l[k];if(p.x>=h.x&&p.x<=h.x+h.w&&p.y>=h.y&&p.y<=h.y+h.h)return h}return null}
$('#pwr2').onclick=power;
$('#foldbtn').onclick=function(){st.folded=!st.folded;target=st.folded?1:0;this.textContent=st.folded?'раскрыть':'сложить'};

/* three.js scene */
var renderer,scene,camera,controls,model,mInner,mOuter,btnHit,texI,texO,mixer,action,clip;
var ray,mv,inited=false,glbReq=null,prog=0,target=0,ep=0,raf=0,frameT=0,clockT=0,camX=0,pd=null;
var PBTN=[.0855,.054,-.0005];
function glFail(t){glmsg.innerHTML='<p>'+t+'</p>'}
function glbOK(b){return b&&b.byteLength>12&&new Uint32Array(b,0,1)[0]===0x46546C67}
function loadScript(src){return new Promise(function(ok,no){var s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.appendChild(s)})}
function fetchGLB(){
  if(!glbReq)glbReq=fetch('assets/phone.glb').then(function(r){if(!r.ok)throw 0;return r.arrayBuffer()}).then(function(b){if(!glbOK(b))throw 0;return b})
    .catch(function(){return loadScript('assets/phone-glb.js').then(function(){var s=atob(window.__PHONE_B64),u=new Uint8Array(s.length);for(var i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return u.buffer})});
  return glbReq;
}
function makeEnv(){
  var es=new THREE.Scene(),c=document.createElement('canvas');c.width=2;c.height=128;
  var g=c.getContext('2d'),gr=g.createLinearGradient(0,0,0,128);gr.addColorStop(0,'#ffe3ee');gr.addColorStop(.45,'#7d5a6c');gr.addColorStop(1,'#1a1217');g.fillStyle=gr;g.fillRect(0,0,2,128);
  var t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;
  es.add(new THREE.Mesh(new THREE.SphereGeometry(10,32,16),new THREE.MeshBasicMaterial({map:t,side:THREE.BackSide})));
  function panel(w,h,x,y,z,k){var m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({side:THREE.DoubleSide}));m.material.color.setScalar(k);m.position.set(x,y,z);m.lookAt(0,0,0);es.add(m)}
  panel(8,3,0,7,2,6);panel(3,6,-7,2,3,3);panel(3,6,7,1,4,3);panel(6,2,0,2,-8,2);panel(5,5,0,-6,0,.6);
  var pm=new THREE.PMREMGenerator(renderer),rt=pm.fromScene(es,.02);pm.dispose();return rt.texture;
}
function mkTex(c){var t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.flipY=false;t.anisotropy=renderer.capabilities.getMaxAnisotropy();return t}
function bindScreen(m,t){var mt=m.material;mt.color.set(0x000000);mt.emissive.set(0xffffff);mt.emissiveMap=t;mt.emissiveIntensity=1;mt.needsUpdate=true}
function glSize(){
  var w=glwrap.clientWidth,h=glwrap.clientHeight;if(!w||!h||!renderer)return;
  renderer.setSize(w,h,false);camera.aspect=w/h;
  var a=w/h;camera.fov=a<1.3?2*Math.atan(Math.tan(14*Math.PI/180)*1.3/a)*180/Math.PI:28;camera.updateProjectionMatrix();
}
function pick(e){
  if(!model)return null;var r=cv.getBoundingClientRect();
  mv.set((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1);ray.setFromCamera(mv,camera);
  var o=[btnHit];if(ep<.02)o.push(mInner);else if(ep>.98)o.push(mOuter);
  var h=ray.intersectObjects(o,false)[0];if(!h)return null;
  if(h.object===btnHit)return{btn:true};
  var inner=h.object===mInner;return{inner:inner,x:h.uv.x*(inner?IW:OW),y:h.uv.y*SH};
}
function appHere(p){return st.on&&st.unlocked&&st.app>=0&&st.app<C.length&&(!p.inner||p.x>=800)}
function initGL(){
  if(inited)return;inited=true;
  if(!window.THREE||!THREE.GLTFLoader||!THREE.OrbitControls){glFail('Не загрузилась библиотека 3D. Проверьте интернет.');return}
  try{renderer=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){glFail('Ваш браузер не показывает 3D.');return}
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));renderer.outputEncoding=THREE.sRGBEncoding;
  scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(28,1.2,.02,5);
  scene.environment=makeEnv();
  var key=new THREE.DirectionalLight(0xffffff,.6);key.position.set(.3,.6,.8);scene.add(key);scene.add(new THREE.AmbientLight(0xffffff,.25));
  btnHit=new THREE.Mesh(new THREE.BoxGeometry(.012,.07,.016),new THREE.MeshBasicMaterial({visible:false}));btnHit.position.set(PBTN[0],PBTN[1],PBTN[2]);scene.add(btnHit);
  ray=new THREE.Raycaster();mv=new THREE.Vector2();
  /* our handlers go first, so a drag on the screen scrolls the site instead of turning the phone */
  cv.addEventListener('pointerdown',function(e){
    var p=pick(e);pd={p:p,x:e.clientX,y:e.clientY,moved:false,sy:st.sy};
    if(p&&!p.btn)controls.enabled=false;
  });
  cv.addEventListener('pointermove',function(e){
    if(!pd){var q=pick(e);cv.style.cursor=(q&&(q.btn||hitAt(q)||appHere(q)))?'pointer':'grab';return}
    if(Math.hypot(e.clientX-pd.x,e.clientY-pd.y)>6)pd.moved=true;
    if(pd.moved&&pd.p&&!pd.p.btn){
      var q2=pick(e);
      if(q2&&q2.inner===pd.p.inner){
        var dy=q2.y-pd.p.y;
        if(appHere(pd.p)){st.sy=pd.sy-dy;dirty=true}
        else if(st.on&&!st.unlocked&&dy<-200)unlock();
      }
    }
  });
  function up(){
    if(!pd)return;var p=pd.p,moved=pd.moved;pd=null;controls.enabled=true;
    if(!p||moved)return;
    if(p.btn)power();else{var h=hitAt(p);if(h)runHit(h)}
  }
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',function(){pd=null;controls.enabled=true});
  cv.addEventListener('wheel',function(e){
    var p=pick(e);if(p&&!p.btn&&appHere(p)){st.sy+=e.deltaY*2;dirty=true;e.preventDefault();e.stopImmediatePropagation()}
  },{passive:false});
  controls=new THREE.OrbitControls(camera,cv);
  controls.enableDamping=true;controls.dampingFactor=.08;controls.enablePan=false;controls.enableZoom=false;
  controls.minPolarAngle=.2;controls.maxPolarAngle=Math.PI-.2;controls.target.set(0,.057,0);
  camera.position.set(.085,.07,.285);glSize();
  fetchGLB().then(function(buf){
    new THREE.GLTFLoader().parse(buf,'',onModel,function(){glFail('Не удалось прочитать 3D-модель.')});
  }).catch(function(){glFail('Не удалось загрузить 3D-модель. Откройте сайт через Live Server.')});
}
function onModel(gltf){
  model=gltf.scene;scene.add(model);
  model.traverse(function(o){
    if(o.isMesh){o.frustumCulled=false;if(o.name==='Front_Screen')mInner=o;if(o.name==='Back_Screen')mOuter=o}
  });
  if(!mInner||!mOuter){glFail('В модели не нашлись экраны.');return}
  texI=mkTex(cvI);texO=mkTex(cvO);bindScreen(mInner,texI);bindScreen(mOuter,texO);
  if(gltf.animations&&gltf.animations.length){
    clip=gltf.animations[0];mixer=new THREE.AnimationMixer(model);action=mixer.clipAction(clip);action.play();action.paused=true;
  }
  loadImgs();redraw(0);glmsg.hidden=true;
  if(stage.classList.contains('on')&&!raf)raf=requestAnimationFrame(frame);
}
function frame(t){
  raf=requestAnimationFrame(frame);
  var dt=Math.min(.05,(t-frameT)/1000||0);frameT=t;
  if(prog!==target){var d=dt/1.6;prog=target>prog?Math.min(target,prog+d):Math.max(target,prog-d)}
  ep=prog*prog*(3-2*prog);
  if(action){action.time=ep*clip.duration;mixer.update(0)}
  var dx=.041*ep-camX;camX+=dx;camera.position.x+=dx;controls.target.x+=dx;
  if(t-clockT>10000){clockT=t;dirty=true}
  if(dirty||t<animUntil){dirty=false;redraw(t)}
  controls.update();renderer.render(scene,camera);
  var v=new THREE.Vector3(PBTN[0],PBTN[1],PBTN[2]).project(camera);
  pingEl.style.display=(!st.on&&camera.position.z>.03)?'block':'none';
  pingEl.style.left=((v.x*.5+.5)*glwrap.clientWidth)+'px';pingEl.style.top=((-v.y*.5+.5)*glwrap.clientHeight)+'px';
}

/* side panel */
function panel(){
  var ex=$('#ex');$('.stage-in').classList.toggle('solo',st.app<0||st.app>=C.length);setTimeout(glSize,0);
  if(st.app<0||st.app>=C.length){ex.innerHTML='';return}
  var c=C[st.app];
  ex.innerHTML='<h3>'+c.n+'</h3><p class="tag">'+c.t+'</p><dl><dt>Роль</dt><dd>'+c.role+'</dd><dt>Задача</dt><dd>'+c.task+'</dd><dt>Результат</dt><dd>'+c.res+'</dd></dl><div class="row"><button class="btn ghost sm" id="pv">назад</button><button class="btn sm" id="nx">дальше</button></div>';
  $('#pv').onclick=function(){go(-1)};$('#nx').onclick=function(){go(1)};
}
function go(d){if(st.app<0||st.app>=C.length)return;st.app=(st.app+d+C.length)%C.length;sel=st.app;st.sy=0;dirty=true;panel()}
function openStage(i){
  sel=i;if(st.on&&st.unlocked){st.app=i;st.sy=0}
  stage.classList.add('on');document.body.style.overflow='hidden';
  loadImgs();initGL();glSize();panel();ui();dirty=true;
  if(model&&!raf)raf=requestAnimationFrame(frame);
}
function closeStage(){stage.classList.remove('on');document.body.style.overflow='';cancelAnimationFrame(raf);raf=0}
$('#open3d').onclick=function(){openStage(0)};$('#close3d').onclick=closeStage;
addEventListener('resize',glSize);if(window.ResizeObserver)new ResizeObserver(glSize).observe(glwrap);
addEventListener('keydown',function(e){if(!stage.classList.contains('on'))return;if(e.key==='Escape')closeStage();if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)});
if('IntersectionObserver' in window){var pf=new IntersectionObserver(function(es){if(es[0].isIntersecting){pf.disconnect();fetchGLB().catch(function(){glbReq=null})}},{rootMargin:'400px'});pf.observe($('#cases'))}
if(window.__TEST)window.__ui={st:st,C:C,drawInner:drawInner,drawOuter:drawOuter,hits:hits,cvI:cvI,cvO:cvO,loadImgs:loadImgs,runHit:runHit,hitAt:hitAt};


/* extras: aurora, orbs follow, process */
function aurora(cv,o){
  var c=cv.getContext('2d'),W=2,H=2,vis=true;
  function rs(){var r=cv.getBoundingClientRect();W=cv.width=Math.max(2,Math.ceil(r.width/8));H=cv.height=Math.max(2,Math.ceil(r.height/8))}
  function draw(t){
    if(!vis)return;
    var dark=root.getAttribute('data-theme')!=='light',hue=parseFloat(getComputedStyle(root).getPropertyValue('--h'))||340;
    c.clearRect(0,0,W,H);c.globalCompositeOperation=dark?'lighter':'source-over';
    for(var b=0;b<o.bands;b++){
      var hb=hue+(b%3-1)*12,base=H*(o.y+b*.06),amp=H*.1;
      for(var x=0;x<W;x++){
        var u=x/W,y=base+Math.sin(u*5+t*.0004*(1+b*.3)+b*2)*amp+Math.sin(u*11-t*.0006+b)*amp*.4,
        hg=H*(.3+.12*Math.sin(u*7+t*.0005+b*1.7)),
        a=(dark?.5:.42)*(.6+.4*Math.sin(u*9+t*.0007+b)),
        g=c.createLinearGradient(0,y-hg,0,y+hg*.25);
        g.addColorStop(0,'hsla('+hb+',100%,72%,0)');g.addColorStop(.75,'hsla('+hb+',100%,'+(dark?74:78)+'%,'+a+')');g.addColorStop(1,'hsla('+hb+',100%,88%,0)');
        c.fillStyle=g;c.fillRect(x,y-hg,1,hg*1.25);
      }
    }
  }
  rs();addEventListener('resize',function(){rs();draw(0)});
  if(window.IntersectionObserver)new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(cv);
  return{draw:draw,force:function(){vis=true;draw(0)}};
}
var AU=[];
[['#aur',{bands:4,y:.35}],['#aur2',{bands:3,y:.45}]].forEach(function(p){var e=$(p[0]);if(e)AU.push(aurora(e,p[1]))});
$$('.pillar').forEach(function(d){d.addEventListener('pointermove',function(e){var r=d.getBoundingClientRect();d.style.setProperty('--mx',(e.clientX-r.left)+'px');d.style.setProperty('--my',(e.clientY-r.top)+'px')})});
var bdg=$('#badge');if(bdg)bdg.onclick=function(){$('#copy').click()};
function stepsOn(){$$('#steps .step').forEach(function(s){s.classList.toggle('on',s.getBoundingClientRect().top<innerHeight*.65)})}
addEventListener('scroll',stepsOn,{passive:true});stepsOn();
if(rm){AU.forEach(function(a){a.force()})}else{
  (function loop(t){
    AU.forEach(function(a){a.draw(t)});
    requestAnimationFrame(loop);
  })(0);
}


/* ---------- decor: stars + bubbles ---------- */
function rnd(a,b){return a+Math.random()*(b-a)}
function stars(sel,n,still){var s=$(sel);if(!s)return;var w=document.createElement('div');w.className='sparks'+(still?' still':'');w.setAttribute('aria-hidden','true');
  var sizes=[8,8,12,12,16,24];
  for(var i=0;i<n;i++){var e=document.createElement('i');e.style.cssText='--x:'+rnd(2,98).toFixed(1)+'%;--y:'+rnd(4,94).toFixed(1)+'%;--s:'+sizes[Math.floor(rnd(0,sizes.length))]+'px;--d:'+rnd(5,9).toFixed(1)+'s;--dl:-'+rnd(0,9).toFixed(1)+'s';w.appendChild(e)}
  s.insertBefore(w,s.firstChild.nextSibling||null)}
function bubbles(sel,list){var s=$(sel);if(!s)return;var w=document.createElement('div');w.className='bubbles';w.setAttribute('aria-hidden','true');
  list.forEach(function(p,i){var b=document.createElement('b');b.style.cssText='--x:'+p[0]+'%;--y:'+p[1]+'%;--s:'+p[2]+'px;--d:'+(8+i*1.7).toFixed(1)+'s;--dl:-'+(i*2.3).toFixed(1)+'s;--dx:'+(i%2?16:-16)+'px';w.appendChild(b)});
  s.insertBefore(w,s.firstChild.nextSibling||null);
  var bs=Array.prototype.slice.call(w.querySelectorAll('b'));bs.forEach(function(b){b.style.opacity=0});
  function appear(b,d){if(rm){b.style.opacity=1;return}b.animate([{scale:.3,opacity:0},{scale:1,opacity:1}],{duration:1200,delay:d,easing:'cubic-bezier(.2,.8,.2,1)',fill:'forwards'})}
  function popB(b){
    if(b._p)return;b._p=1;var r=b.getBoundingClientRect(),q=w.getBoundingClientRect(),cx=r.left-q.left+r.width/2,cy=r.top-q.top+r.height/2,R=r.width/2;
    if(!rm&&b.animate){
      var pa=b.animate([{scale:1,opacity:1},{scale:1.25,opacity:.9,offset:.35},{scale:1.4,opacity:0}],{duration:260,fill:'forwards'});
      for(var i=0;i<10;i++){var d=document.createElement('i');d.className='drop';d.style.left=cx+'px';d.style.top=cy+'px';w.appendChild(d);var a=i/10*Math.PI*2+rnd(-.2,.2),L=R*rnd(1.1,1.6);
        d.animate([{transform:'translate(-50%,-50%) translate('+Math.cos(a)*R*.8+'px,'+Math.sin(a)*R*.8+'px) scale(1)',opacity:1},{transform:'translate(-50%,-50%) translate('+Math.cos(a)*L+'px,'+Math.sin(a)*L+'px) scale(.2)',opacity:0}],{duration:rnd(380,620),easing:'ease-out'}).onfinish=(function(e){return function(){e.remove()}})(d)}
      var ring=document.createElement('i');ring.className='ringp';ring.style.cssText='left:'+cx+'px;top:'+cy+'px;width:'+r.width+'px;height:'+r.width+'px';w.appendChild(ring);
      ring.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:.8},{transform:'translate(-50%,-50%) scale(1.5)',opacity:0}],{duration:380,easing:'ease-out'}).onfinish=function(){ring.remove()};
      setTimeout(function(){pa.cancel();b._p=0;appear(b,0)},6000+rnd(0,3000));
    }else{b.style.opacity=0;setTimeout(function(){b.style.opacity=1;b._p=0},6000)}
  }
  bs.forEach(function(b){b.addEventListener('pointerdown',function(e){e.preventDefault();popB(b)})});
  function start(){bs.forEach(function(b,i){appear(b,i*250)})}
  if('IntersectionObserver' in window){var o=new IntersectionObserver(function(es){if(es[0].isIntersecting){o.disconnect();start()}},{threshold:.15});o.observe(s)}else start()
}
stars('.hero',14,true);stars('.about',16);stars('.cases',12);stars('.process',10);stars('.sky',14);stars('.cta',16);
bubbles('.about',[[2,8,96],[91,6,72],[86,64,128],[45,86,48],[4,66,64],[60,3,40],[47,6,56],[47,44,32],[95,38,48],[23,90,40],[70,90,64],[1,40,40]]);
bubbles('.process',[[92,10,72],[96,64,48]]);

/* ---------- skills game: light up the constellation ---------- */
(function(){
  var sky=$('#sky');if(!sky)return;
  var D=[
    ['Figma',5,'Рисую интерфейсы, собираю компоненты и делаю кликабельные прототипы.',40,14,34,20],
    ['Tilda',5,'Верстаю сайты в Zero Block без шаблонного вида.',50,32,50,31],
    ['Webflow',4,'Настраиваю анимации, CMS и аккуратный адаптив.',60,14,66,20],
    ['Framer',4,'Собираю живые прототипы с плавными переходами.',67,54,72,45],
    ['After Effects',3,'Оживляю заставки, иконки и интерфейс.',50,78,50,58],
    ['Photoshop',4,'Обложки, баннеры, ретушь и коллажи на слоях и масках.',33,54,28,45]
  ];
  var X=[['Типографика',8,8,16,4],['Illustrator',22,34,84,4],['Blender',9,52,12,22],['HTML',24,72,14,66],['Sketch',8,82,88,22],
    ['Cinema 4D',92,8,50,6],['JavaScript',80,30,74,82],['Spline',92,52,26,82],['Notion',80,68,86,66],['Procreate',92,80,50,76]];
  var E=[[0,1],[1,2],[2,3],[3,4],[4,5],[5,0]];
  var ranks=['Новичок','Ученик','Ученик','Дизайнер','Дизайнер','Профи','Мастер'];
  var STAR='<svg viewBox="0 0 24 24"><path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z"/></svg>';
  var all=D.map(function(d,i){return{n:d[0],x:d[3],y:d[4],mx:d[5],my:d[6],ok:1}}).concat(X.map(function(d){return{n:d[0],x:d[1],y:d[2],mx:d[3],my:d[4],ok:0}}));
  var nodes=all.map(function(o,i){var b=document.createElement('button');b.type='button';b.className='node';b.dataset.i=i;
    b.style.cssText='--x:'+o.x+'%;--y:'+o.y+'%;--mx:'+o.mx+'%;--my:'+o.my+'%';b.innerHTML=STAR+'<span>'+o.n+'</span>';sky.appendChild(b);return b});
  var lit=[0,0,0,0,0,0],svg=$('#skylines'),lines=[],hist=null;
  var NS='http://www.w3.org/2000/svg';
  E.forEach(function(p){var l=document.createElementNS(NS,'line');svg.appendChild(l);lines.push(l)});
  function layout(){
    var W=sky.clientWidth,H=sky.clientHeight;svg.setAttribute('viewBox','0 0 '+W+' '+H);svg.setAttribute('width',W);svg.setAttribute('height',H);
    E.forEach(function(p,k){var a=nodes[p[0]],b=nodes[p[1]];var ax=a.offsetLeft,ay=a.offsetTop+a.firstElementChild.getBoundingClientRect().height/2,bx=b.offsetLeft,by=b.offsetTop+b.firstElementChild.getBoundingClientRect().height/2;
      var l=lines[k];l.setAttribute('x1',ax);l.setAttribute('y1',ay);l.setAttribute('x2',bx);l.setAttribute('y2',by)})
  }
  function burst(n){if(rm||!n.animate)return;var r=n.getBoundingClientRect(),q=sky.getBoundingClientRect(),cx=r.left-q.left+r.width/2,cy=r.top-q.top+n.firstElementChild.getBoundingClientRect().height/2;
    for(var i=0;i<10;i++){var s=document.createElement('i');s.className='pop';s.style.left=cx+'px';s.style.top=cy+'px';sky.appendChild(s);
      var a=i/10*Math.PI*2,d=rnd(40,88);s.animate([{transform:'translate(-50%,-50%) scale(.4)',opacity:1},{transform:'translate(calc(-50% + '+Math.cos(a)*d+'px),calc(-50% + '+Math.sin(a)*d+'px)) scale(1)',opacity:0}],{duration:rnd(600,900),easing:'ease-out'}).onfinish=(function(el){return function(){el.remove()}})(s)}}
  function show(i){var d=D[i];$('#skt').textContent=d[0];$('#skd').textContent=d[2];$$('#skp i').forEach(function(p,k){p.classList.toggle('on',k<d[1])})}
  function miss(i,nd){$('#skt').textContent=all[i].n;$('#skd').textContent='Этого навыка нет среди моих шести. Ищи те, что были в папках выше.';$$('#skp i').forEach(function(p){p.classList.remove('on')});
    nd.classList.remove('miss');void nd.offsetWidth;nd.classList.add('miss');clearTimeout(nd._t);nd._t=setTimeout(function(){nd.classList.remove('miss')},900)}
  var HEART='<svg viewBox="0 0 24 24"><path d="M12 21C5 15.5 2 12 2 8.5A5 5 0 0 1 12 6a5 5 0 0 1 10 2.5C22 12 19 15.5 12 21z"/></svg>';
  function hearts(){var box=$('#hearts');if(!box||rm||!box.animate)return;
    for(var i=0;i<14;i++)(function(i){setTimeout(function(){var h=document.createElement('i');h.innerHTML=HEART;h.style.left=rnd(28,72)+'%';h.style.width=h.style.height=rnd(16,40)+'px';box.appendChild(h);
      var dx=rnd(-72,72),dy=rnd(160,300);h.animate([{transform:'translate(0,0) scale(.4)',opacity:0},{opacity:1,offset:.2},{transform:'translate('+dx+'px,-'+dy+'px) scale(1)',opacity:0}],{duration:rnd(1600,2400),easing:'ease-out'}).onfinish=function(){h.remove()}},i*110)})(i)}
  function kissIt(){var v=$('#kissvid');if(!v)return;try{v.currentTime=0}catch(e){}var p=v.play();if(p&&p.catch)p.catch(function(){})}
  function update(announce){
    var n=lit.reduce(function(a,b){return a+b},0),was=!$('#win').hidden;
    $('#lv').textContent=n;$('#rank').textContent=ranks[n];$('#cnt').textContent=n;$('#xpf').style.width=(n/6*100)+'%';
    E.forEach(function(p,k){lines[k].classList.toggle('on',!!(lit[p[0]]&&lit[p[1]]))});
    sky.classList.toggle('done',n===6);$('#win').hidden=n!==6;
    if(n===6&&!was){setTimeout(function(){$('#win').scrollIntoView({behavior:rm?'auto':'smooth',block:'center'});kissIt()},900)}
  }
  nodes.forEach(function(nd,i){nd.addEventListener('click',function(){
    if(!all[i].ok){miss(i,nd);return}
    var fresh=!lit[i];lit[i]=1;nd.classList.add('lit');show(i);update();if(fresh){burst(nd);if(lit.every(Boolean))nodes.slice(0,6).forEach(function(x,k){setTimeout(function(){burst(x)},k*120)})}
  })});
  $('#kiss').onclick=kissIt;
  $('#skreset').onclick=function(){lit=[0,0,0,0,0,0];nodes.forEach(function(n){n.classList.remove('lit','miss')});$('#skt').textContent='Нажми на звезду';$('#skd').textContent='Нажимай на звёзды. Нужные открывают мой навык, лишние гаснут.';$$('#skp i').forEach(function(p){p.classList.remove('on')});update()};
  var gst=$('#gstage');
  function openG(){gst.classList.add('on');document.documentElement.style.overflow='hidden';layout();setTimeout(layout,60);setTimeout(layout,400)}
  function closeG(){gst.classList.remove('on');document.documentElement.style.overflow=''}
  $('#opengame').onclick=openG;$('#closegame').onclick=closeG;
  addEventListener('keydown',function(e){if(e.key==='Escape'&&gst.classList.contains('on'))closeG()});
  addEventListener('resize',layout);layout();setTimeout(layout,400);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(layout);
})();

/* ---------- skills: folder dividers ---------- */
(function(){
  var box=$('#folders');if(!box)return;var ps=$$('.fold',box),open=-1,back=$('#foldback');
  function layout(){
    var W=box.clientWidth,mob=W<761,T=mob?88:Math.max(176,Math.round(W*.19)),H=mob?24:40,S=mob?(W-T-H)/6:Math.min((W-T-H)/6,Math.max(104,Math.round(W*.085))),sl=mob?24:Math.min(72,Math.round(W*.04));
    box.style.setProperty('--S',S+'px');box.style.setProperty('--gx',(T+6*S+H+56)+'px');box.classList.toggle('opened',open>0);
    var sr=mob?8:sl;
    ps.forEach(function(p,k){var l,w,v;
      if(open<1){v=k?T+(k-1)*S:0;l=k?v-H:0;w=k===0?T:S+H}
      else if(k<open){v=k*sr;l=k?v-H:0;w=k?sr+H:sr}
      else if(k===open){v=open*sr;l=v-H;w=W-6*sr+(open===6?H:0)}
      else{v=W-H-(7-k)*sr;l=v-H;w=sr+H}
      p.style.left=l+'px';p.style.width=w+'px';
      p.classList.toggle('open',k===open&&open>0);p.classList.toggle('sliver',open>0&&k!==open);p.classList.toggle('rside',open>0&&k>open);p.classList.toggle('far',mob&&open>0&&k>0&&Math.abs(k-open)>1);
    });
    place();
    $$('.tab',box).forEach(function(t){t.setAttribute('aria-expanded',String(+t.getAttribute('data-open')===open))});
    back.hidden=open<1;
  }
  var IC=[null,[.5,.057,136/848],[.5,.047,118/848],[.5,.0105,100/640],[.5,.041,104/848],[.5,.047,132/848],[.5,.046,123/848]];
  function place(){
    var mm=parseFloat(getComputedStyle(box).getPropertyValue('--m'))||28,S=parseFloat(box.style.getPropertyValue('--S'))||160;
    var bw=S-4-mm,bh=box.clientHeight-96;
    ps.forEach(function(p,k){var im=p.querySelector('.fold__img');if(!im||!IC[k])return;
      if(p.classList.contains('open')){im.style.cssText='';return}
      var nw=im.naturalWidth,nh=im.naturalHeight;if(!nw||bw<=0)return;
      var c=IC[k],s0=Math.max(bw/nw,bh/nh),dw=s0*nw,dh=s0*nh;
      var iw=Math.max(40,Math.min(96,bw-8-44)),z=Math.max(1,iw/(c[2]*dw),(bh-12)/(dh*(1-c[1])));
      var W2=z*dw,H2=z*dh,x=bw-8-iw/2-c[0]*W2,y=12-c[1]*H2;
      x=Math.min(0,Math.max(bw-W2,x));y=Math.min(0,Math.max(bh-H2,y));
      im.style.cssText='width:'+W2+'px;height:'+H2+'px;left:'+x+'px;top:'+y+'px;max-width:none;object-fit:fill';
    });
  }
  $$('.fold__img',box).forEach(function(i){i.addEventListener('load',place)});
  function go(n){open=(open===n)?-1:n;layout()}
  $$('.tab',box).forEach(function(t){t.addEventListener('click',function(e){e.stopPropagation();go(+t.getAttribute('data-open'))})});
  ps.forEach(function(p,k){p.addEventListener('click',function(){
    if(k===0&&open>0){open=-1;layout();return}
    if(k>0&&open!==k){open=k;layout()}
  })});
  back.addEventListener('click',function(){open=-1;layout()});
  addEventListener('keydown',function(e){if(open<1||$('#gstage').classList.contains('on'))return;if(e.key==='Escape'){open=-1;layout()}else if(e.key==='ArrowRight'&&open<6){open++;layout()}else if(e.key==='ArrowLeft'&&open>1){open--;layout()}});
  addEventListener('resize',layout);layout();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(layout);

})();

})();
