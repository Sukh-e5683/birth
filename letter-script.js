const openBtn = document.getElementById('openBtn');
const flap = document.querySelector('.envelope .flap');
const paper = document.getElementById('paper');
const confettiCanvas = document.getElementById('letter-confetti');
const backLink = document.getElementById('to-player-btn');
const ctx = confettiCanvas.getContext('2d');

function resize() { confettiCanvas.width = innerWidth; confettiCanvas.height = innerHeight; }
resize(); addEventListener('resize', resize);

// Use pointerdown for instant response on touch devices
openBtn.addEventListener('pointerdown', () => {
  const swipe = document.getElementById('swipe-audio');
  const fire = document.getElementById('fireworks-audio');
  const music = document.getElementById('music-audio');

  // Try to "unlock" fire and music playback by briefly playing+pausing them now
  // so later .play() after the reveal won't be blocked by autoplay policies.
  try{
    if(fire){ fire.play().then(()=>{ fire.pause(); fire.currentTime = 0; }).catch(()=>{}); }
    if(music){ music.play().then(()=>{ music.pause(); music.currentTime = 0; }).catch(()=>{}); }
  }catch(e){}

  // Start swipe sound for reveal
  try{ if(swipe){ swipe.currentTime = 0; swipe.play().catch(()=>{}); } }catch(e){}

  // Start confetti immediately (visual during reveal)
  startLetterConfetti();

  // Build a timeline for the reveal. We'll create it with relative timings
  // and then set its total duration to match the swipe audio duration when available.
  const tl = gsap.timeline();
  // flap (majority of reveal)
  tl.to('.envelope .flap', { rotationX: -140, duration: 0.6, transformOrigin: 'top center', ease: 'power3.out' }, 0);
  // paper appears slightly after flap starts
  tl.to(paper, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'power3.out' }, 0.1);
  // photo pop near the end
  tl.from('.letter-photo', { scale: 0.85, duration: 0.4, ease: 'back.out(1.2)' }, 0.55);

  // If swipe has a known duration, set timeline duration to match; otherwise listen
  // for metadata and for the 'ended' event to trigger fireworks+music.
  const applyDuration = (dur) => {
    if(dur && isFinite(dur) && dur > 0.05) {
      try{ tl.duration(dur); }catch(e){}
    }
  };

  if(swipe && isFinite(swipe.duration) && swipe.duration > 0) {
    applyDuration(swipe.duration);
  } else if(swipe) {
    // if metadata loads later, update duration
    const onMeta = () => { applyDuration(swipe.duration); swipe.removeEventListener('loadedmetadata', onMeta); };
    swipe.addEventListener('loadedmetadata', onMeta);
  }

  // When the swipe ends, start fireworks and background music together (both loop)
  const onSwipeEnd = () => {
    try{
      if(fire){ fire.currentTime = 0; fire.loop = true; fire.play().catch(()=>{}); }
      if(music){ music.currentTime = 0; music.loop = true; music.play().catch(()=>{}); }
    }catch(e){}
    // remove listener (defensive)
    if(swipe) swipe.removeEventListener('ended', onSwipeEnd);
    
    // Hide open button and show back link
    openBtn.classList.add('hidden');
    backLink.classList.add('show');
  };
  if(swipe) swipe.addEventListener('ended', onSwipeEnd);

  // disable to prevent repeat
  openBtn.disabled = true;
});

// Continuous confetti for letter scene
let confettiParticles = [];
let running = false;
function startLetterConfetti(){
  if(running) return; running = true;
  confettiParticles = [];
  const colors = ['#f9a8d4','#f472b6','#fbcfe8','#ec4899','#fbbf24'];
  const count = innerWidth < 600 ? 30 : 60;
  for(let i=0;i<count;i++){
    confettiParticles.push({
      x: Math.random()*confettiCanvas.width,
      y: Math.random()*-confettiCanvas.height,
      size: 6 + Math.random()*8,
      color: colors[Math.floor(Math.random()*colors.length)],
      rotation: Math.random()*360,
      speedX: -1 + Math.random()*2,
      speedY: 1 + Math.random()*3,
      tilt: Math.random()*0.5
    });
  }
  runConfettiLoop();
}

function runConfettiLoop(){
  ctx.clearRect(0,0,confettiCanvas.width, confettiCanvas.height);
  confettiParticles.forEach(p=>{
    p.x += p.speedX;
    p.y += p.speedY;
    p.rotation += p.tilt*5;
    // draw rectangle confetti
    ctx.save();
    ctx.translate(p.x,p.y);
    ctx.rotate(p.rotation * Math.PI / 180);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size*0.6);
    ctx.restore();
    // recycle
    if(p.y > confettiCanvas.height + 20) {
      p.y = -10 - Math.random()*confettiCanvas.height*0.3;
      p.x = Math.random()*confettiCanvas.width;
    }
  });
  requestAnimationFrame(runConfettiLoop);
}
