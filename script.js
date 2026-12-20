"use strict";
const byId = id => document.getElementById(id);
const timerFields = ["days", "hours", "minutes", "seconds"].map(byId);

function updateClock() {
  const now = new Date();
  const januaryFirst = now.getMonth() === 0 && now.getDate() === 1;
  const year = now.getFullYear() + (januaryFirst ? 0 : 1);
  const target = new Date(year, 0, 1);
  const seconds = Math.max(0, Math.ceil((target - now) / 1000));
  const parts = [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60, seconds % 60];
  timerFields.forEach((field, i) => { field.textContent = String(parts[i]).padStart(2, "0"); });
  byId("heading").textContent = januaryFirst ? "С Новым " + year + " годом!" : "До Нового " + year + " года осталось";
  byId("timer-note").textContent = januaryFirst ? "Новый год уже наступил." : "До полуночи по времени твоего устройства";
}
updateClock();
setInterval(updateClock, 1000);

// Снег движется сразу. Ползунок меняет плотность и скорость.
const snow = byId("snow");
const snowPause = byId("snow-pause");
const snowIntensity = byId("snow-intensity");
const flakes = [];
for (let i = 0; i < 96; i++) {
  const flake = document.createElement("i");
  flake.className = "flake";
  const values = {
    x: (i * 43.17 % 100) + "%", sz: (2 + i % 4) + "px",
    alpha: String(.29 + (i % 6) / 10),
    delay: -(i * 1.73 % 17) + "s", drift: (i * 19 % 89 - 44) + "px"
  };
  Object.entries(values).forEach(([key, value]) => flake.style.setProperty("--" + key, value));
  snow.append(flake);
  flakes.push(flake);
}
function setSnowIntensity() {
  const intensity = Number(snowIntensity.value);
  const count = Math.round(flakes.length * intensity / 100);
  flakes.forEach((flake, index) => {
    flake.hidden = index >= count;
    flake.style.setProperty("--time", ((8 + index % 12) / (.65 + intensity / 125)).toFixed(2) + "s");
  });
  const label = intensity + "%";
  byId("snow-value").value = label;
  snowIntensity.setAttribute("aria-valuetext", label);
}
snowIntensity.addEventListener("input", setSnowIntensity);
setSnowIntensity();
snowPause.addEventListener("click", () => {
  const paused = snow.classList.toggle("is-paused");
  snowPause.setAttribute("aria-pressed", String(paused));
  snowPause.textContent = paused ? "Продолжить" : "Пауза";
});

// Первый клик включает гирлянду, последующие меняют режим.
const modes = ["выключена", "Тёплое мерцание", "Цветная волна", "Ледяное сияние"];
let lights = 0;
byId("lights").addEventListener("click", event => {
  lights = (lights + 1) % modes.length;
  document.body.dataset.lights = String(lights);
  byId("light-mode").textContent = lights ? "Режим: " + modes[lights] : "Гирлянда выключена";
  event.currentTarget.textContent = lights === 0 ? "Включить гирлянду" : lights === 3 ? "Выключить гирлянду" : "Сменить режим гирлянды";
});

// Ночной полёт: персонаж летит вперёд, нажатие даёт импульс вверх.
const canvas = byId("game");
const ctx = canvas.getContext("2d");
const W = canvas.width, H = canvas.height;
const X = 175, R = 12, floor = H - 31, gateWidth = 62;
const speed = 186, gravity = 910, jumpVelocity = -318;
const centers = [202, 169, 213, 239, 193, 157, 211, 235, 182, 214];
let game, lastTime, frameId = 0;

function resetGame() {
  game = {
    state: "ready", distance: 0, y: 207, vy: 0, score: 0,
    gates: centers.map((center, i) => ({ x: 550 + i * 240, center, gap: i < 3 ? 190 : 176, cleared: false }))
  };
  game.goal = { x: game.gates[9].x + 296, y: 215 };
  byId("score").textContent = "0 / 10";
  byId("reward").hidden = true;
}

function endGame(state, message) {
  game.state = state;
  byId("game-status").textContent = message;
  byId("fly").textContent = state === "win" ? "Сыграть ещё раз" : "Попробовать ещё раз";
  if (state === "win") byId("reward").hidden = false;
}

function advance(dt) {
  if (game.state !== "running") return;
  game.distance += speed * dt;
  game.vy += gravity * dt;
  game.y += game.vy * dt;
  if (game.y - R <= 0 || game.y + R >= floor) {
    endGame("lost", "Полёт прерван. Попробуй держаться ближе к середине рамки.");
    return;
  }
  for (const gate of game.gates) {
    const x = gate.x - game.distance;
    if (x + gateWidth >= X - R && x <= X + R &&
        (game.y - R < gate.center - gate.gap / 2 || game.y + R > gate.center + gate.gap / 2)) {
      endGame("lost", "Задел рамку. Можно начать заново.");
      return;
    }
    if (!gate.cleared && x + gateWidth < X - R) {
      gate.cleared = true;
      game.score++;
      byId("score").textContent = game.score + " / 10";
      if (game.score === 10) byId("game-status").textContent = "Все рамки пройдены! Лети в светящееся кольцо с подарком.";
    }
  }
  const gx = game.goal.x - game.distance;
  if (game.score === 10 && Math.hypot(X - gx, game.y - game.goal.y) <= 64) {
    endGame("win", "Десять рамок пройдены. Подарок открыт под игровым полем!");
  } else if (gx < X - 74) {
    endGame("lost", "Подарок пролетел мимо. В финале держись на высоте светящегося кольца.");
  }
}

function polygon(color, points) {
  ctx.fillStyle = color;
  ctx.beginPath();
  points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.closePath();
  ctx.fill();
}
function dot(x, y, radius, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}
function pine(x, y, size, color) {
  ctx.fillStyle = "#795c52";
  ctx.fillRect(x - size * .055, y - size * .19, size * .11, size * .19);
  polygon(color, [[x,y-size],[x-size*.23,y-size*.59],[x-size*.12,y-size*.59],
    [x-size*.36,y-size*.1],[x+size*.36,y-size*.1],[x+size*.12,y-size*.59],[x+size*.23,y-size*.59]]);
}
function drawGate(x, upper, lower, index) {
  ctx.fillStyle = "#1c4463";
  ctx.fillRect(x, 0, gateWidth, upper);
  ctx.fillRect(x, lower, gateWidth, floor - lower);
  ctx.fillStyle = "#307393";
  ctx.fillRect(x+6, 0, 6, upper);
  ctx.fillRect(x+6, lower, 6, floor-lower);
  ctx.fillStyle = "#bfeaff";
  ctx.fillRect(x-4, upper-9, gateWidth+8, 9);
  ctx.fillRect(x-4, lower, gateWidth+8, 9);
  ctx.font = "700 20px system-ui";
  ctx.textAlign = "center";
  ctx.fillStyle = "#f9e3a8";
  ctx.fillText(String(index + 1), x + gateWidth / 2, upper - 21);
}
function draw() {
  const gradient = ctx.createLinearGradient(0, 0, 0, H);
  gradient.addColorStop(0, "#0b1536");
  gradient.addColorStop(1, "#314b73");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, W, H);
  for (let i = 0; i < 42; i++) dot((i * 117 + 29) % W, 12 + (i * 67 % 230), i % 7 ? 1 : 2, "#c7daffb0");
  dot(755, 76, 33, "#ffe4b2");
  const shift = (game.distance * .22) % 240;
  for (let i = -1; i < 5; i++) {
    const x = i * 240 - shift;
    polygon("#25395d", [[x, floor],[x+115, 145],[x+240,floor]]);
    polygon("#90abc9", [[x+115,145],[x+145,201],[x+118,187],[x+85,204]]);
  }
  for (let i = -1; i < 8; i++) {
    const x = i * 145 - (game.distance * .45) % 145;
    pine(x, floor + 12, 72 + Math.abs(i * 29 % 40), "#172f49");
  }
  ctx.fillStyle = "#bfdaed"; ctx.fillRect(0, floor, W, H - floor);
  for (let i = 0; i < 14; i++) {
    const x = ((i * 79 - game.distance) % W + W) % W;
    dot(x, floor + 14 + i % 3, 2, "#8caaca");
  }
  game.gates.forEach((gate, index) => {
    const x = gate.x - game.distance;
    if (x > -gateWidth - 10 && x < W + 10) drawGate(x, gate.center - gate.gap / 2, gate.center + gate.gap / 2, index);
  });
  const gx = game.goal.x - game.distance, gy = game.goal.y;
  if (gx < W + 150 && gx > -150) {
    pine(gx + 76, floor + 1, 237, "#296d60");
    for (let i = 0; i < 7; i++) dot(gx + 76 + (i % 3 - 1) * (12 + i * 3), 205 + i * 21, 4, ["#ff8596","#ffe29b","#9edfff"][i%3]);
    dot(gx, gy, 52, "#ffd88335");
    ctx.strokeStyle = "#ffda8b"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(gx, gy, 52, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = "#d95174"; ctx.fillRect(gx-20, gy-15, 40, 35);
    ctx.fillStyle = "#ffe09b"; ctx.fillRect(gx-3, gy-15, 6, 35); ctx.fillRect(gx-20, gy-6, 40, 5);
    ctx.strokeStyle = "#ffe09b"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(gx-6, gy-19, 7, 4, .45, 0, Math.PI*2); ctx.ellipse(gx+6, gy-19, 7, 4, -.45, 0, Math.PI*2); ctx.stroke();
  }
  // Небольшая птица в шарфе. Игровая зона столкновения чуть меньше рисунка.
  const y = game.y;
  polygon("#f3f5ff", [[X-12,y],[X-27,y-6],[X-22,y+4],[X-8,y+7]]);
  dot(X-3,y+1,13,"#fff4d8"); dot(X+8,y-5,10,"#fff7e6");
  polygon("#f4ac52", [[X+16,y-7],[X+25,y-3],[X+16,y+1]]);
  polygon("#e05076", [[X-10,y+6],[X+5,y+7],[X-5,y+13],[X-18,y+12]]);
  dot(X+11,y-7,1.9,"#152042");
  if (game.state !== "running") {
    const title = game.state === "ready" ? "Готов к полёту?" : game.state === "win" ? "Подарок получен!" : "Ещё одна попытка?";
    ctx.fillStyle = "#080e247b"; ctx.fillRect(0, 0, W, H);
    ctx.textAlign = "center";
    ctx.font = "700 43px Georgia";
    ctx.fillStyle = "#fff2cc"; ctx.fillText(title, W / 2, 183);
    ctx.font = "22px system-ui";
    ctx.fillStyle = "#e8efff";
    ctx.fillText(game.state === "win" ? "Открытка ждёт под игровым полем" : "Нажми пробел или коснись поля", W / 2, 227);
  }
}
function tick(time) {
  const dt = lastTime === null ? 0 : Math.min((time - lastTime) / 1000, .04);
  lastTime = time;
  advance(dt);
  draw();
  if (game.state === "running") frameId = requestAnimationFrame(tick);
}
function flap() {
  if (game.state !== "running") {
    resetGame();
    game.state = "running";
    byId("fly").textContent = "Взлететь";
    byId("game-status").textContent = "Пройди между верхней и нижней частями рамки.";
    lastTime = null;
    cancelAnimationFrame(frameId);
    frameId = requestAnimationFrame(tick);
  }
  game.vy = jumpVelocity;
}

byId("fly").addEventListener("click", flap);
canvas.addEventListener("pointerdown", event => { if (event.button !== 0) return; canvas.focus({preventScroll:true}); flap(); });
document.addEventListener("keydown", event => {
  if (event.code !== "Space" && event.code !== "ArrowUp") return;
  if (event.target !== canvas && event.target !== byId("fly")) return;
  event.preventDefault();
  if (!event.repeat) flap();
});
resetGame();
draw();
