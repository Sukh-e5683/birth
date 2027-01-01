const music = document.getElementById("bgm");

// Start bgm on first pointer interaction (more immediate on touch devices)
window.addEventListener("pointerdown", () => {
  music.play().catch(()=>{});
}, { once:true, passive:true });

// GSAP timeline
const tl = gsap.timeline({ delay: 0.6 });

tl.to(".line1", { opacity: 1, y: -6, duration: 1.2, ease: "power2.out" })
  .to(".line2", { opacity: 1, y: -6, duration: 1.2, ease: "power2.out" }, "-=0.6")
  .to(".name", { opacity: 1, scale: 1.08, duration: 1.6, ease: "elastic.out(1,0.5)" })
  .to(".wish", { opacity: 1, duration: 1.4 })
  .to(".btn", { opacity: 1, y: -8, duration: 1 });

// Button click to open cake page
const btn = document.querySelector(".btn");
btn.addEventListener("click", () => {
  window.location.href = "cake.html";
});

// particles (soft floating lights)
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let w, h;
function resize() {
  w = canvas.width = innerWidth;
  h = canvas.height = innerHeight;
}
resize();
addEventListener("resize", resize);

const dots = Array.from({length: 80}, () => ({
  x: Math.random()*w,
  y: Math.random()*h,
  r: Math.random()*2+1,
  d: Math.random()*0.5+0.2
}));

function animate() {
  ctx.clearRect(0,0,w,h);
  dots.forEach(p=>{
    ctx.beginPath();
    ctx.fillStyle = "rgba(255,192,203,0.6)";
    ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fill();
    p.y -= p.d;
    if(p.y < -5) {
      p.y = h+5;
      p.x = Math.random()*w;
    }
  });
  requestAnimationFrame(animate);
}
animate();


