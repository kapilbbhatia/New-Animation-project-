// DOM elements
const fileInput = document.getElementById("fileInput");
const detectBtn = document.getElementById("detectBtn");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const saveBtn = document.getElementById("saveBtn");

let img = null;
let selectedPart = null;
let parts = [];
let animationId = null;

// Load image from file
fileInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(evt) {
    img = new Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
    };
    img.src = evt.target.result;
  };
  reader.readAsDataURL(file);
});

// Fake detect parts (simple example)
detectBtn.addEventListener("click", () => {
  if (!img) return alert("Please upload an image first.");
  
  // Example: Hardcode some parts to move (x, y, width, height)
  parts = [
    { name: "leftHand", x: 50, y: img.height / 2, w: 50, h: 50, dx: 0, dy: 0 },
    { name: "rightHand", x: img.width - 100, y: img.height / 2, w: 50, h: 50, dx: 0, dy: 0 }
  ];
  
  alert("Parts detected! You can now select and move them.");
});

// Select part on click
canvas.addEventListener("mousedown", (e) => {
  if (!parts.length) return;
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  
  selectedPart = parts.find(p => x > p.x && x < p.x + p.w && y > p.y && y < p.y + p.h);
});

canvas.addEventListener("mousemove", (e) => {
  if (!selectedPart) return;
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  
  selectedPart.x = x - selectedPart.w / 2;
  selectedPart.y = y - selectedPart.h / 2;
  
  draw();
});

canvas.addEventListener("mouseup", () => {
  selectedPart = null;
});

// Draw image + parts
function draw() {
  if (!img) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0);
  
  ctx.fillStyle = "rgba(255,0,0,0.3)";
  parts.forEach(p => {
    ctx.fillRect(p.x, p.y, p.w, p.h);
  });
}

// Save as image
saveBtn.addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "animated.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
});
