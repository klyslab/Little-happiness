let lang = "en";
const tr = (en, zh) => lang === "en" ? en : zh;

// 想加禮物，就喺呢度加一行：["emoji", "句子"]
const gifts = [
  ["images/cake.png","A piece of cake for you" ,"你有一塊蛋糕"],
  ["images/camera.png","1, 2, 3, smile!","1, 2, 3, 笑!"],
  ["images/strawberry.png","A super sweet strawberry","一個超級甜的草莓"],
  ["images/coffee.png","A bowl of hot coffee, warming your hands","一碗熱咖啡，溫暖你的手"],
  ["images/happypig.png","Oink! Oink!",""],
  ["images/happysheep.png","Baa! Baa!","咩! 咩!"],
  ["images/hugpenguin.png","A warm hug from a penguin","一個來自企鵝的溫暖抱抱"],
  ["images/icecream.png","ice cream for you, hope it makes you happy","俾你的冰淇淋，希望它能讓你開心"],
  ["images/rawr.png","Rawr!",""],
  ["images/sunflower.png","A sunflower to brighten your day","一朵向日葵來照亮你的一天"],
  ["images/teddy.png","A cute teddy bear for you","俾你的可愛熊啤啤"],
  ["images/rainbow.png","A rainbow to brighten your day","一道彩虹來照亮你的一天"],
  ["", "'You are a limited edition with unlimited potential.'",""],
  ["", "'It's okay not to be okay.'",""],
  ["", "'Be the best version of yourself.'",""],
  ["", "'Everything will be fine.'",""],
  ["", "'As long as you try your best, that's good enough.'",""],
  ["", "'Even if there is a 99.9% chance it is impossible, still believe in the 0.1% possibility.'",""],
  ["", "'Behind every cloud, the sun is still shining.'",""],
  ["", "'Give you a biggg hug!\n⊂(˶> ᵕ <˶)⊃'","俾你一個大大的抱抱!\n⊂(˶> ᵕ <˶)⊃"],
];
const $ = id => document.getElementById(id);
const NS = "http://www.w3.org/2000/svg";
const rnd = (a,b) => a + Math.random()*(b-a);
let found = 0, mode = "home", flies = [], raf = 0, locked = false;
try { found = +localStorage.getItem("lh-found") || 0; } catch(e) {}
function showCount(){
  $("count").textContent = found ? tr(`Little happiness collected: ${found}`, `已經收集咗 ${found} 份小確幸`) : "";
}

function show(name){
  mode = name; locked = false;
  ["home","clover","fire","seek"].forEach(s => $(s).hidden = s !== name);
  $("veil").hidden = true;
  cancelAnimationFrame(raf);
  if (name === "clover") makeField();
  if (name === "fire") makeSky();
  if (name === "seek") makePark();
  showCount();
}

function win(){
  if (locked) return;
  locked = true;
  const [icon, en, zh] = gifts[Math.floor(Math.random()*gifts.length)];
  if (icon.endsWith(".png")) $("icon").innerHTML = `<img src="${icon}" style="max-width:200px;max-height:220px">`;
else $("icon").textContent = icon;
  $("msg").textContent = tr(en, zh);
  found++;
  try { localStorage.setItem("lh-found", found); } catch(e) {}
  $("veil").hidden = false;
}

function el(tag, attrs, parent){
  const n = document.createElementNS(NS, tag);
  for (const k in attrs) n.setAttribute(k, attrs[k]);
  parent.appendChild(n);
  return n;
}

function clover(x, y, leaves, size, rot, fill, parent = $("field")){
  const g = el("g", {class:"c", transform:`translate(${x} ${y}) rotate(${rot}) scale(${size})`}, parent);
  const inner = el("g", {class:"in"}, g);
  for (let i = 0; i < leaves; i++){
    el("path", {d:"M0 0C-6-5-15-13-11-19C-7-24-1-22 0-17C1-22 7-24 11-19C15-13 6-5 0 0Z",
      fill, stroke:"#3f6b2a", "stroke-width":1, transform:`rotate(${360/leaves*i})`}, inner);
  }
  el("circle", {r:2.5, fill:"#d9efb0"}, inner);
  return g;
}

let lucky, zoomedOut = false;
function setMeadow(fit){
  zoomedOut = fit;
  $("field").style.width = fit ? "100%" : "1800px";
  $("field").style.height = fit ? "auto" : "2200px";
  $("wide").textContent = fit ? tr("Zoom In", "放大") : tr("View All", "睇全圖");
}
function makeField(){
  const f = $("field"), goal = $("goal").firstElementChild;
  f.textContent = ""; goal.textContent = ""; $("goal").className = "";
  setMeadow(false);
  $("meadow").scrollTo(0,0);
  el("image", {href:"images/garden.png", width:1800, height:2200,
    preserveAspectRatio:"xMidYMid slice", "pointer-events":"none"}, f);
  el("image", {href:"images/clover.png", x:-22, y:-22, width:44, height:44}, goal);

  for (let i = 0; i < 300; i++){
    const x = rnd(0,1800), y = rnd(40,2260);
    el("path", {d:`M${x} ${y}q${rnd(-16,16)} -36 ${rnd(-28,28)} -${rnd(44,84)}`, stroke:"#6f9c45", "stroke-width":5, fill:"none", "pointer-events":"none"}, f);
  }

  const spots = [];
  for (let r = 0; r < 11; r++) for (let c = 0; c < 9; c++) spots.push([c*200 + rnd(50,150), r*200 + rnd(50,150)]);
  spots.sort(() => Math.random() - .5);
  const luckyAt = Math.floor(rnd(0.3, 0.9) * spots.length);
  const pics = ["images/leaf1.png","images/leaf2.png"];

  spots.forEach(([x,y], i) => {
    const four = i === luckyAt;
    if (four){ x = Math.min(1725, Math.max(75, x)); y = Math.min(2125, Math.max(75, y)); }
    const g = clover(x, y, 3, 1, 0, "#69a843");
    g.setAttribute("transform", `translate(${x} ${y})`);
    const inner = g.firstElementChild;
    inner.textContent = "";
    const href = four ? "images/clover.png" : pics[Math.floor(rnd(0, pics.length))];
    el("image", {href, x:-75, y:-75, width:150, height:150}, inner);
    if (four) lucky = g;

    g.addEventListener("click", () => {
      if (locked) return;
      if (four){ $("goal").className = "got"; return win(); }
      g.classList.remove("shake"); g.getBoundingClientRect(); g.classList.add("shake");
    });
  });

  f.appendChild(lucky);
}

function makeSky(){
  const sky = $("sky");
  sky.textContent = "";
  flies = [0,1,2].map(i => {
    const b = document.createElement("button");
    b.className = "fly";
    b.setAttribute("aria-label","Firefly");
    b.addEventListener("click", () => { if (+b.style.getPropertyValue("--o") > .15) win(); });
    sky.appendChild(b);
    return {b, x:rnd(.1,.9), y:rnd(.1,.9), p:rnd(0,6) + i*2, s:rnd(.6,1)};
  });
  let last = performance.now(), t = 0;
  (function tick(now){
    const dt = Math.min(.05, Math.max(0, (now - last)/1000 || 0)); last = now;
    if (!locked) t += dt;
    const w = sky.clientWidth - 56, h = sky.clientHeight - 56;
    flies.forEach(f => {
      const x = f.x + Math.sin(t*.5*f.s + f.p)*.14 + Math.sin(t*1.3 + f.p*2)*.04;
      const y = f.y + Math.cos(t*.4*f.s + f.p)*.12;
      f.b.style.transform = `translate(${Math.min(1,Math.max(0,x))*w}px,${Math.min(1,Math.max(0,y))*h}px)`;
      f.b.style.setProperty("--o", Math.max(0, Math.sin(t*1.8*f.s + f.p)).toFixed(2));
    });
    raf = requestAnimationFrame(tick);
  })(last);
}

let got = 0, wide = false;
function setZoom(fit){
  wide = fit;
  $("park").style.width = fit ? "100%" : "1800px";
  $("park").style.height = fit ? "auto" : "2200px";
  $("zoom").textContent = fit ? tr("Zoom In", "放大") : tr("View All", "睇全圖");
}
function makePark(){
  const p = $("park");
  p.textContent = ""; got = 0; setZoom(false);
  $("scroller").scrollTo(0,0);
  el("image", {href:"images/park.png", width:1900, height:2200,
  preserveAspectRatio:"xMidYMid slice"}, p);
  const crowd = ["cow","deer","rabbit","squirrel","duck","panda","koala","pig","penguin","dog","cat","sheep","dinosaur","redpanda"];
  // 每次隨機揀 5 隻做目標，其餘做人群
 const animals = crowd.filter(a => !["tree","leaves","leaf3"].includes(a)).sort(() => Math.random() - .5);
  const wanted = animals.slice(0, 5);
  const others = crowd.filter(a => !wanted.includes(a));
  const cells = [];
  for (let r = 0; r < 10; r++) for (let c = 0; c < 8; c++) cells.push([100 + c*225 + rnd(-40,40), 110 + r*220 + rnd(-40,40)]);
  cells.sort(() => Math.random() - .5);
  const spots = cells.splice(0, wanted.length);
  const myPics = {
    "cow": "images/cow.png",
    "deer": "images/deer.png",
    "dinosaur": "images/dinosaur.png",
    "dog": "images/dog.png",
    "duck": "images/duck.png",
    "koala": "images/koala.png",
    "panda": "images/panda.png",
    "penguin": "images/penguin.png",
    "rabbit": "images/rabbit.png",
    "sheep": "images/sheep.png",
    "squirrel": "images/squirrel.png",
    "redpanda": "images/redpanda.png",
    "pig": "images/pig.png",
    "cat": "images/cat.png",
    "tree": "images/tree.png",
    "leaves": "images/leaves.png",
    "leaf3": "images/leaf3.png"
  };
  const put = (parent, ch, x, y, size) => {
    if (myPics[ch]) return el("image", {href:myPics[ch], x:x-size/2, y:y-size/2, width:size, height:size}, parent);
    const t = el("text", {x, y, "font-size":size, "text-anchor":"middle", "dominant-baseline":"central"}, parent);
    t.textContent = ch;
  };
  cells.forEach(([x,y]) => put(p, others[Math.floor(rnd(0,others.length))], x, y, rnd(140,150)));
  $("targets").textContent = "";
  wanted.forEach((ch, i) => {
    const chip = document.createElement("span");
    if (myPics[ch]) chip.innerHTML = `<img src="${myPics[ch]}" width="40" height="40" style="object-fit:contain;vertical-align:middle">`;
else chip.textContent = ch;
    $("targets").appendChild(chip);
    const [x,y] = spots[i];
    const g = el("g", {class:"t"}, p);
    const ring = el("circle", {cx:x, cy:y, r:90, fill:"transparent", "stroke-width":9}, g);
    put(g, ch, x, y, 160);
    let done = false;
    g.addEventListener("click", () => {
      if (done) return;
      done = true;
      chip.className = "got"; got++;
      ring.setAttribute("stroke", "#64869e");
      if (got === wanted.length) win();
    });
  });
}

$("goClover").onclick = () => show("clover");
$("goFire").onclick = () => show("fire");
$("goSeek").onclick = () => show("seek");
$("zoom").onclick = () => setZoom(!wide);
document.querySelectorAll(".back").forEach(b => b.onclick = () => show("home"));
$("leave").onclick = () => show("home");
$("again").onclick = () => show(mode);
$("wide").onclick = () => setMeadow(!zoomedOut);
$("hint").onclick = () => {
  setMeadow(false);
  
  const [x, y] = lucky.getAttribute("transform").match(/-?[\d.]+/g).map(Number), m = $("meadow");
  m.scrollTo({left:x - m.clientWidth/2, top:y - m.clientHeight/2, behavior:"smooth"});
  lucky.classList.remove("hint"); lucky.getBoundingClientRect(); lucky.classList.add("hint");
};
showCount();
$("lang").onclick = () => {
  lang = lang === "en" ? "zh" : "en";
  document.querySelectorAll("[data-zh]").forEach(e => e.textContent = e.dataset[lang]);
  $("lang").textContent = lang === "en" ? "中文" : "EN";
  showCount();
};