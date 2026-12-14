(() => {
  function init() {
    if (document.getElementById('gearlock-intro')) return;
    const style = document.createElement('style');
    style.textContent = `#gearlock-intro{position:fixed;inset:0;z-index:99999;background:#11140f;display:grid;place-items:center;overflow:hidden;transition:opacity .45s}#gearlock-art{position:relative;width:min(100vw,75dvh);aspect-ratio:3/4;max-height:100dvh;background:url('StartupScreen.png') center/contain no-repeat}#gearlock-glow{position:absolute;left:44%;top:45%;width:12%;height:11%;border-radius:50%;background:#00ff88;filter:blur(16px);mix-blend-mode:screen;animation:gearlock-pulse 2s infinite alternate;pointer-events:none}#gearlock-enter{position:absolute;inset:0;width:100%;height:100%;border:0;background:transparent;cursor:pointer;box-shadow:none}#gearlock-enter:focus-visible{outline:3px solid gold;outline-offset:-5px}#gearlock-ring{position:absolute;left:15%;top:27%;width:70%;aspect-ratio:1;border:2px dashed #e8ba63;border-radius:50%;opacity:0;pointer-events:none}#gearlock-intro.unlocking #gearlock-ring{opacity:.8;animation:gearlock-turn 1.25s ease-in-out forwards}#gearlock-intro.unlocking #gearlock-glow{animation:none;opacity:.85}#gearlock-intro.depart{opacity:0}@keyframes gearlock-pulse{from{opacity:.08}to{opacity:.45}}@keyframes gearlock-turn{to{transform:rotate(120deg);opacity:0}}@media(prefers-reduced-motion:reduce){#gearlock-glow,#gearlock-ring{animation:none!important}#gearlock-intro{transition:none}}`;
    document.head.append(style);
    const intro = document.createElement('div');
    intro.id='gearlock-intro'; intro.setAttribute('role','dialog'); intro.setAttribute('aria-label','Gearlock opening screen'); intro.setAttribute('aria-modal','true');
    intro.innerHTML='<div id="gearlock-art"><div id="gearlock-glow"></div><div id="gearlock-ring"></div><button id="gearlock-enter" aria-label="Tap to begin Gearlock"></button></div>';
    const main=document.querySelector('main'); if(main) main.inert=true;
    document.body.append(intro);
    const enter=document.getElementById('gearlock-enter');
    enter.addEventListener('click',()=>{
      if(enter.disabled)return; enter.disabled=true; intro.classList.add('unlocking');
      try { if(typeof unlockAudio==='function') unlockAudio().then(ok=>{if(ok && typeof tone==='function'){[180,240,320,150].forEach((f,i)=>tone(f,i*.16,.12,.12,'triangle'));tone(95,.72,.3,.2,'triangle');}}).catch(()=>{}); } catch(e){}
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      setTimeout(()=>{intro.classList.add('depart');setTimeout(()=>{intro.remove();if(main)main.inert=false;document.getElementById('play')?.focus();},reduced?0:450);},reduced?0:1250);
    });
    const art=new Image(); art.onerror=()=>{enter.textContent='Tap to begin';enter.style.color='gold';enter.style.fontSize='24px';};art.src='StartupScreen.png';
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
