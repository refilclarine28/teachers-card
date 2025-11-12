// 🌟 Confetti Animation
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
let particles = [];
let W = window.innerWidth;
let H = window.innerHeight;
canvas.width = W;
canvas.height = H;

window.addEventListener('resize', () => {
  W = window.innerWidth;
  H = window.innerHeight;
  canvas.width = W;
  canvas.height = H;
});

class ConfettiParticle {
  constructor() {
    this.x = Math.random() * W;
    this.y = Math.random() * H - H;
    this.r = Math.random() * 6 + 4;
    this.d = Math.random() * 150 + 50;
    this.color = hsl(${Math.random() * 360}, 70%, 60%);
    this.tilt = Math.random() * 10 - 10;
    this.tiltAngleIncremental = Math.random() * 0.07 + 0.05;
    this.tiltAngle = 0;
  }
  draw() {
    ctx.beginPath();
    ctx.lineWidth = this.r / 2;
    ctx.strokeStyle = this.color;
    ctx.moveTo(this.x + this.tilt + this.r / 4, this.y);
    ctx.lineTo(this.x + this.tilt, this.y + this.tilt + this.r / 4);
    ctx.stroke();
  }
}

function createConfetti() {
  for (let i = 0; i < 150; i++) {
    particles.push(new ConfettiParticle());
  }
}

function drawConfetti() {
  ctx.clearRect(0, 0, W, H);
  for (let i = 0; i < particles.length; i++) {
    particles[i].draw();
  }
  updateConfetti();
}

function updateConfetti() {
  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];
    p.tiltAngle += p.tiltAngleIncremental;
    p.y += (Math.cos(p.d) + 3 + p.r / 2) / 2;
    p.x += Math.sin(p.tiltAngle);
    if (p.y > H) {
      particles[i] = new ConfettiParticle();
      particles[i].y = -10;
    }
  }
}

function animateConfetti() {
  drawConfetti();
  requestAnimationFrame(animateConfetti);
}

// 🎉 Celebrate Button Click
document.getElementById('celebrateBtn').addEventListener('click', () => {
  particles = [];
  createConfetti();
  animateConfetti();

  // 🎵 Play Background Music
  const music = document.getElementById('bgMusic');
  music.volume = 0.5;
  music.play();
});

// 📸 Upload and Change Profile Image
const uploadInput = document.getElementById('uploadInput');
const teacherPhoto = document.getElementById('teacherPhoto');

uploadInput.addEventListener('change', function (e) {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (event) {
      teacherPhoto.src = event.target.result;
    };
    reader.readAsDataURL(file);
  }
});