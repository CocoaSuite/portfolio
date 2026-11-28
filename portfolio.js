const data={"name":"Утробин Д. С","headline":"Работы с 2023 по 2026","bio":"Environment Arts & Level Design","about":"a.k.a [hazmat_sy](https://x.com/hazmat_sy)","email":"utrobindanil1@mail.ru","projects":[{"title":"Skyrise","section":"work","link":"","logo":"","category":"@ alrage, 2026","description":"","images":["assets/8ff139d1-bdb1-42c2-825d-b6f6f1245c59.png","assets/8a46189e-013c-48e1-ad11-4daf21c8e9ea.png","assets/f608fdde-6f1b-4ae1-acfd-682e8da9cb03.png"]},{"title":"CocoaSurface","section":"software","link":"https://cocoasuite.github.io/cocoasuite/surface/","logo":"assets/8ffee395-813f-4989-8acd-3b1ce0fa5b89.svg","category":"","description":"Кастомное решение для запечки. Комбинирует в себе функции Substance Painter'а и Marmoset Toolbag: \n- Скругление углов на уровне шейдера\n- Автораспознование цилиндров с правильной запечкой их крышек","images":["assets/c39c5872-3baf-4fe6-82c6-b52af34846c7.png","assets/2e84e4c7-10e8-44bb-8752-9ce20ea04b5f.png","assets/dbf93107-3949-44d3-8162-6ade0a5a4581.png"]},{"title":"CocoaShot","section":"software","link":"https://cocoasuite.github.io/cocoasuite/shot/","logo":"assets/152db797-fad1-481a-a011-cf92d11a4711.svg","category":"","description":"Базовый быстрый аналог Photoshop. Позволяет быстро редактировать изображения.","images":["assets/30a74cdd-97a3-4505-9866-002018a7d40e.png"]},{"title":"CocoaCanvas","section":"software","link":"https://cocoasuite.github.io/cocoacanvas/","logo":"assets/94735ec3-2f3e-471e-9e51-54f2b473399f.svg","category":"","description":"Figma но в вашем кармане. Работает в браузере, на компьютере, телефоне и планшете.","images":["assets/ac2f6c16-9fa4-465f-b7ef-ba712d883feb.png"]},{"title":"The Shopping Spree - Trim Sheets","section":"work","link":"","logo":"","category":"@ no time! ; 2026","description":"Это полностью тримы.","images":["assets/abb93626-c54c-4c13-8006-574231096203.jpg","assets/05099a33-4248-4af0-a18e-c314f9aee843.jpg"]},{"title":"The Shopping Spree!","section":"work","link":"","logo":"","category":"@ no time! ; 2026","description":"","images":["assets/768c9c41-da45-4e4f-8e33-2114f0ea7f29.jpg","assets/17548a6f-fc9c-4b2d-b40e-cc7a57278847.jpg"]},{"title":"Неаннонсированный проект","section":"work","link":"","logo":"","category":"Env. Art, 2026","description":"","images":["assets/50ab3d3e-5a38-4af2-9c3c-fd747e80dffa.jpg","assets/1bb6e0eb-9b33-4a37-bae2-36745fb4dad7.png","assets/216ab284-593b-453b-a327-9c635413a0f2.jpg"]},{"title":"Rainbow Friends - Roblox, Chapter 2","section":"work","link":"","logo":"","category":"@Roy & Charcle ; 2023","description":"Самый большой проект. 1.579.989.423 посещений! [Stats](https://www.rolimons.com/game/7991339063)\nОдна из самых популярных франшиз в Roblox.\n","images":["assets/5ee0e059-f265-418c-9057-10818a6eebb4.png","assets/7ad1451a-23c8-41e6-b86c-90221c5a2e75.jpg","assets/a2fd102a-5486-4bea-a430-300d5ef5bde3.jpg","assets/b3327b35-583f-4fca-b133-441f2618c32b.jpg"]}]};
function markdown(target,text){
  const d=document;
  target.replaceChildren();
  function inline(parent,s){
    const rx=/(\*\*[^*\n]+\*\*|__[^_\n]+__|\*[^*\n]+\*|_[^_\n]+_|~~[^~\n]+~~|\x60[^\x60\n]+\x60|\[[^\]\n]+\]\([^\s)]+\))/g;
    let last=0;
    for(const m of s.matchAll(rx)){
      parent.append(d.createTextNode(s.slice(last,m.index)));
      const t=m[0],link=t.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      let e;
      if(link){
        try{const u=new URL(link[2]);if(['https:','http:','mailto:'].includes(u.protocol)){e=d.createElement('a');e.href=u.href;e.textContent=link[1];e.rel='noopener noreferrer';if(u.protocol!=='mailto:')e.target='_blank'}}catch{}
      }else{
        const kind=t.startsWith('**')||t.startsWith('__')?'strong':t.startsWith('~~')?'del':t.startsWith('\x60')?'code':'em';
        const n=kind==='strong'||kind==='del'?2:1;e=d.createElement(kind);e.textContent=t.slice(n,-n);
      }
      parent.append(e||d.createTextNode(t));last=m.index+t.length;
    }
    parent.append(d.createTextNode(s.slice(last)));
  }
  let list=null,para=null,code=null;
  for(const line of String(text||'').replace(/\r\n?/g,'\n').split('\n')){
    if(/^\x60{3}/.test(line)){if(code){code=null}else{const pre=d.createElement('pre');code=d.createElement('code');pre.append(code);target.append(pre)}list=para=null;continue}
    if(code){code.textContent+=(code.textContent?'\n':'')+line;continue}
    if(!line.trim()){list=para=null;continue}
    const h=line.match(/^(#{1,6})\s+(.+)$/),li=line.match(/^\s*([-+*]|\d+\.)\s+(.+)$/),quote=line.match(/^>\s?(.*)$/);
    if(h){list=para=null;const e=d.createElement('h'+Math.min(h[1].length+2,6));inline(e,h[2]);target.append(e);continue}
    if(/^\s*(---|\*\*\*|___)\s*$/.test(line)){list=para=null;target.append(d.createElement('hr'));continue}
    if(li){para=null;const kind=/^\d/.test(li[1])?'ol':'ul';if(!list||list.tagName.toLowerCase()!==kind){list=d.createElement(kind);target.append(list)}const e=d.createElement('li');inline(e,li[2]);list.append(e);continue}
    list=null;
    if(quote){para=null;const e=d.createElement('blockquote');inline(e,quote[1]);target.append(e);continue}
    if(!para){para=d.createElement('p');target.append(para)}else para.append(d.createElement('br'));inline(para,line);
  }
}

const $=x=>document.getElementById(x);let views=[],pos=0;
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e},show=(id,on)=>$(id).classList.toggle('hidden',!on);
function render(){document.title=data.name+' — Portfolio';$('brand').textContent=data.name.toUpperCase()+'.';$('headline').textContent=data.headline;$('bio').textContent=data.bio;markdown($('aboutText'),data.about||data.bio);$('copyright').textContent='© '+new Date().getFullYear()+' '+data.name;show('contact',!!data.email);$('contact').textContent=data.email;$('contact').href='mailto:'+data.email;renderGallery('work','grid','count');renderGallery('software','softwareGrid','softwareCount')}
function renderGallery(section,gridId,countId){const software=section==='software',projects=data.projects.filter(p=>(p.section==='software'?'software':'work')===section),grid=$(gridId);$(countId).textContent=projects.length+' '+(projects.length===1?'project':'projects');grid.replaceChildren();if(!projects.length){const e=el('div','empty'),inner=el('div');inner.append(el('strong','',software?'Software projects will appear here.':'Selected projects will appear here.'),el('p','',software?'Applications, tools and development projects.':'A collection of work, in progress.'));e.append(inner);grid.append(e)}for(const p of projects){const article=el('article',software?'software-card':'');if(software&&p.logo){const mark=el('div','wordmark'),img=el('img');img.src=p.logo;img.alt=p.title+' wordmark';img.loading='lazy';mark.append(img);article.append(mark)}if(p.images.length||!software){const cover=el('button','cover');cover.setAttribute('aria-label','View '+p.title+' images');if(p.images.length){const img=el('img');img.src=previewSource(p.images[0]);img.alt=p.title;img.loading=grid.children.length===0&&section==='work'?'eager':'lazy';img.decoding='async';cover.append(img);cover.onclick=()=>{openGallery(p.images,cover,p.title)}}else{cover.textContent='No image';cover.disabled=true}article.append(cover)}article.append(el('h3','',p.title),el('div','muted',p.category+(p.images.length>1?' · '+p.images.length+' images':'')));const md=el('div','desc markdown');markdown(md,p.description);article.append(md);try{const url=new URL(p.link);if(['http:','https:'].includes(url.protocol)){const link=el('a','project-link','View project');link.href=url.href;link.target='_blank';link.rel='noopener noreferrer';article.append(link)}}catch{}grid.append(article)}}
let opener=null,swipeStart=null,slides=[];
const previewSource=path=>inlinePreviews[path]||path.replace(/\.[^.]+$/,'-slide.webp');
const predecoded=new Map();
function predecode(path){
  if(predecoded.has(path))return predecoded.get(path);
  const img=new Image();img.className='gallery-slide hidden';img.alt='Project image';img.src=previewSource(path);img.decoding='sync';
  predecoded.set(path,img);
  if(img.decode)img.decode().catch(()=>{});
  return img;
}
function openGallery(images,button,title){
  views=images;pos=0;opener=button;
  slides=views.map((path,i)=>{const img=predecode(path);img.alt=title+' — image '+(i+1);img.classList.add('hidden');return img});
  $('slideStage').replaceChildren(...slides);
  $('viewer').setAttribute('aria-label',title+' image gallery');show('viewer',true);document.body.classList.add('viewer-open');view();$('exit').focus();
}
function closeGallery(){show('viewer',false);document.body.classList.remove('viewer-open');$('slideStage').replaceChildren();slides=[];opener?.focus();opener=null}
function view(){
  if(!views.length)return;
  slides.forEach((img,i)=>img.classList.toggle('hidden',i!==pos));
  $('counter').textContent=(pos+1)+' / '+views.length;
  $('prev').disabled=$('next').disabled=views.length<2;
  $('originalLink').href=views[pos];
}
function step(delta){if(views.length>1){pos=(pos+delta+views.length)%views.length;view()}}
$('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1);$('exit').onclick=closeGallery;
$('slideStage').addEventListener('touchstart',e=>{if(e.touches.length===1)swipeStart={x:e.touches[0].clientX,y:e.touches[0].clientY};else swipeStart=null},{passive:true});
$('slideStage').addEventListener('touchend',e=>{if(swipeStart&&e.changedTouches.length===1){const t=e.changedTouches[0],dx=t.clientX-swipeStart.x,dy=t.clientY-swipeStart.y;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)step(dx<0?1:-1)}swipeStart=null},{passive:true});
$('slideStage').addEventListener('touchcancel',()=>{swipeStart=null},{passive:true});
document.addEventListener('keydown',e=>{if($('viewer').classList.contains('hidden'))return;if(e.key==='Escape')closeGallery();if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1);if(e.key==='Tab'){const buttons=[...$('viewer').querySelectorAll('button:not(:disabled),a[href]')];if(e.shiftKey&&document.activeElement===buttons[0]){e.preventDefault();buttons.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===buttons.at(-1)){e.preventDefault();buttons[0].focus()}}});
render();
const warm=()=>data.projects.forEach(p=>p.images.forEach(predecode));
if('requestIdleCallback' in window)requestIdleCallback(warm,{timeout:1000});else setTimeout(warm,0);
