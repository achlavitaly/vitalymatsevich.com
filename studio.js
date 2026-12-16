const bar=document.querySelector('.site-header');
const shade=()=>bar.toggleAttribute('data-scrolled',window.scrollY>12);
shade(); window.addEventListener('scroll',shade,{passive:true});
const toggle=document.querySelector('.lang-switch a:not([aria-current])');
toggle.addEventListener('click',()=>{let current=[...document.querySelectorAll('section[id]')].reverse().find(s=>s.getBoundingClientRect().top<=innerHeight*.22);toggle.hash=current?current.id:'';});
if(document.querySelector("dialog")){
const dialog=document.querySelector('dialog'), video=dialog.querySelector('video');
for(const b of document.querySelectorAll('[data-clip]')){
 b.onclick=()=>{
  document.querySelector('#film-title').textContent=b.dataset.title;
  const o=document.querySelector('#original'); o.hidden=!b.dataset.url; if(b.dataset.url)o.href=b.dataset.url;
  video.poster=b.querySelector('img').src;
  video.src=(document.documentElement.lang==='he'?'../':'')+'media/'+b.dataset.clip+'.mp4';
  video.style.aspectRatio='9 / 16';
  dialog.showModal();
  video.play().catch(()=>{});
 };
}
dialog.addEventListener('close',()=>{video.pause();video.removeAttribute('src');video.load()});
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});

}