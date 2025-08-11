// Splash screen fade-out on page load
window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    const splash = document.getElementById('splash');
    if(splash){
      splash.style.opacity = 0;
      setTimeout(()=>splash.style.display = "none", 500);
    }
  }, 1500);
});

// Typing "Welcome" in Indian languages
const welcomes = [
  "Welcome", "स्वागत है", "স্বাগতম", "സ്വാഗതം", "வரவேற்கிறேன்", "స్వాగతం", 
  "ಸ್ವಾಗತ", "સ્વાગત છે", "ସ୍ୱାଗତ", "स्वागत आहे", "ਸੁਆਗਤ ਹੈ", "నమస్తే", "வணக்கம்", "ನಮಸ್ಕಾರ", "শ্যাগতম"
];
function typeWelcome() {
  const el = document.getElementById("welcomeType");
  if(!el) return;
  let idx = 0, txt = "", lidx = 0;
  function nextLang() {
    txt = welcomes[idx];
    lidx = 0;
    el.textContent = "";
    typeChar();
  }
  function typeChar() {
    if(lidx < txt.length){
      el.textContent += txt[lidx];
      lidx++;
      setTimeout(typeChar, 79);
    }else{
      setTimeout(()=>{
        el.textContent="";
        idx=(idx+1)%welcomes.length;
        setTimeout(nextLang, 420);
      }, 700);
    }
  }
  nextLang();
}
window.addEventListener("DOMContentLoaded", typeWelcome);

// Slide theme switch
document.addEventListener('DOMContentLoaded', () => {
  const switchInput = document.getElementById('toggleTheme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  function setTheme(dark) {
    if(dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    if(switchInput) switchInput.checked = dark;
    localStorage.setItem('gradify-theme', dark ? 'dark' : 'light');
  }
  
  const savedTheme = localStorage.getItem('gradify-theme');
  setTheme(savedTheme === 'dark' || (!savedTheme && prefersDark));
  
  if(switchInput) {
    switchInput.addEventListener('change', (e) => setTheme(e.target.checked));
  }
});

// Moving Star Background
function starField() {
  const canvas = document.getElementById('starCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let stars = [];
  let numStars;

  function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";
    canvas.style.zIndex = "-1";
    canvas.style.position = "fixed";
    ctx.setTransform(1, 0, 0, 1, 0, 0); // Reset transform
    numStars = Math.min(Math.floor(window.innerWidth * 0.45), 300); // Cap for performance
    stars = [];
    for (let i = 0; i < numStars; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 * dpr + 0.7 * dpr,
        dx: Math.random() * 0.5 * dpr + 0.2 * dpr
      });
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#fff";
    for (let s of stars) {
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, 2 * Math.PI);
      ctx.fill();
      s.x += s.dx;
      if (s.x > canvas.width + 5) s.x = -5;
    }
    requestAnimationFrame(animate);
  }

  resizeCanvas();
  animate();
  window.addEventListener("resize", resizeCanvas);
}
window.addEventListener('DOMContentLoaded', starField);

// --- Calculator logic ---
function getGrade(score) {
  if(score>=90) return "S";
  if(score>=80) return "A";
  if(score>=70) return "B";
  if(score>=60) return "C";
  if(score>=50) return "D";
  if(score>=40) return "E";
  return "U/F";
}
