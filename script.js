const loader = document.getElementById("loader");
window.addEventListener("load", () => setTimeout(() => loader.classList.add("hidden"), 650));

const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");
navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", open);
  navToggle.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
});
document.querySelectorAll(".nav-links a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
}));

const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => navbar.classList.toggle("scrolled", window.scrollY > 30));

const typedText = document.getElementById("typed-text");
const phrases = ["Creative Developer", "AI & ML Enthusiast", "Problem Solver", "Future AI Engineer"];
let phraseIndex = 0, charIndex = 0, deleting = false;
function type() {
  const phrase = phrases[phraseIndex];
  charIndex += deleting ? -1 : 1;
  typedText.textContent = phrase.slice(0, charIndex);
  let delay = deleting ? 45 : 85;
  if (!deleting && charIndex === phrase.length) { deleting = true; delay = 1500; }
  if (deleting && charIndex === 0) { deleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; delay = 350; }
  setTimeout(type, delay);
}
type();

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      if (entry.target.classList.contains("skill-card")) entry.target.style.setProperty("--level", entry.target.dataset.level + "%");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: .14 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

const sections = [...document.querySelectorAll("main section[id]")];
const navItems = [...document.querySelectorAll(".nav-links a")];
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(item => item.classList.toggle("active", item.getAttribute("href") === "#" + entry.target.id));
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => sectionObserver.observe(section));

const cursorGlow = document.querySelector(".cursor-glow");
window.addEventListener("pointermove", event => {
  cursorGlow.style.left = event.clientX + "px";
  cursorGlow.style.top = event.clientY + "px";
});

const heroVisual = document.getElementById("hero-visual");
const profile3d = document.getElementById("profile-3d");
heroVisual.addEventListener("pointermove", event => {
  const rect = heroVisual.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - .5;
  const y = (event.clientY - rect.top) / rect.height - .5;
  profile3d.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 12}deg)`;
});
heroVisual.addEventListener("pointerleave", () => profile3d.style.transform = "rotateY(0) rotateX(0)");

const profileCard = document.getElementById("profile-card-3d");
profileCard.addEventListener("pointermove", event => {
  const rect = profileCard.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - .5;
  const y = (event.clientY - rect.top) / rect.height - .5;
  profileCard.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
});
profileCard.addEventListener("pointerleave", () => profileCard.style.transform = "rotateY(0) rotateX(0)");

document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("pointermove", event => {
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - .5;
    const y = (event.clientY - rect.top) / rect.height - .5;
    card.style.transform = `translateY(-12px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
  });
  card.addEventListener("pointerleave", () => card.style.transform = "");
});

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let particles = [];
function resizeCanvas() {
  canvas.width = window.innerWidth * devicePixelRatio;
  canvas.height = window.innerHeight * devicePixelRatio;
  ctx.setTransform(devicePixelRatio,0,0,devicePixelRatio,0,0);
  const count = Math.min(55, Math.floor(window.innerWidth / 24));
  particles = Array.from({length:count}, () => ({
    x: Math.random()*window.innerWidth, y: Math.random()*window.innerHeight,
    vx:(Math.random()-0.5)*.18, vy:(Math.random()-0.5)*.18,
    r:Math.random()*1.5+.35, color:Math.random()>.5?"34,211,238":"139,92,246"
  }));
}
function drawParticles() {
  ctx.clearRect(0,0,window.innerWidth,window.innerHeight);
  particles.forEach((p,i) => {
    p.x+=p.vx; p.y+=p.vy;
    if(p.x<0||p.x>window.innerWidth)p.vx*=-1;
    if(p.y<0||p.y>window.innerHeight)p.vy*=-1;
    ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2); ctx.fillStyle=`rgba(${p.color},.55)`; ctx.fill();
    for(let j=i+1;j<particles.length;j++){
      const q=particles[j], dx=p.x-q.x, dy=p.y-q.y, dist=Math.hypot(dx,dy);
      if(dist<95){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle=`rgba(139,92,246,${(1-dist/95)*.08})`;ctx.stroke();}
    }
  });
  requestAnimationFrame(drawParticles);
}
resizeCanvas(); drawParticles(); window.addEventListener("resize", resizeCanvas);

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
contactForm.addEventListener("submit", event => {
  event.preventDefault();
  const fields = [...contactForm.querySelectorAll("input,textarea")];
  let valid = true;
  fields.forEach(field => {
    const ok = field.checkValidity();
    field.classList.toggle("invalid", !ok);
    if(!ok) valid=false;
  });
  if(!valid){ formStatus.textContent="Please complete all fields correctly."; formStatus.style.color="#fb7185"; return; }
  const data = new FormData(contactForm);
  const subject = encodeURIComponent(data.get("subject"));
  const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`);
  formStatus.textContent="Opening your email app...";
  formStatus.style.color="#22d3ee";
  window.location.href=`mailto:anilbadiger@example.com?subject=${subject}&body=${body}`;
});
contactForm.addEventListener("input", event => event.target.classList.remove("invalid"));
