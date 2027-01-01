// Simple 3-player controller with CD spin, seek, 10s skip
const audios = [document.getElementById('audio-0'), document.getElementById('audio-1'), document.getElementById('audio-2')];
const playBtns = document.querySelectorAll('.play-btn');
const backBtns = document.querySelectorAll('.back10');
const fwdBtns = document.querySelectorAll('.fwd10');
const seeks = document.querySelectorAll('.seek');
const cds = [document.getElementById('cd-1'), document.getElementById('cd-2'), document.getElementById('cd-3')];

let rafIds = [null, null, null];

function formatTime(t){
  if(isNaN(t)) return '0:00';
  const m = Math.floor(t/60), s = Math.floor(t%60); return `${m}:${s.toString().padStart(2,'0')}`;
}

function updateSeek(i){
  const a = audios[i];
  if(!a.duration) return;
  const pct = (a.currentTime / a.duration) * 100;
  seeks[i].value = pct;
}

function startRAF(i){
  function loop(){
    updateSeek(i);
    rafIds[i] = requestAnimationFrame(loop);
  }
  if(!rafIds[i]) rafIds[i] = requestAnimationFrame(loop);
}
function stopRAF(i){ if(rafIds[i]){ cancelAnimationFrame(rafIds[i]); rafIds[i]=null; } }

// Ensure only one audio plays at a time
function pauseAllExcept(index){
  audios.forEach((a,idx)=>{
    if(idx!==index){ a.pause(); cds[idx].classList.remove('spin'); stopRAF(idx); playBtns[idx].textContent = '▶'; }
  });
}

playBtns.forEach((btn, idx)=>{
  btn.addEventListener('pointerdown', ()=>{
    const a = audios[idx];
    if(a.paused){
      pauseAllExcept(idx);
      a.play().catch(()=>{});
      cds[idx].classList.add('spin');
      btn.textContent = '⏸';
      startRAF(idx);
    }else{
      a.pause();
      cds[idx].classList.remove('spin');
      btn.textContent = '▶';
      stopRAF(idx);
    }
  }, {passive:true});
});

backBtns.forEach((b, idx)=> b.addEventListener('pointerdown', ()=>{ const a=audios[idx]; a.currentTime = Math.max(0, a.currentTime - 10); updateSeek(idx); }, {passive:true}));

fwdBtns.forEach((b, idx)=> b.addEventListener('pointerdown', ()=>{ const a=audios[idx]; a.currentTime = Math.min(a.duration||0, a.currentTime + 10); updateSeek(idx); }, {passive:true}));

seeks.forEach((s, idx)=>{
  let dragging=false;
  s.addEventListener('input', (e)=>{
    const pct = Number(e.target.value);
    const a = audios[idx];
    if(a.duration){ a.currentTime = (pct/100) * a.duration; }
  });
});

// Update seek ranges and handle ended event
audios.forEach((a, idx)=>{
  a.addEventListener('ended', ()=>{
    cds[idx].classList.remove('spin');
    playBtns[idx].textContent = '▶';
    stopRAF(idx);
    seeks[idx].value = 0;
  });
  a.addEventListener('loadedmetadata', ()=>{
    // set initial positions
    updateSeek(idx);
  });
});

// mobile: touch friendly large controls already
// prefetch audio metadata for snappy seek
audios.forEach(a=>a.load());

// Accessibility: keyboard control for play buttons
playBtns.forEach((b, idx)=>{ b.tabIndex = 0; b.addEventListener('keydown', (e)=>{ if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.click(); } }); });

// Optional: sync cd image with audio (rotation speed by playbackRate)
function setSpinSpeed(idx){
  const a = audios[idx];
  if(!a) return;
  const speed = 1 + (a.playbackRate - 1);
  cds[idx].style.animationDuration = `${6 / speed}s`;
}
audios.forEach((a, idx)=> a.addEventListener('ratechange', ()=> setSpinSpeed(idx)));
