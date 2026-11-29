'use strict';
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
function closeMenu(){
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded','false');
  toggle.setAttribute('aria-label','Мәзірді ашу');
}
toggle.addEventListener('click',()=>{
  const open=toggle.getAttribute('aria-expanded')!=='true';
  toggle.setAttribute('aria-expanded',String(open));
  toggle.setAttribute('aria-label',open?'Мәзірді жабу':'Мәзірді ашу');
  nav.classList.toggle('open',open);
});
nav.addEventListener('click',event=>{if(event.target.closest('a'))closeMenu();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&nav.classList.contains('open')){closeMenu();toggle.focus();}});
document.addEventListener('click',event=>{if(!event.target.closest('.site-header'))closeMenu();});
window.matchMedia('(min-width: 901px)').addEventListener('change',event=>{if(event.matches)closeMenu();});
const copyButton=document.querySelector('.copy-link');
let toastTimeout;
if(copyButton)copyButton.addEventListener('click',async()=>{
  const url=new URL('index.html',window.location.href).href;
  try{
    if(navigator.clipboard&&window.isSecureContext){
      await navigator.clipboard.writeText(url);
    }else{
      const field=document.createElement('textarea');
      field.value=url;field.setAttribute('readonly','');
      field.style.position='fixed';field.style.opacity='0';
      document.body.append(field);field.select();
      const copied=document.execCommand('copy');field.remove();
      if(!copied)throw new Error('copy unavailable');
    }
    const toast=document.querySelector('.toast');
    toast.textContent='Сілтеме көшірілді';toast.classList.add('visible');
    clearTimeout(toastTimeout);toastTimeout=setTimeout(()=>toast.classList.remove('visible'),3000);
  }catch{
    const fallback=document.querySelector('.copy-fallback');
    fallback.hidden=false;fallback.textContent='Сілтемені қолмен көшіріңіз: '+url;
  }
});

const tickerButton=document.querySelector('.ticker-toggle');
if(tickerButton)tickerButton.addEventListener('click',()=>{
  const paused=tickerButton.getAttribute('aria-pressed')!=='true';
  tickerButton.setAttribute('aria-pressed',String(paused));
  tickerButton.setAttribute('aria-label',paused?'Жылжымалы жолды жалғастыру':'Жылжымалы жолды тоқтату');
  tickerButton.closest('.ticker').classList.toggle('is-paused',paused);
});
