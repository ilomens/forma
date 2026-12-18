/* ===== КОНТАКТЫ: телефон + чат. Твои данные — в CFG ниже ===== */
(function(){
const CFG={
  tg:'ilomper',
  vk:'https://vk.com/',            // ← впиши сюда ссылку на свой ВКонтакте
  email:'viktoriaserba4@gmail.com',
  bot:{token:'9099247611:AAFahPGAPfrTALN3Uri3sWM2_KIK3VvGyNk',chatId:'1369324953'} // Telegram-бот @SvyazVBot: сообщения с сайта приходят тебе в Telegram
};
const $=s=>document.querySelector(s),sec=$('#contact');if(!sec)return;
const svg=$('#phsvg'),cam=$('#phcam'),hand=$('#phhand'),c1=$('#phc1'),c2=$('#phc2');
let VH=760;const SHIFT=300,B={x:312,y:522},REST={x:337,y:316},LC=250,L=215;
const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
let vbW=1400,narrow=false,PF=.2,PY=0,c=0,st='idle',t0=0,pose={x:REST.x,y:REST.y,rot:0},from=null,th=-1.1,om=0,last=0,vis=false,raf=0,cT=null,cF=0,cS=0;
const ease=u=>u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2,lerp=(a,b,u)=>a+(b-a)*u;
const hang=t=>({x:B.x+L*Math.sin(t),y:B.y+L*Math.cos(t),rot:90-t*180/Math.PI});

/* narrow = телефон и планшет вертикально. Там масштаб считается от ширины экрана
   (а не от высоты секции), поэтому телефон крупный, а высота секции в CSS подогнана под текст.
   PF — где по горизонтали висит трубка после ответа (меньше = левее). */
function fit(){
  const W=sec.clientWidth,H=sec.clientHeight;if(!W||!H)return;
  narrow=W<820||(W<1200&&W/H<1.15);
  if(narrow){const s=W*(W<761?.0022:.00168);VH=H/s;PF=W<761?.08:.12;PY=W<761?70:90}
  else{VH=760;PF=.2;PY=0}
  vbW=VH*W/H;
  svg.setAttribute('viewBox','0 0 '+vbW.toFixed(1)+' '+VH.toFixed(1));render()}
function cord(H){const ch=Math.hypot(H.x-B.x,H.y-B.y),sag=Math.max(0,LC-ch)*.9,C={x:(B.x+H.x)/2,y:(B.y+H.y)/2+sag},N=140,P=[];let len=0,pr;
  for(let i=0;i<=N;i++){const u=i/N,a=1-u,p={x:a*a*B.x+2*a*u*C.x+u*u*H.x,y:a*a*B.y+2*a*u*C.y+u*u*H.y};
    let tx=2*a*(C.x-B.x)+2*u*(H.x-C.x),ty=2*a*(C.y-B.y)+2*u*(H.y-C.y);const tl=Math.hypot(tx,ty)||1;tx/=tl;ty/=tl;
    if(pr)len+=Math.hypot(p.x-pr.x,p.y-pr.y);pr=p;P.push([p,tx,ty])}
  const turns=len/12;let d='';
  P.forEach(([p,tx,ty],i)=>{const f=2*Math.PI*turns*i/N,co=Math.cos(f),si=Math.sin(f);d+=(i?'L':'M')+(p.x+tx*co*6-ty*si*8).toFixed(1)+' '+(p.y+ty*co*6+tx*si*8).toFixed(1)});
  c1.setAttribute('d',d);c2.setAttribute('d',d)}
function render(){
  const pre=vbW/2-460,post=vbW*PF-B.x;
  cam.setAttribute('transform','translate('+lerp(pre,post,c).toFixed(1)+' '+lerp(-PY,-SHIFT,c).toFixed(1)+')');
  hand.setAttribute('transform','translate('+pose.x.toFixed(1)+' '+pose.y.toFixed(1)+') rotate('+pose.rot.toFixed(1)+')');
  cord({x:pose.x,y:pose.y})}
function camTo(v,delay){cF=c;cT=v;cS=performance.now()+delay}
function frame(now){
  if(!vis){raf=0;return}
  const dt=Math.min(.033,(now-last)/1000||.016),e=now-t0;last=now;
  if(st==='idle'){const on=!reduce&&now%2000<900;sec.classList.toggle('ringing',on);pose={x:REST.x,y:REST.y+(on?Math.sin(now/17)*.8:0),rot:on?Math.sin(now/22)*2.4:0}}
  else if(st==='lift'){const u=Math.min(1,e/350),k=ease(u);pose={x:REST.x-8*k,y:REST.y-36*k,rot:-12*k};if(u>=1){from=pose;st='toss';t0=now}}
  else if(st==='toss'){const u=Math.min(1,e/600),H=hang(th),p=u*u,q=ease(u);pose={x:lerp(from.x,H.x,p),y:lerp(from.y,H.y,p),rot:lerp(from.rot,H.rot,q)};if(u>=1){st='swing';om=narrow?.5:1.2}}
  else if(st==='swing'){om+=(-15*Math.sin(th)-1.1*om)*dt;th+=om*dt;pose=hang(th)}
  else if(st==='reset'){const u=Math.min(1,e/800),k=ease(u);pose={x:lerp(from.x,REST.x,k),y:lerp(from.y,REST.y,k),rot:lerp(from.rot,0,k)};if(u>=1)st='idle'}
  if(cT!==null){const u=Math.min(1,(now-cS)/1100);if(u>=0)c=lerp(cF,cT,ease(u));if(u>=1)cT=null}
  render();raf=requestAnimationFrame(frame)}
function answer(){if(st!=='idle')return;st='lift';t0=performance.now();th=narrow?.05:-1.1;sec.classList.remove('ringing');sec.classList.add('is-answered');camTo(1,300);svg.setAttribute('aria-label','Положить трубку')}
function hangup(){if(st!=='swing'&&st!=='toss')return;from=pose;st='reset';t0=performance.now();sec.classList.remove('is-answered');camTo(0,0);svg.setAttribute('aria-label','Ответить на звонок')}
svg.addEventListener('click',e=>{if(st==='idle')answer();else if(e.target.closest('#phhand'))hangup()});
svg.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();st==='idle'?answer():hangup()}});
$('#bye')?.addEventListener('click',hangup);
new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis&&!raf)raf=requestAnimationFrame(frame)},{threshold:.15}).observe(sec);
addEventListener('resize',fit);
/* секция меняет высоту (после ответа на звонок) — пересчитываем масштаб на каждом кадре анимации */
if(window.ResizeObserver)new ResizeObserver(()=>fit()).observe(sec);
fit();

/* копирование почты */
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',()=>{
  if(b.classList.contains('is-ok'))return;
  const html=b.innerHTML;
  (navigator.clipboard?navigator.clipboard.writeText(b.dataset.copy):Promise.reject()).catch(()=>{}).finally(()=>{
    b.textContent='Скопировано ✓';b.classList.add('is-ok');
    setTimeout(()=>{b.innerHTML=html;b.classList.remove('is-ok')},1800)})}));

/* отправка сообщения: Telegram-бот (если задан) → иначе на почту через FormSubmit */
const TG_HINT={401:'токен бота неверный или отозван',400:'Telegram не нашёл чат: проверь chatId',403:'бот не может тебе написать: открой его в Telegram и нажми Start'};
async function tg(text){
  try{const r=await fetch('https://api.telegram.org/bot'+CFG.bot.token+'/sendMessage',{method:'POST',body:new URLSearchParams({chat_id:String(CFG.bot.chatId),text})});
    const j=await r.json();if(j.ok)return{ok:true};
    console.error('Telegram не принял сообщение:',j);return{ok:false,err:(TG_HINT[j.error_code]||'ошибка Telegram')+' ('+(j.description||j.error_code)+')'}}
  catch(e){console.error('Telegram:',e);return{ok:false,err:'нет связи с api.telegram.org (интернет, блокировка Telegram или сайт открыт не через http)'}}}
async function mail(o){
  try{const r=await fetch('https://formsubmit.co/ajax/'+CFG.email,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({name:o.name||'Гость сайта',contact:o.contact||'не указан',message:o.text,_subject:'Сообщение с сайта-портфолио',_template:'table'})});
    const j=await r.json().catch(()=>({}));return r.ok&&String(j.success)!=='false'}catch(e){return false}}
/* возвращает {ok, via:'telegram'|'mail', err} */
async function send(o){
  const text='💌 Сообщение с сайта\nИмя: '+(o.name||'—')+'\nКак ответить: '+(o.contact||'—')+'\n\n'+o.text;
  let err='';
  if(CFG.bot.token&&CFG.bot.chatId){const t=await tg(text);if(t.ok)return{ok:true,via:'telegram'};err=t.err}
  if(await mail(o))return{ok:true,via:'mail'};
  return{ok:false,err:err||'почта не подтверждена (нажми Activate в письме от FormSubmit)'}}
window.contactTest=()=>send({name:'Тест',contact:'—',text:'Проверка связи с сайта'}).then(r=>(console.log(r),r));

/* форма на странице 3 */
const f=$('#mform');
if(f)f.addEventListener('submit',async e=>{e.preventDefault();const st=$('#mst'),d=new FormData(f);st.textContent='Отправляю…';
  const res=await send({name:d.get('name'),contact:d.get('contact'),text:d.get('text')});
  if(res.ok){st.textContent='Готово! Я отвечу в течение дня.';f.reset()}else st.innerHTML='Не получилось отправить. Напиши мне в <a href="https://t.me/'+CFG.tg+'" target="_blank" rel="noopener">Telegram</a>.'});

/* чат-телефон справа сбоку */
const cw=$('#cw'),log=$('#cwlog'),inp=$('#cwin');let step=0,first='';
const say=(t,who)=>{const m=document.createElement('div');m.className='cw__m '+who;m.innerHTML=t;log.appendChild(m);log.scrollTop=log.scrollHeight;return m};
function open(v){cw.classList.toggle('open',v);if(v){if(!log.children.length)say('Привет! Я Виктория 💌 Напиши, какой сайт тебе нужен, и я отвечу.','bot');setTimeout(()=>inp.focus(),400)}}
$('#cwfab').onclick=()=>open(!cw.classList.contains('open'));$('#cwx').onclick=()=>open(false);
document.querySelectorAll('[data-chat]').forEach(b=>b.addEventListener('click',()=>open(true)));
$('#cwform').addEventListener('submit',async e=>{e.preventDefault();const v=inp.value.trim();if(!v)return;inp.value='';say(v.replace(/</g,'&lt;'),'me');
  if(step===0){first=v;step=1;setTimeout(()=>say('Как мне тебе ответить? Оставь свой Telegram или почту 🌸','bot'),500)}
  else{step=2;const w=say('Отправляю…','bot');const res=await send({name:'Чат на сайте',contact:v,text:first});
    w.innerHTML=res.ok?'Отправлено! Я отвечу тебе в течение дня ✨':'Не получилось отправить. Напиши мне напрямую: <a href="https://t.me/'+CFG.tg+'" target="_blank" rel="noopener">@'+CFG.tg+'</a>';step=0}});
})();
