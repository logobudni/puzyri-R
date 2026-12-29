'use strict';
const MIDDLE_WORDS = [
  {word:'корова',file:'cow'}, {word:'гитара',file:'guitar'},
  {word:'барабан',file:'drum'}, {word:'корона',file:'crown'},
  {word:'гора',file:'mountain'}, {word:'сорока',file:'magpie'},
  {word:'баран',file:'ram'}, {word:'дорога',file:'road'},
  {word:'кенгуру',file:'kangaroo'}, {word:'кукуруза',file:'corn'},
  {word:'носорог',file:'rhino'}, {word:'коробка',file:'box'},
  {word:'пират',file:'pirate'}, {word:'сарафан',file:'sundress'},
  {word:'таракан',file:'cockroach'}, {word:'нора',file:'burrow'},
  {word:'камера',file:'camera'}, {word:'пантера',file:'panther'}
];
const INITIAL_WORDS = [
  {word:'рак',file:'initial-crayfish'},
  {word:'рыба',file:'initial-fish'},
  {word:'робот',file:'initial-robot'},
  {word:'ракета',file:'initial-rocket'},
  {word:'радуга',file:'initial-rainbow'},
  {word:'роза',file:'initial-rose'},
  {word:'рама',file:'initial-frame'},
  {word:'рот',file:'initial-mouth'},
  {word:'рога',file:'initial-horns'},
  {word:'ручка',file:'initial-pen'},
  {word:'ракушка',file:'initial-shell'},
  {word:'ракетка',file:'initial-racket'},
  {word:'расчёска',file:'initial-comb'},
  {word:'рубашка',file:'initial-shirt'},
  {word:'рубин',file:'initial-ruby'},
  {word:'рубль',file:'initial-ruble'},
  {word:'ролики',file:'initial-skates'},
  {word:'ромб',file:'initial-diamond'},
];
const SOFT_INITIAL_WORDS = [
  {"word": "ресницы", "file": "soft-initial-eyelashes"},
  {"word": "речь", "file": "soft-initial-speech"},
  {"word": "рюмка", "file": "soft-initial-glass"},
  {"word": "рисунок", "file": "soft-initial-drawing"},
  {"word": "решётка", "file": "soft-initial-grille"},
  {"word": "рюкзак", "file": "soft-initial-backpack"},
  {"word": "репа", "file": "soft-initial-turnip"},
  {"word": "рябина", "file": "soft-initial-rowan"},
  {"word": "ребёнок", "file": "soft-initial-child-blond"},
  {"word": "Рим", "file": "soft-initial-rome"},
  {"word": "рис", "file": "soft-initial-rice"},
  {"word": "ремень", "file": "soft-initial-belt"},
  {"word": "реветь", "file": "soft-initial-cry"},
  {"word": "решётка", "file": "soft-initial-grille-sticker"},
  {"word": "редис", "file": "soft-initial-radish"},
  {"word": "рябчик", "file": "soft-initial-grouse"},
  {"word": "резинка", "file": "soft-initial-elastic"},
  {"word": "ребёнок", "file": "soft-initial-child-brown"},
];
const SOFT_MIDDLE_WORDS = [
  {"word": "шарик", "file": "soft-middle-balloon"},
  {"word": "перец", "file": "soft-middle-pepper"},
  {"word": "барин", "file": "soft-middle-nobleman"},
  {"word": "берёза", "file": "soft-middle-birch"},
  {"word": "черепаха", "file": "soft-middle-turtle"},
  {"word": "балерина", "file": "soft-middle-ballerina"},
  {"word": "мандарин", "file": "soft-middle-mandarin"},
  {"word": "гиря", "file": "soft-middle-weight"},
  {"word": "ирис", "file": "soft-middle-iris"},
  {"word": "варенье", "file": "soft-middle-jam"},
  {"word": "варежка", "file": "soft-middle-mitten"},
  {"word": "верёвки", "file": "soft-middle-ropes"},
  {"word": "горилла", "file": "soft-middle-gorilla"},
  {"word": "черешня", "file": "soft-middle-cherries"},
  {"word": "орех", "file": "soft-middle-nut"},
  {"word": "огурец", "file": "soft-middle-cucumber"},
  {"word": "карета", "file": "soft-middle-carriage"},
  {"word": "корица", "file": "soft-middle-cinnamon"},
  {"word": "моряк", "file": "soft-middle-sailor"},
  {"word": "море", "file": "soft-middle-sea"},
  {"word": "ожерелье", "file": "soft-middle-necklace"},
  {"word": "сухари", "file": "soft-middle-croutons"},
  {"word": "тарелка", "file": "soft-middle-plate"},
];
const FINAL_WORDS = [
  {
    "word": "бобёр",
    "file": "final-beaver"
  },
  {
    "word": "веер",
    "file": "final-fan"
  },
  {
    "word": "вентилятор",
    "file": "final-ventilator"
  },
  {
    "word": "вор",
    "file": "final-thief"
  },
  {
    "word": "забор",
    "file": "final-fence"
  },
  {
    "word": "инжир",
    "file": "final-fig"
  },
  {
    "word": "кальмар",
    "file": "final-squid"
  },
  {
    "word": "комар",
    "file": "final-mosquito"
  },
  {
    "word": "компьютер",
    "file": "final-computer"
  },
  {
    "word": "костёр",
    "file": "final-campfire"
  },
  {
    "word": "лайнер",
    "file": "final-liner"
  },
  {
    "word": "мухомор",
    "file": "final-flyagaric"
  },
  {
    "word": "повар",
    "file": "final-cook"
  },
  {
    "word": "пожар",
    "file": "final-fire"
  },
  {
    "word": "помидор",
    "file": "final-tomato"
  },
  {
    "word": "самовар",
    "file": "final-samovar"
  },
  {
    "word": "сахар",
    "file": "final-sugar"
  },
  {
    "word": "светофор",
    "file": "final-trafficlight"
  },
  {
    "word": "свитер",
    "file": "final-sweater"
  },
  {
    "word": "сыр",
    "file": "final-cheese"
  },
  {
    "word": "топор",
    "file": "final-axe"
  },
  {
    "word": "хор",
    "file": "final-choir"
  },
  {
    "word": "экскаватор",
    "file": "final-excavator"
  },
  {
    "word": "шар",
    "file": "final-balloon"
  }
];
const CLUSTER_WORDS = [
  {
    "word": "бургер",
    "file": "cluster-burger"
  },
  {
    "word": "страус",
    "file": "cluster-ostrich"
  },
  {
    "word": "люстра",
    "file": "cluster-chandelier"
  },
  {
    "word": "фрукты",
    "file": "cluster-fruit"
  },
  {
    "word": "арфа",
    "file": "cluster-harp"
  },
  {
    "word": "крот",
    "file": "cluster-mole"
  },
  {
    "word": "крыса",
    "file": "cluster-rat"
  },
  {
    "word": "монстр",
    "file": "cluster-monster"
  },
  {
    "word": "астронавт",
    "file": "cluster-astronaut"
  },
  {
    "word": "браслет",
    "file": "cluster-bracelet"
  },
  {
    "word": "кобра",
    "file": "cluster-cobra"
  },
  {
    "word": "зебра",
    "file": "cluster-zebra"
  },
  {
    "word": "брови",
    "file": "cluster-eyebrows"
  },
  {
    "word": "бобры",
    "file": "cluster-beavers"
  },
  {
    "word": "брусника",
    "file": "cluster-lingonberry"
  },
  {
    "word": "продукты",
    "file": "cluster-groceries"
  },
  {
    "word": "пруд",
    "file": "cluster-pond"
  },
  {
    "word": "кран",
    "file": "cluster-tap"
  },
  {
    "word": "краб",
    "file": "cluster-crab"
  },
  {
    "word": "краска",
    "file": "cluster-paint"
  },
  {
    "word": "крапива",
    "file": "cluster-nettle"
  },
  {
    "word": "кролик",
    "file": "cluster-rabbit"
  },
  {
    "word": "кроссовки",
    "file": "cluster-sneakers"
  },
  {
    "word": "акробатка",
    "file": "cluster-acrobat"
  },
  {
    "word": "укроп",
    "file": "cluster-dill"
  },
  {
    "word": "круг",
    "file": "cluster-circle"
  },
  {
    "word": "морковь",
    "file": "cluster-carrot"
  },
  {
    "word": "грабли",
    "file": "cluster-rake"
  },
  {
    "word": "грамота",
    "file": "cluster-certificate"
  },
  {
    "word": "градусник",
    "file": "cluster-thermometer"
  },
  {
    "word": "гранат",
    "file": "cluster-pomegranate"
  },
  {
    "word": "граната",
    "file": "cluster-grenade"
  },
  {
    "word": "фотография",
    "file": "cluster-photo"
  },
  {
    "word": "тигр",
    "file": "cluster-tiger"
  },
  {
    "word": "виноград",
    "file": "cluster-grapes"
  },
  {
    "word": "дрова",
    "file": "cluster-firewood"
  },
  {
    "word": "ведро",
    "file": "cluster-bucket"
  },
  {
    "word": "квадрат",
    "file": "cluster-square"
  },
  {
    "word": "дротик",
    "file": "cluster-dart"
  },
  {
    "word": "дрозд",
    "file": "cluster-thrush"
  },
  {
    "word": "дракон",
    "file": "cluster-dragon"
  },
  {
    "word": "трава",
    "file": "cluster-grass"
  },
  {
    "word": "труба",
    "file": "cluster-trumpet"
  },
  {
    "word": "трамвай",
    "file": "cluster-tram"
  },
  {
    "word": "матрас",
    "file": "cluster-mattress"
  },
  {
    "word": "тетрадь",
    "file": "cluster-notebook"
  },
  {
    "word": "театр",
    "file": "cluster-theater"
  }
];
const SOFT_FINAL_WORDS = [
  {
    "word": "алтарь",
    "file": "soft-final-altar"
  },
  {
    "word": "богатырь",
    "file": "soft-final-hero"
  },
  {
    "word": "букварь",
    "file": "soft-final-primer"
  },
  {
    "word": "дверь",
    "file": "soft-final-door"
  },
  {
    "word": "дикарь",
    "file": "soft-final-caveman"
  },
  {
    "word": "имбирь",
    "file": "soft-final-ginger"
  },
  {
    "word": "монастырь",
    "file": "soft-final-monastery"
  },
  {
    "word": "монастырь",
    "file": "soft-final-monastery-2"
  },
  {
    "word": "пекарь",
    "file": "soft-final-baker"
  },
  {
    "word": "пескарь",
    "file": "soft-final-gudgeon"
  },
  {
    "word": "пластырь",
    "file": "soft-final-plaster"
  },
  {
    "word": "пузырь",
    "file": "soft-final-bubble"
  },
  {
    "word": "снегирь",
    "file": "soft-final-bullfinch"
  },
  {
    "word": "сухарь",
    "file": "soft-final-crouton"
  },
  {
    "word": "сухарь",
    "file": "soft-final-crouton-2"
  },
  {
    "word": "фонарь",
    "file": "soft-final-lantern"
  },
  {
    "word": "царь",
    "file": "soft-final-tsar"
  },
  {
    "word": "якорь",
    "file": "soft-final-anchor"
  },
  {
    "word": "янтарь",
    "file": "soft-final-amber"
  }
];
const SOFT_CLUSTER_WORDS = [
  {
    "word": "абрикос",
    "file": "soft-cluster-apricot"
  },
  {
    "word": "бревно",
    "file": "soft-cluster-log"
  },
  {
    "word": "бритва",
    "file": "soft-cluster-razor"
  },
  {
    "word": "брюки",
    "file": "soft-cluster-trousers"
  },
  {
    "word": "крем",
    "file": "soft-cluster-cream"
  },
  {
    "word": "матрёшка",
    "file": "soft-cluster-doll"
  },
  {
    "word": "мудрец",
    "file": "soft-cluster-sage"
  },
  {
    "word": "приёмник",
    "file": "soft-cluster-radio"
  },
  {
    "word": "пряжка",
    "file": "soft-cluster-buckle"
  },
  {
    "word": "пряник",
    "file": "soft-cluster-gingerbread"
  },
  {
    "word": "стрела",
    "file": "soft-cluster-arrow"
  },
  {
    "word": "трещина",
    "file": "soft-cluster-crack"
  },
  {
    "word": "три",
    "file": "soft-cluster-three"
  },
  {
    "word": "трибуна",
    "file": "soft-cluster-podium"
  },
  {
    "word": "трюфель",
    "file": "soft-cluster-truffle"
  },
  {
    "word": "тряпка",
    "file": "soft-cluster-cloth"
  },
  {
    "word": "трясина",
    "file": "soft-cluster-swamp"
  }
];
const LEVELS = {
  initial: { title: 'Р в начале слова', words: INITIAL_WORDS },
  middle: { title: 'Р в середине слова', words: MIDDLE_WORDS },
  final: { title: 'Р в конце слова', words: FINAL_WORDS },
  clusters: { title: 'Р в стечениях', words: CLUSTER_WORDS },
  softInitial: { title: 'Рь в начале слова', words: SOFT_INITIAL_WORDS },
  softMiddle: { title: 'Рь в середине слова', words: SOFT_MIDDLE_WORDS },
  softFinal: { title: 'Рь в конце слова', words: SOFT_FINAL_WORDS },
  softClusters: { title: 'Рь в стечениях', words: SOFT_CLUSTER_WORDS }
};
const STAGE_COUNT = 3;
const BUBBLES_PER_STAGE = 27;
let selectedLevel = null;
let selectedSound = null;
const $ = id => document.getElementById(id);
const board = $('board');
const imagePath = item => `assets/${item.file}.png`;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let bubbles = [], deck = [], stages = [], stage = 0, popped = 0, sound = true, audio = null, stageTimer = null;
let paused = reducedMotion.matches, focused = false, previousTime = null, frame = null;
let bounds = { width: 0, height: 0 };
const removeTimers = new Set();
function shuffle(items) {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function updateProgress() {
  $('count').textContent = `${popped} / ${deck.length}`;
  $('stage').textContent = `${stage + 1} / ${stages.length}`;
  $('stage').setAttribute('aria-label', `Этап ${stage + 1} из ${stages.length}`);
  $('progress-fill').style.width = `${popped / deck.length * 100}%`;
  const track = document.querySelector('[role=progressbar]');
  track.setAttribute('aria-valuenow', popped);
  track.setAttribute('aria-valuemax', deck.length);
}
function draw(bubble) {
  bubble.element.style.transform = `translate3d(${bubble.x}px,${bubble.y}px,0)`;
}
function layout() {
  bounds = { width: board.clientWidth, height: board.clientHeight };
  const count = bubbles.length;
  if (!count || !bounds.width || !bounds.height) return;
  let columns = 1, cellSize = 0;
  for (let c = 1; c <= count; c++) {
    const size = Math.min(bounds.width / c, bounds.height / Math.ceil(count / c));
    if (size > cellSize) { cellSize = size; columns = c; }
  }
  const rows = Math.ceil(count / columns);
  const cellW = bounds.width / columns, cellH = bounds.height / rows;
  const diameter = Math.min(154, cellSize * .84);
  const placed = [];
  bubbles.forEach(b => {
    b.radius = diameter / 2;
    let best = null, bestDistance = -1;
    for (let attempt = 0; attempt < 75; attempt++) {
      const x = Math.random() * Math.max(0, bounds.width - diameter);
      const y = Math.random() * Math.max(0, bounds.height - diameter);
      const nearest = placed.length ? Math.min(...placed.map(other => Math.hypot(x - other.x, y - other.y))) : Infinity;
      if (nearest > bestDistance) { bestDistance = nearest; best = { x, y }; }
    }
    b.x = best.x; b.y = best.y; placed.push(b);
    b.element.style.width = `${diameter}px`;
    b.element.style.height = `${diameter}px`;
    draw(b);
  });
}
function updateMotionButton() {
  const label = paused ? 'Продолжить движение' : 'Остановить движение';
  $('motion').setAttribute('aria-label', label);
  $('motion').title = label;
  $('motion').setAttribute('aria-pressed', String(paused));
  $('motion-icon').setAttribute('d', paused ? 'M8 5l11 7-11 7V5Z' : 'M8 5v14M16 5v14');
}
function chooseLevel(key) {
  selectedLevel = key;
  $('level-menu').hidden = true;
  $('game').hidden = false;
  $('board').setAttribute('aria-label', `Пузыри с картинками: ${LEVELS[key].title}`);
  $('levels').title = `${LEVELS[key].title}. Выбрать уровень`;
  start();
}
function chooseSound(key) {
  selectedSound = key;
  document.querySelectorAll('[data-family]').forEach(button => {
    button.hidden = button.dataset.family !== key;
  });
  $('selected-sound').textContent = `Звук ${key === 'r' ? 'Р' : 'Рь'}`;
  $('level-menu').dataset.sound = key;
  showMenu();
}
function showSounds(focus = false) {
  clearTimeout(stageTimer);
  removeTimers.forEach(clearTimeout); removeTimers.clear();
  bubbles = []; focused = false; board.replaceChildren();
  $('particles').replaceChildren();
  $('game').hidden = true; $('level-menu').hidden = true;
  $('sound-menu').hidden = false;
  if (focus) document.querySelector(`[data-sound="${selectedSound || 'r'}"]`).focus({ preventScroll: true });
}
document.querySelectorAll('[data-sound]').forEach(button => button.addEventListener('click', () => chooseSound(button.dataset.sound)));
$('choose-sound').addEventListener('click', () => showSounds(true));
function showMenu(focus = false) {
  if (!selectedSound) { showSounds(); return; }
  $('sound-menu').hidden = true;
  clearTimeout(stageTimer);
  removeTimers.forEach(clearTimeout); removeTimers.clear();
  bubbles = []; focused = false; board.replaceChildren();
  $('particles').replaceChildren();
  $('game').hidden = true; $('level-menu').hidden = false;
  if (focus) document.querySelector(`[data-level="${selectedLevel || 'initial'}"]`).focus({ preventScroll: true });
}
function start() {
  if (!selectedLevel) { showMenu(); return; }
  clearTimeout(stageTimer);
  const words = shuffle(LEVELS[selectedLevel].words);
  const baseSize = Math.floor(words.length / STAGE_COUNT);
  const extra = words.length % STAGE_COUNT;
  let offset = 0;
  stages = Array.from({ length: STAGE_COUNT }, (_, i) => {
    const size = baseSize + (i < extra ? 1 : 0);
    const group = words.slice(offset, offset + size);
    offset += size;
    return group;
  });
  stage = 0;
  startStage();
}
function startStage() {
  board.classList.remove('changing');
  removeTimers.forEach(clearTimeout); removeTimers.clear();
  const words = stages[stage];
  deck = shuffle(Array.from({ length: BUBBLES_PER_STAGE }, (_, i) => words[i % words.length]));
  popped = 0; bubbles = []; focused = false;
  board.replaceChildren();
  $('hint').textContent = `${LEVELS[selectedLevel].title}. Этап ${stage + 1} из ${stages.length}. Назови слово и лопни пузырь.`;
  deck.forEach(item => {
    const element = document.createElement('div'); element.className = 'bubble-wrap';
    const button = document.createElement('button'); button.className = 'bubble';
    button.setAttribute('aria-label', `Лопнуть пузырь: ${item.word}`);
    const img = document.createElement('img');
    img.src = imagePath(item); img.alt = item.word; img.draggable = false;
    button.append(img); element.append(button); board.append(element);
    const angle = Math.random() * Math.PI * 2;
    const speed = 10 + Math.random() * 8;
    const bubble = { item, element, button, x: 0, y: 0, radius: 0, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, phase: Math.random() * Math.PI * 2, turn: (Math.random() - .5) * .1, popped: false };
    bubbles.push(bubble);
    button.addEventListener('click', () => popBubble(bubble));
  });
  layout(); updateProgress();
}
function popSound() {
  if (!sound) return;
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    audio ??= new AudioContext();
    if (audio.state === 'suspended') audio.resume();
    const now = audio.currentTime, osc = audio.createOscillator(), gain = audio.createGain();
    osc.type = 'sine'; osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(125, now + .11);
    gain.gain.setValueAtTime(.0001, now); gain.gain.exponentialRampToValueAtTime(.16, now + .012);
    gain.gain.exponentialRampToValueAtTime(.0001, now + .15);
    osc.connect(gain); gain.connect(audio.destination); osc.start(now); osc.stop(now + .16);
  } catch {}
}
function particles(x, y, celebrate = false) {
  if (reducedMotion.matches) return;
  const layer = $('particles');
  for (let i = 0; i < (celebrate ? 55 : 12); i++) {
    const p = document.createElement('i'); p.className = celebrate ? 'particle confetti' : 'particle';
    p.style.left = `${x}px`; p.style.top = `${y}px`;
    const angle = Math.random() * Math.PI * 2, dist = 20 + Math.random() * 40;
    p.style.setProperty('--x', `${celebrate ? (Math.random() - .5) * innerWidth : Math.cos(angle) * dist}px`);
    p.style.setProperty('--y', `${celebrate ? innerHeight * .8 : Math.sin(angle) * dist}px`);
    p.style.setProperty('--color', ['#a68be2', '#6ccfc4', '#f4ac81', '#f5cd6d', '#fff'][i % 5]);
    layer.append(p); setTimeout(() => p.remove(), celebrate ? 2500 : 800);
  }
}
function popBubble(bubble) {
  if (bubble.popped) return;
  bubble.popped = true;
  const wasFocused = document.activeElement === bubble.button;
  const keyboard = bubble.button.matches(':focus-visible');
  const rect = bubble.element.getBoundingClientRect();
  bubble.button.disabled = true; bubble.button.tabIndex = -1;
  bubble.element.classList.add('popped');
  popSound(); particles(rect.x + rect.width / 2, rect.y + rect.height / 2);
  popped++; updateProgress();
  if (wasFocused) {
    if (keyboard) bubbles.find(b => !b.popped)?.button.focus({ preventScroll: true });
    else bubble.button.blur();
  }
  const timer = setTimeout(() => { bubble.element.remove(); removeTimers.delete(timer); }, 300);
  removeTimers.add(timer);
  if (popped === deck.length) {
    if (stage < stages.length - 1) {
      $('hint').textContent = `Этап ${stage + 1} пройден. Появляются новые слова.`;
      const label = document.createElement('p'); label.className = 'stage-change'; label.textContent = 'Новые слова!'; board.append(label);
      stageTimer = setTimeout(() => { stage++; startStage(); }, 900);
    } else finish();
  }
}
function finish() {
  $('hint').textContent = 'Все пузыри лопнули!';
  const panel = document.createElement('div'); panel.className = 'finish';
  const star = document.createElement('span'); star.className = 'reward'; star.textContent = '★'; star.setAttribute('aria-hidden', 'true');
  const title = document.createElement('h2'); title.textContent = 'Здорово поиграли!';
  const again = document.createElement('button'); again.className = 'primary'; again.textContent = 'Ещё пузыри!';
  const levels = document.createElement('button'); levels.className = 'primary secondary'; levels.textContent = 'Выбрать уровень';
  levels.addEventListener('click', () => showMenu(true));
  again.addEventListener('click', start); panel.append(star, title, again, levels); board.append(panel);
  particles(innerWidth / 2, innerHeight * .25, true);
}
function keepInside(b) {
  const maxX = Math.max(0, bounds.width - b.radius * 2);
  const maxY = Math.max(0, bounds.height - b.radius * 2);
  if (b.x < 0) { b.x = 0; b.vx = Math.abs(b.vx); }
  if (b.x > maxX) { b.x = maxX; b.vx = -Math.abs(b.vx); }
  if (b.y < 0) { b.y = 0; b.vy = Math.abs(b.vy); }
  if (b.y > maxY) { b.y = maxY; b.vy = -Math.abs(b.vy); }
}
function animate(time) {
  const dt = previousTime === null ? 0 : Math.min((time - previousTime) / 1000, .04);
  previousTime = time;
  if (!paused && !focused) {
    const active = bubbles.filter(b => !b.popped);
    active.forEach(b => {
      const angle = b.turn * dt;
      const vx = b.vx * Math.cos(angle) - b.vy * Math.sin(angle);
      b.vy = b.vx * Math.sin(angle) + b.vy * Math.cos(angle);
      b.vx = vx;
      const drift = .84 + Math.sin(time / 6500 + b.phase) * .16;
      b.x += b.vx * dt * drift;
      b.y += b.vy * dt * drift;
      keepInside(b);
    });
    active.forEach(draw);
  }
  frame = requestAnimationFrame(animate);
}
board.addEventListener('focusin', e => { focused = e.target.matches('.bubble:focus-visible'); });
board.addEventListener('focusout', () => { focused = false; });
$('motion').addEventListener('click', () => { paused = !paused; updateMotionButton(); });
reducedMotion.addEventListener('change', e => { paused = e.matches; updateMotionButton(); });
$('sound').addEventListener('click', () => {
  sound = !sound; $('sound').setAttribute('aria-pressed', String(sound));
  $('sound').setAttribute('aria-label', sound ? 'Выключить звуки' : 'Включить звуки');
});
if (!document.documentElement.requestFullscreen) $('fullscreen').hidden = true;
$('fullscreen').addEventListener('click', async () => {
  try { if (document.fullscreenElement) await document.exitFullscreen(); else await document.documentElement.requestFullscreen(); }
  catch { $('hint').textContent = 'Полноэкранный режим недоступен в этом браузере.'; }
});
document.addEventListener('fullscreenchange', () => {
  $('fullscreen').setAttribute('aria-label', document.fullscreenElement ? 'Выйти из полного экрана' : 'На весь экран');
});
$('restart').addEventListener('click', start);
$('levels').addEventListener('click', () => showMenu(true));
document.querySelectorAll('[data-level]').forEach(button => button.addEventListener('click', () => chooseLevel(button.dataset.level)));
new ResizeObserver(layout).observe(board);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { cancelAnimationFrame(frame); frame = null; previousTime = null; }
  else if (frame === null) frame = requestAnimationFrame(animate);
});
showMenu(); updateMotionButton(); frame = requestAnimationFrame(animate);
