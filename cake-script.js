// Fireworks audio element will be played when cake is cut
const fireworksAudio = document.getElementById('fireworks-audio');

// Particles animation
const canvas = document.getElementById("cake-particles");
const ctx = canvas.getContext("2d");
const confettiCanvas = document.getElementById('confetti-canvas');
const confettiCtx = confettiCanvas ? confettiCanvas.getContext('2d') : null;
let w, h;
function resize() {
  w = canvas.width = innerWidth;
  h = canvas.height = innerHeight;
  if(confettiCanvas){ confettiCanvas.width = innerWidth; confettiCanvas.height = innerHeight; }
}
resize();
addEventListener("resize", resize);

// adapt particle count for performance on small screens
const baseDotCount = innerWidth < 600 ? 30 : 60;
const dots = Array.from({length: baseDotCount}, () => ({
  x: Math.random()*w,
  y: Math.random()*h,
  r: Math.random()*1.5+0.5,
  d: Math.random()*0.3+0.15
}));

function animateParticles() {
  ctx.clearRect(0,0,w,h);
  dots.forEach(p=>{
    ctx.beginPath();
    ctx.fillStyle = "rgba(251,207,232,0.5)";
    ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fill();
    p.y -= p.d;
    if(p.y < -5) {
      p.y = h+5;
      p.x = Math.random()*w;
    }
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();

// GSAP timeline for cake scene entrance
const cakeTl = gsap.timeline();
cakeTl.to(".cake-hint", {opacity: 1, duration: 1, delay: 0.5});

// Cake cutting animation
const cakeMain = document.querySelector(".cake-main");
const knife = document.querySelector(".knife");
const candles = document.querySelectorAll(".candle .fire");
const slice1 = document.getElementById("slice1");
const slice2 = document.getElementById("slice2");
const backBtn = document.querySelector(".back-btn");

let cut = false;

// Use pointerdown for immediate response on touch devices (avoids 300ms click delay)
cakeMain.addEventListener("pointerdown", cutCake, { passive: true });
cakeMain.addEventListener("click", cutCake);

function cutCake() {
  if(cut) return;
  cut = true;
  
  const cutTl = gsap.timeline();
  const photoContainer = document.querySelector(".photo-container");
  
  // Knife comes down
  cutTl.to(knife, {
    opacity: 1,
    y: 80,
    duration: 0.8,
    ease: "power2.in"
  }, 0);
  
  // Slices fly out + Photo zoom in simultaneously (smooth flow)
  cutTl.to(slice1, {
    opacity: 1,
    x: -150,
    rotationZ: -30,
    duration: 1.2,
    ease: "cubic.out"
  }, 0.3, "sliceStart");
  
  cutTl.to(slice2, {
    opacity: 1,
    x: 150,
    rotationZ: 30,
    duration: 1.2,
    ease: "cubic.out"
  }, 0.3, "sliceStart");
  
  // Photo zooms in smoothly while slices are cutting (starts same time)
  cutTl.to(photoContainer, {
    opacity: 1,
    scale: 1,
    duration: 1.3,
    ease: "cubic.out",
    onStart: () => {
      // play fireworks sound when photo reveals
      try{
        if(fireworksAudio){
          fireworksAudio.currentTime = 0;
          fireworksAudio.loop = true;
          fireworksAudio.play().catch(()=>{});
        }
      }catch(e){}
    }
  }, 0.3, "sliceStart");
  
  // Candles blow out
  cutTl.to(candles, {
    opacity: 0,
    scale: 0,
    duration: 0.4,
    stagger: 0.08
  }, 0.4);
  
  // Start continuous confetti (smooth, stable)
  startConfetti();
  
  // Show back button smoothly after everything
  cutTl.to(backBtn, {
    opacity: 1,
    y: 0,
    duration: 0.8,
    ease: "elastic.out(1, 0.5)"
  }, 1.5);
}

// Back button functionality
backBtn.addEventListener("click", () => {
  window.location.href = "letter.html";
});

// Continuous confetti on canvas (stable, smooth)
let confettiParticles = [];
let confettiRunning = false;
function startConfetti(){
  if(!confettiCtx || confettiRunning) return;
  confettiRunning = true;
  confettiParticles = [];
  const colors = ["#f9a8d4", "#f472b6", "#fbcfe8", "#ec4899", "#fbbf24"];
  const count = innerWidth < 600 ? 40 : 80;
  for(let i=0;i<count;i++){
    confettiParticles.push({
      x: Math.random()*innerWidth,
      y: Math.random()*-innerHeight,
      w: 6 + Math.random()*10,
      h: 6 + Math.random()*6,
      vx: -1 + Math.random()*2,
      vy: 1 + Math.random()*3,
      rot: Math.random()*360,
      rotSpeed: -3 + Math.random()*6,
      color: colors[Math.floor(Math.random()*colors.length)],
      sway: Math.random()*0.02 + 0.01
    });
  }
  requestAnimationFrame(confettiLoop);
}

function confettiLoop(){
  if(!confettiCtx) return;
  confettiCtx.clearRect(0,0,confettiCanvas.width, confettiCanvas.height);
  for(let p of confettiParticles){
    p.x += p.vx + Math.sin(p.y * p.sway) * 0.6;
    p.y += p.vy;
    p.rot += p.rotSpeed;
    confettiCtx.save();
    confettiCtx.translate(p.x, p.y);
    confettiCtx.rotate(p.rot * Math.PI / 180);
    confettiCtx.fillStyle = p.color;
    confettiCtx.fillRect(-p.w/2, -p.h/2, p.w, p.h);
    confettiCtx.restore();
    if(p.y > confettiCanvas.height + 20){
      p.y = -10 - Math.random()*confettiCanvas.height*0.3;
      p.x = Math.random()*confettiCanvas.width;
      p.vx = -1 + Math.random()*2;
      p.vy = 1 + Math.random()*3;
    }
  }
  requestAnimationFrame(confettiLoop);
}

// Prefetch letter assets to speed up navigation (warm the cache)
function prefetchLetterAssets(){
  try{
    fetch('letter.html', {cache: 'force-cache'}).catch(()=>{});
    fetch('letter-style.css', {cache: 'force-cache'}).catch(()=>{});
    fetch('letter-script.js', {cache: 'force-cache'}).catch(()=>{});
  }catch(e){}
}
// schedule a short idle prefetch so first paint isn't blocked
setTimeout(prefetchLetterAssets, 700);
