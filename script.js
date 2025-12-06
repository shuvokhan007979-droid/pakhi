const canvas = document.getElementById("love");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let hearts = [];
class Heart {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = canvas.height + 20;
    this.size = Math.random() * 20 + 10;
    this.speed = Math.random() * 1 + 0.8;
    this.opacity = Math.random() * 0.5 + 0.5;
    this.color = "rgba(255,0,80," + this.opacity + ")";
  }
  draw() {
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.bezierCurveTo(
      this.x - this.size, this.y - this.size,
      this.x - this.size * 1.4, this.y + this.size / 2,
      this.x, this.y + this.size * 1.2
    );
    ctx.bezierCurveTo(
      this.x + this.size * 1.4, this.y + this.size / 2,
      this.x + this.size, this.y - this.size,
      this.x, this.y
    );
    ctx.fillStyle = this.color;
    ctx.fill();
  }
  update() {
    this.y -= this.speed;
  }
}
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (Math.random() < 0.12) hearts.push(new Heart());
  hearts.forEach((h, i) => {
    h.update();
    h.draw();
    if (h.y < -40) hearts.splice(i, 1);
  });
  requestAnimationFrame(animate);
}
animate();
