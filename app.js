/* ==========================================================================
   원준이의 매일 루틴 / Wonjun's Daily Routine
   純 정적 HTML/CSS/JS — localStorage + IndexedDB
   ========================================================================== */
'use strict';

/* ------------------------------ 상수 ------------------------------------ */
const STORAGE_KEY = 'pkm-routine-dashboard-v1';
const DB_NAME = 'pkm-routine-dashboard';
const DB_STORE = 'audio';
const DAY_KEYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
const WEEK_KO = ['월', '화', '수', '목', '금', '토', '일'];
const WEEK_EN = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const ART = id => `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

const FALLBACK_IMG = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
  '<circle cx="50" cy="50" r="45" fill="#fffdf7" stroke="#8a6a3f" stroke-width="6"/>' +
  '<path d="M5 50a45 45 0 0 1 90 0z" fill="#ffd45e"/>' +
  '<rect x="5" y="47" width="90" height="6" fill="#8a6a3f"/>' +
  '<circle cx="50" cy="50" r="13" fill="#fffdf7" stroke="#8a6a3f" stroke-width="6"/>' +
  '</svg>'
);

const DEX_SEED = [
  { key: 'pikachu',    id: 25,  ko: '피카츄',    en: 'Pikachu' },
  { key: 'eevee',      id: 133, ko: '이브이',    en: 'Eevee' },
  { key: 'charmander', id: 4,   ko: '파이리',    en: 'Charmander' },
  { key: 'squirtle',   id: 7,   ko: '꼬부기',    en: 'Squirtle' },
  { key: 'bulbasaur',  id: 1,   ko: '이상해씨',  en: 'Bulbasaur' },
  { key: 'jigglypuff', id: 39,  ko: '푸린',      en: 'Jigglypuff' },
  { key: 'snorlax',    id: 143, ko: '잠만보',    en: 'Snorlax' },
  { key: 'mew',        id: 151, ko: '뮤',        en: 'Mew' },
  { key: 'lucario',    id: 448, ko: '루카리오',  en: 'Lucario' },
  { key: 'sylveon',    id: 700, ko: '님피아',    en: 'Sylveon' },
  { key: 'sprigatito', id: 906, ko: '나오하',    en: 'Sprigatito' },
  { key: 'fuecoco',    id: 909, ko: '뜨아거',    en: 'Fuecoco' },
  { key: 'charizard',  id: 6,   ko: '리자몽',    en: 'Charizard' },
  { key: 'gengar',     id: 94,  ko: '팬텀',      en: 'Gengar' },
  { key: 'dragonite',  id: 149, ko: '망나뇽',    en: 'Dragonite' },
  { key: 'gyarados',   id: 130, ko: '갸라도스',  en: 'Gyarados' }
];

/* ------------------------------ 다국어 ---------------------------------- */
const UI = {
  ko: {
    appTitle: '원준이의 매일 루틴',
    appSubtitle: '오늘도 도장을 모아 포켓몬을 만나요!',
    langLabel: '언어 선택',
    weekendMode: '주말 모드',
    settings: '설정',
    todayStamps: '오늘 받은 도장',
    stampUnit: '개',
    dexProgressLabel: '포켓몬 도감',
    todayProgress: '오늘 진행',
    resetToday: '오늘 초기화',
    morningTitle: '아침 루틴',
    eveningTitle: '저녁 루틴',
    kidTitle: '아이 할 일',
    momTitle: '엄마(내) 할 일',
    weekendTitle: '주말 루틴',
    weekendNote: '주말·공휴일 모드',
    homeworkTitle: '오늘의 숙제',
    suppliesTitle: '내일 챙길 준비물',
    dexTitle: '포켓몬 도감',
    edit: '편집',
    doneEditing: '완료',
    addItem: '+ 항목 추가',
    noItems: '항목이 없어요. 편집을 눌러 추가해 보세요.',
    delete: '삭제',
    tomorrowBadge: '내일',
    tomorrowIs: '내일은',
    tomorrowEmpty: '챙길 준비물이 없어요!',
    editByDay: '요일별 준비물 고치기',
    addSupplyPlaceholder: '준비물 입력',
    add: '추가',
    noSupplies: '이 요일에는 준비물이 없어요.',
    dexHint: '루틴이나 숙제를 하나 완료할 때마다 포켓몬을 한 마리 만나요.',
    dexNote: '도감은 계속 쌓여요. 오늘 초기화를 눌러도 만난 포켓몬은 사라지지 않아요.',
    newPokemon: '새로운 포켓몬 {name} 만났어요!',
    allCollected: '도감을 모두 채웠어요!',
    keepGoing: '도장을 모아 도감을 채워 봐요!',
    settingsTitle: '설정',
    praiseSection: '칭찬 음성',
    praiseOn: '완료할 때 칭찬 음성 재생',
    srcTts: '기본 목소리',
    srcRec: '내 목소리 녹음',
    previewPraise: '미리 듣기',
    recSection: '내 목소리 녹음',
    recHint: '마이크로 "정말 잘했어!" 같은 칭찬을 10초 안팎으로 녹음해 두면 완료할 때 내 목소리로 들려줘요.',
    recStart: '녹음 시작',
    recStop: '녹음 중지',
    recPlay: '미리 듣기',
    recDel: '삭제',
    recorded: '녹음이 저장되어 있어요.',
    noRecording: '아직 녹음이 없어요.',
    recSaved: '녹음 저장 완료! 칭찬 음성으로 사용할게요.',
    recDeleted: '녹음을 삭제했어요.',
    micDenied: '마이크를 쓸 수 없어요. 브라우저 설정에서 마이크 권한을 허용해 주세요.',
    recUnsupported: '이 브라우저에서는 녹음을 지원하지 않아요.',
    charSection: '포켓몬 캐릭터 꾸미기',
    charHint: '이름과 이미지를 바꿀 수 있어요. 이미지 파일을 올리면 바로 적용돼요.',
    nameKo: '이름(한국어)',
    nameEn: '이름(영어)',
    imgUrl: '이미지 URL',
    upload: '이미지 올리기',
    resetItem: '기본값',
    uploadedImg: '업로드한 이미지 사용 중',
    dataSection: '데이터',
    resetTodayBtn: '오늘 도장·체크 지우기',
    resetAllBtn: '모든 기록 초기화',
    resetTodayMsg: '오늘 받은 도장과 체크를 모두 지울까요? 만난 포켓몬은 그대로 남아요.',
    resetAllMsg: '정말 모든 기록을 지울까요? 루틴·숙제·준비물·도감이 처음 상태로 돌아가요.',
    confirmTitle: '확인',
    cancel: '취소',
    ok: '네, 지울게요',
    close: '닫기',
    resetDone: '오늘 기록을 초기화했어요.',
    allReset: '모든 기록을 처음 상태로 되돌렸어요.',
    savedImg: '이미지를 적용했어요.',
    imgTooBig: '이미지를 저장하지 못했어요. 더 작은 파일을 써 주세요.',
    dexDetailLocked: '아직 만나지 못한 포켓몬이에요. 도장을 모아 만나 보세요!',
    dexDetailOwned: '와! {name}, 만나서 반가워!',
    dexTapHint: '친구를 눌러 크게 볼 수 있어요.',
    weekendOnToast: '주말 모드로 바꿨어요!',
    weekendOffToast: '평일 모드로 돌아왔어요.',
    emptyName: '이름 없음',
    nothingToDo: '완료! 오늘 루틴을 모두 해냈어요.',
    seal: '도장',
    save: '저장',
    backwards: '이전으로'
  },
  en: {
    appTitle: "Wonjun's Daily Routine",
    appSubtitle: "Collect stamps and meet Pokémon today!",
    langLabel: 'Language',
    weekendMode: 'Weekend mode',
    settings: 'Settings',
    todayStamps: "Today's stamps",
    stampUnit: '',
    dexProgressLabel: 'Pokédex',
    todayProgress: "Today's progress",
    resetToday: 'Reset today',
    morningTitle: 'Morning routine',
    eveningTitle: 'Evening routine',
    kidTitle: "Kid's to-dos",
    momTitle: "Mom's to-dos",
    weekendTitle: 'Weekend routine',
    weekendNote: 'Weekend & holiday mode',
    homeworkTitle: "Today's homework",
    suppliesTitle: "Tomorrow's supplies",
    dexTitle: 'Pokédex',
    edit: 'Edit',
    doneEditing: 'Done',
    addItem: '+ Add item',
    noItems: 'No items yet. Tap Edit to add one.',
    delete: 'Delete',
    tomorrowBadge: 'Tomorrow',
    tomorrowIs: 'Tomorrow is',
    tomorrowEmpty: 'Nothing to bring tomorrow!',
    editByDay: 'Edit supplies by day',
    addSupplyPlaceholder: 'Add a supply',
    add: 'Add',
    noSupplies: 'No supplies for this day.',
    dexHint: 'Complete a routine or homework to meet one Pokémon.',
    dexNote: 'Your collection keeps growing. Reset today never removes Pokémon you met.',
    newPokemon: 'You met a new Pokémon, {name}!',
    allCollected: 'You filled the whole Pokédex!',
    keepGoing: 'Collect stamps to fill the Pokédex!',
    settingsTitle: 'Settings',
    praiseSection: 'Praise voice',
    praiseOn: 'Play a praise voice when a task is done',
    srcTts: 'Default voice',
    srcRec: 'My recorded voice',
    previewPraise: 'Preview',
    recSection: 'Record my voice',
    recHint: 'Record a short praise like "Great job!" with your mic, and it plays in your own voice when a task is done.',
    recStart: 'Start recording',
    recStop: 'Stop recording',
    recPlay: 'Preview',
    recDel: 'Delete',
    recorded: 'A recording is saved.',
    noRecording: 'No recording yet.',
    recSaved: 'Saved! Your voice will be used for praise.',
    recDeleted: 'Recording deleted.',
    micDenied: 'The microphone is unavailable. Please allow microphone access in your browser settings.',
    recUnsupported: 'This browser does not support recording.',
    charSection: 'Customize Pokémon characters',
    charHint: 'Change names and images. Uploading an image applies it right away.',
    nameKo: 'Name (Korean)',
    nameEn: 'Name (English)',
    imgUrl: 'Image URL',
    upload: 'Upload image',
    resetItem: 'Default',
    uploadedImg: 'Using an uploaded image',
    dataSection: 'Data',
    resetTodayBtn: "Clear today's stamps & checks",
    resetAllBtn: 'Reset everything',
    resetTodayMsg: "Clear today's stamps and checks? Pokémon you already met stay.",
    resetAllMsg: 'Reset all records? Routines, homework, supplies and Pokédex go back to the start.',
    confirmTitle: 'Confirm',
    cancel: 'Cancel',
    ok: 'Yes, clear it',
    close: 'Close',
    resetDone: "Today's record has been reset.",
    allReset: 'Everything is back to the start.',
    savedImg: 'Image applied.',
    imgTooBig: 'Could not save the image. Try a smaller file.',
    dexDetailLocked: "You haven't met this Pokémon yet. Collect stamps to meet it!",
    dexDetailOwned: 'Wow, {name}! Nice to meet you!',
    dexTapHint: 'Tap a friend to see it big.',
    weekendOnToast: 'Weekend mode is on!',
    weekendOffToast: 'Back to weekday mode.',
    emptyName: 'Unnamed',
    nothingToDo: "All done! You finished today's routines.",
    seal: 'STAMP',
    save: 'Save',
    backwards: 'Back'
  }
};

/* ------------------------------ 기본 데이터 ------------------------------ */
function uid() {
  return 'i' + Math.random().toString(36).slice(2, 9);
}
function item(ko, en) {
  return { id: uid(), ko: ko, en: en };
}

function defaultRoutines() {
  return {
    morning: [
      item('아침밥 먹기', 'Eat breakfast'),
      item('옷 입기', 'Get dressed'),
      item('세수하고 양치하기', 'Wash up & brush teeth'),
      item('가방 챙기기', 'Pack the bag')
    ],
    eveningKid: [
      item('언어전달 쓰기', 'Write the language note'),
      item('슈퍼파닉스 1챕터 풀기', 'Finish 1 Super Phonics chapter'),
      item('소마셈 2페이지 풀기', 'Do 2 pages of Soma Math'),
      item('가방 챙기기 (간식·물통·투약의뢰서)', 'Pack the bag (snack, water, medication form)')
    ],
    eveningMom: [
      item('내 가방 챙기기', 'Pack my bag'),
      item('다음날 도시락 싸기', "Make tomorrow's lunchbox"),
      item('다음날 입을 옷 준비해 놓기', "Lay out tomorrow's clothes"),
      item('샤워하고 자기', 'Shower and get to bed')
    ],
    weekend: [
      item('아침 천천히 먹기', 'Take time over breakfast'),
      item('장난감 정리하기', 'Tidy up the toys'),
      item('가족 나들이 다녀오기', 'Go on a family outing'),
      item('책 2권 읽기', 'Read 2 books'),
      item('낮잠 자기', 'Take an afternoon nap'),
      item('내일 준비하기', 'Get ready for tomorrow')
    ]
  };
}

function defaultHomework() {
  return [
    item('학습지 1장 풀기', 'Do 1 workbook page'),
    item('책 2권 읽기', 'Read 2 books'),
    item('수학 문제집 풀기', 'Solve the math workbook')
  ];
}

function defaultSupplies() {
  const s = {};
  DAY_KEYS.forEach(k => { s[k] = []; });
  s.mon = [item('실내화', 'Indoor shoes')];
  s.tue = [item('독서가방', 'Reading bag')];
  return s;
}

function defaultDex() {
  return DEX_SEED.map(p => ({
    key: p.key, id: p.id, ko: p.ko, en: p.en, img: ART(p.id), custom: false
  }));
}

function defaultState() {
  const now = new Date();
  return {
    version: 1,
    lang: 'ko',
    weekendMode: isWeekend(now),
    praiseOn: true,
    praiseSource: 'tts',
    day: dateKey(now),
    routines: defaultRoutines(),
    homework: defaultHomework(),
    supplies: defaultSupplies(),
    dex: defaultDex(),
    collected: [],
    doneIds: [],
    awardedIds: []
  };
}

/* ------------------------------ 날짜 유틸 -------------------------------- */
function pad2(n) { return String(n).padStart(2, '0'); }
function dateKey(d) {
  d = d || new Date();
  return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
}
function mondayIndex(d) {
  d = d || new Date();
  return (d.getDay() + 6) % 7; // 0 = 월요일
}
function isWeekend(d) {
  d = d || new Date();
  const day = d.getDay();
  return day === 0 || day === 6;
}
function tomorrowIndex() {
  return (mondayIndex() + 1) % 7;
}
function weekName(i) {
  return (state.lang === 'en' ? WEEK_EN : WEEK_KO)[i];
}
function formatDate() {
  const d = new Date();
  if (state.lang === 'en') {
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  }
  return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일 (' + WEEK_KO[mondayIndex(d)] + ')';
}

/* ------------------------------ 상태 ------------------------------------ */
function mergeState(base, saved) {
  if (!saved || typeof saved !== 'object') return base;
  const out = Object.assign({}, base, saved);
  // 구조가 깨진 값은 기본값으로 되돌린다
  if (!out.routines || typeof out.routines !== 'object') out.routines = base.routines;
  ['morning', 'eveningKid', 'eveningMom', 'weekend'].forEach(k => {
    if (!Array.isArray(out.routines[k])) out.routines[k] = base.routines[k];
  });
  if (!Array.isArray(out.homework)) out.homework = base.homework;
  if (!out.supplies || typeof out.supplies !== 'object') out.supplies = base.supplies;
  DAY_KEYS.forEach(k => { if (!Array.isArray(out.supplies[k])) out.supplies[k] = []; });
  if (!Array.isArray(out.dex) || !out.dex.length) out.dex = base.dex;
  if (!Array.isArray(out.collected)) out.collected = [];
  if (!Array.isArray(out.doneIds)) out.doneIds = [];
  if (!Array.isArray(out.awardedIds)) out.awardedIds = [];
  if (out.lang !== 'ko' && out.lang !== 'en') out.lang = 'ko';
  if (out.praiseSource !== 'tts' && out.praiseSource !== 'rec') out.praiseSource = 'tts';
  return out;
}

function loadState() {
  const base = defaultState();
  let saved = null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) saved = JSON.parse(raw);
  } catch (e) { saved = null; }
  const s = mergeState(base, saved);
  rolloverIfNeeded(s);
  return s;
}

function rolloverIfNeeded(s) {
  const today = dateKey();
  if (s.day !== today) {
    s.day = today;
    s.doneIds = [];
    s.awardedIds = [];
    s.weekendMode = isWeekend();
  }
}

let state = loadState();

/* 휘발성 UI 상태 */
const ui = {
  editing: {},          // { listKey: true }
  suppliesDay: null,    // 0..6
  settingsOpen: false,
  confirmCfg: null,
  focusId: null,
  rec: { recording: false, seconds: 0, has: false, error: '', timer: null, recorder: null, stream: null, chunks: [] },
  imgDebounce: null
};

/* ------------------------------ DOM 헬퍼 -------------------------------- */
const root = document.getElementById('root');
const elSettings = document.getElementById('settingsModal');
const elDex = document.getElementById('dexModal');
const elConfirm = document.getElementById('confirmModal');
const elCelebrate = document.getElementById('celebrate');
const elToast = document.getElementById('toast');

const T = () => UI[state.lang];
function esc(v) {
  return String(v == null ? '' : v).replace(/[&<>"']/g, c => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
  ));
}
function pick(o) {
  if (!o) return '';
  if (state.lang === 'en') return o.en || o.ko || '';
  return o.ko || o.en || '';
}
function pct(a, b) {
  if (!b) return 0;
  return Math.max(0, Math.min(100, Math.round((a / b) * 100)));
}
function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch (e) {
    toast(T().imgTooBig);
    return false;
  }
}

/* ------------------------------ 데이터 접근 ----------------------------- */
function getList(key) {
  if (key === 'homework') return state.homework;
  return state.routines[key] || [];
}
function activeLists() {
  return state.weekendMode ? ['weekend'] : ['morning', 'eveningKid', 'eveningMom'];
}
function todayTotal() {
  let n = state.homework.length;
  activeLists().forEach(k => { n += getList(k).length; });
  return n;
}
function isDone(id) {
  return state.doneIds.indexOf(id) !== -1;
}

/* ------------------------------ 음성 / 소리 ------------------------------ */
const PRAISE = {
  ko: ['정말 잘했어요!', '최고예요!', '스스로 해냈네요, 멋져요!', '우와, 대단해요!', '또 하나 해냈어요!', '칭찬 도장 쾅!'],
  en: ['Great job!', 'You did it!', 'Awesome work!', 'So proud of you!', 'Amazing!', 'Another stamp for you!']
};
let actx = null;

function chime() {
  if (!state.praiseOn) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    actx = actx || new AC();
    if (actx.state === 'suspended') actx.resume();
    const now = actx.currentTime;
    [880, 1318.5].forEach((f, i) => {
      const o = actx.createOscillator();
      const g = actx.createGain();
      o.type = 'sine';
      o.frequency.value = f;
      const t0 = now + i * 0.08;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(0.09, t0 + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.22);
      o.connect(g);
      g.connect(actx.destination);
      o.start(t0);
      o.stop(t0 + 0.26);
    });
  } catch (e) { /* 소리는 실패해도 무시 */ }
}

function speak(text) {
  if (!('speechSynthesis' in window)) return;
  try {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = state.lang === 'ko' ? 'ko-KR' : 'en-US';
    u.rate = 0.95;
    u.pitch = 1.15;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
  } catch (e) { /* 무시 */ }
}

function ttsPraise() {
  const list = PRAISE[state.lang] || PRAISE.ko;
  speak(list[Math.floor(Math.random() * list.length)]);
}

function praise() {
  if (!state.praiseOn) return;
  if (state.praiseSource === 'rec') {
    playRecording().then(ok => { if (!ok) ttsPraise(); }).catch(() => ttsPraise());
  } else {
    ttsPraise();
  }
}

/* ------------------------------ IndexedDB ------------------------------- */
function idbOpen() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) { reject(new Error('no-idb')); return; }
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(DB_STORE)) db.createObjectStore(DB_STORE);
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
function idbGet(key) {
  return idbOpen().then(db => new Promise((resolve, reject) => {
    const tx = db.transaction(DB_STORE, 'readonly');
    const req = tx.objectStore(DB_STORE).get(key);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = () => reject(req.error);
  }));
}
function idbSet(key, value) {
  return idbOpen().then(db => new Promise((resolve, reject) => {
    const tx = db.transaction(DB_STORE, 'readwrite');
    tx.objectStore(DB_STORE).put(value, key);
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  }));
}
function idbDel(key) {
  return idbOpen().then(db => new Promise((resolve, reject) => {
    const tx = db.transaction(DB_STORE, 'readwrite');
    tx.objectStore(DB_STORE).delete(key);
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  }));
}

let currentAudio = null;
function playRecording() {
  return idbGet('praise').then(rec => {
    if (!rec || !rec.blob) return false;
    try {
      if (currentAudio) { try { currentAudio.pause(); } catch (e) {} }
      const url = URL.createObjectURL(rec.blob);
      const a = new Audio(url);
      currentAudio = a;
      a.onended = () => URL.revokeObjectURL(url);
      const p = a.play();
      if (p && p.catch) p.catch(() => { URL.revokeObjectURL(url); });
      return true;
    } catch (e) {
      return false;
    }
  });
}

function pickMimeType() {
  if (typeof MediaRecorder === 'undefined' || !MediaRecorder.isTypeSupported) return '';
  const candidates = [
    'audio/mp4;codecs=mp4a.40.2',
    'audio/mp4',
    'audio/webm;codecs=opus',
    'audio/webm',
    'audio/ogg;codecs=opus'
  ];
  for (let i = 0; i < candidates.length; i++) {
    try { if (MediaRecorder.isTypeSupported(candidates[i])) return candidates[i]; } catch (e) {}
  }
  return '';
}

async function startRecording() {
  const t = T();
  if (typeof MediaRecorder === 'undefined' || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    ui.rec.error = t.recUnsupported;
    refreshRecSection();
    return;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const mime = pickMimeType();
    const rec = mime ? new MediaRecorder(stream, { mimeType: mime }) : new MediaRecorder(stream);
    ui.rec.stream = stream;
    ui.rec.recorder = rec;
    ui.rec.chunks = [];
    ui.rec.error = '';
    rec.ondataavailable = e => { if (e.data && e.data.size > 0) ui.rec.chunks.push(e.data); };
    rec.onerror = () => {
      ui.rec.error = t.recUnsupported;
      cleanupRecording();
    };
    rec.onstop = async () => {
      const type = rec.mimeType || mime || 'audio/webm';
      const blob = new Blob(ui.rec.chunks, { type: type });
      cleanupRecording();
      if (blob.size > 0) {
        try {
          await idbSet('praise', { blob: blob, type: type, savedAt: Date.now() });
          ui.rec.has = true;
          state.praiseSource = 'rec';
          save();
          toast(t.recSaved);
          render();
        } catch (e) {
          ui.rec.error = t.imgTooBig;
        }
      }
      refreshRecSection();
    };
    rec.start();
    ui.rec.recording = true;
    ui.rec.seconds = 0;
    ui.rec.timer = setInterval(() => {
      ui.rec.seconds += 1;
      if (ui.rec.seconds >= 60) { stopRecording(); return; }
      refreshRecSection();
    }, 1000);
    chime();
    refreshRecSection();
  } catch (e) {
    ui.rec.error = t.micDenied;
    refreshRecSection();
  }
}

function stopRecording() {
  try {
    if (ui.rec.recorder && ui.rec.recorder.state !== 'inactive') ui.rec.recorder.stop();
  } catch (e) { cleanupRecording(); }
}

function cleanupRecording() {
  ui.rec.recording = false;
  if (ui.rec.timer) { clearInterval(ui.rec.timer); ui.rec.timer = null; }
  if (ui.rec.stream) {
    try { ui.rec.stream.getTracks().forEach(tr => tr.stop()); } catch (e) {}
    ui.rec.stream = null;
  }
  ui.rec.recorder = null;
  refreshRecSection();
}

/* ------------------------------ 이미지 업로드 ---------------------------- */
function readImageFile(file) {
  return new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onload = () => {
      const img = new Image();
      img.onload = () => {
        try {
          const max = 256;
          let w = img.width || max;
          let h = img.height || max;
          const scale = Math.min(1, max / Math.max(w, h));
          w = Math.max(1, Math.round(w * scale));
          h = Math.max(1, Math.round(h * scale));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          ctx.clearRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          let out = '';
          try { out = canvas.toDataURL('image/webp', 0.82); } catch (e) { out = ''; }
          if (!out || out.indexOf('data:image') !== 0) out = canvas.toDataURL('image/png');
          resolve(out);
        } catch (e) { reject(e); }
      };
      img.onerror = () => reject(new Error('image-load'));
      img.src = fr.result;
    };
    fr.onerror = () => reject(fr.error);
    fr.readAsDataURL(file);
  });
}

/* ------------------------------ 렌더링 ---------------------------------- */
function render() {
  const t = T();
  document.documentElement.lang = state.lang;
  document.title = t.appTitle;
  const todays = state.doneIds.length;
  const total = todayTotal();
  const dexGot = state.collected.length;
  const dexTotal = state.dex.length;

  root.innerHTML = `
  <header class="topbar">
    <div class="brand">
      <span class="brand-icon" aria-hidden="true"><span class="pokeball"></span><i class="brand-bolt">⚡</i></span>
      <div class="brand-text">
        <h1>${esc(t.appTitle)}</h1>
        <p class="brand-sub">${esc(t.appSubtitle)}</p>
      </div>
    </div>
    <div class="controls">
      <div class="lang-switch" role="group" aria-label="${esc(t.langLabel)}">
        <button type="button" class="${state.lang === 'ko' ? 'on' : ''}" data-action="set-lang" data-lang="ko">한국어</button>
        <button type="button" class="${state.lang === 'en' ? 'on' : ''}" data-action="set-lang" data-lang="en">English</button>
      </div>
      <button type="button" class="weekend-btn ${state.weekendMode ? 'on' : ''}" data-action="toggle-weekend" aria-pressed="${state.weekendMode}" title="${esc(t.weekendMode)}">
        <span class="wb-icon" aria-hidden="true">${state.weekendMode ? '☀️' : '🌙'}</span>
        <span class="wb-label">${esc(t.weekendMode)}</span>
        <span class="switch" aria-hidden="true"><span class="knob"></span></span>
      </button>
      <button type="button" class="icon-btn" data-action="open-settings" aria-label="${esc(t.settings)}">
        <span aria-hidden="true">⚙️</span><span class="icon-label">${esc(t.settings)}</span>
      </button>
    </div>
  </header>

  <main class="layout">
    <section class="card hero">
      <div class="hero-main">
        <div class="stamp-block">
          <div class="stamp-face" aria-hidden="true"><span class="pokeball"></span></div>
          <div>
            <div class="stamp-count"><span class="big">${todays}</span><span class="unit">${esc(t.stampUnit)}</span></div>
            <div class="stamp-label">${esc(t.todayStamps)}</div>
          </div>
        </div>
        <div class="hero-divider" aria-hidden="true"></div>
        <div class="hero-info">
          <div class="today-date">📅 ${esc(formatDate())}</div>
          <div class="progress-row"><span>${esc(t.dexProgressLabel)}</span><b>${dexGot} / ${dexTotal}</b></div>
          <div class="bar"><i style="width:${pct(dexGot, dexTotal)}%"></i></div>
          <div class="progress-row small"><span>${esc(t.todayProgress)}</span><b>${todays} / ${total}</b></div>
          <div class="bar amber"><i style="width:${pct(todays, total)}%"></i></div>
        </div>
      </div>
      <button type="button" class="reset-btn" data-action="reset-today">🔄 ${esc(t.resetToday)}</button>
    </section>

    <div class="columns">
      <div class="stack">
        ${state.weekendMode
          ? routineCard('weekend', t.weekendTitle, '🌈', 'weekend', t.weekendNote) + homeworkCard(t)
          : routineCard('morning', t.morningTitle, '🌅', 'morning', '') + eveningCard(t)}
      </div>
      <div class="stack">
        ${state.weekendMode
          ? suppliesCard(t) + dexCard(t)
          : homeworkCard(t) + suppliesCard(t) + dexCard(t)}
      </div>
    </div>

    <footer class="foot">${esc(t.dexNote)}</footer>
  </main>`;

  wireImages(root);
  if (ui.focusId) {
    const target = root.querySelector('[data-id="' + ui.focusId + '"]');
    ui.focusId = null;
    if (target && target.focus) target.focus();
  }
}

function cardHead(title, emoji, right) {
  return `<div class="card-head">
    <h2 class="card-title"><span class="emoji" aria-hidden="true">${emoji}</span><span>${esc(title)}</span></h2>
    <div class="head-actions">${right || ''}</div>
  </div>`;
}

function editButtons(listKey, t) {
  if (ui.editing[listKey]) {
    return `<button type="button" class="mini-btn ok" data-action="edit-done" data-list="${listKey}">✓ ${esc(t.doneEditing)}</button>`;
  }
  return `<button type="button" class="mini-btn" data-action="edit" data-list="${listKey}">✏️ ${esc(t.edit)}</button>`;
}

function itemHTML(listKey, it, t, extra) {
  const done = isDone(it.id);
  const label = pick(it) || t.emptyName;
  return `<button type="button" class="item ${done ? 'done' : ''} ${extra || ''}" data-action="toggle" data-list="${listKey}" data-id="${it.id}" aria-pressed="${done}">
    <span class="check" aria-hidden="true">✓</span>
    <span class="label">${esc(label)}</span>
    ${done ? `<span class="seal" aria-hidden="true">${esc(t.seal)}</span>` : ''}
  </button>`;
}

function editRowHTML(listKey, it, t) {
  return `<div class="edit-row">
    <div class="edit-fields">
      <label class="fld"><span>한</span><input type="text" data-edit="item" data-list="${listKey}" data-id="${it.id}" data-field="ko" value="${esc(it.ko)}" placeholder="${esc(t.nameKo)}" /></label>
      <label class="fld"><span>EN</span><input type="text" data-edit="item" data-list="${listKey}" data-id="${it.id}" data-field="en" value="${esc(it.en)}" placeholder="${esc(t.nameEn)}" /></label>
    </div>
    <button type="button" class="del" data-action="del-item" data-list="${listKey}" data-id="${it.id}" aria-label="${esc(t.delete)}">✕</button>
  </div>`;
}

function listBody(listKey, t, variant) {
  const items = getList(listKey);
  const editing = !!ui.editing[listKey];
  let html = items.map(it => editing ? editRowHTML(listKey, it, t) : itemHTML(listKey, it, t, variant)).join('');
  if (!items.length && !editing) html = `<p class="empty">${esc(t.noItems)}</p>`;
  if (editing) html += `<button type="button" class="add-row" data-action="add-item" data-list="${listKey}">${esc(t.addItem)}</button>`;
  return html;
}

function routineCard(listKey, title, emoji, cls, note) {
  const t = T();
  return `<section class="card routine ${cls}">
    ${cardHead(title, emoji, editButtons(listKey, t) + (note ? `<span class="card-note">${esc(note)}</span>` : ''))}
    <div class="items">${listBody(listKey, t, '')}</div>
  </section>`;
}

function eveningCard(t) {
  return `<section class="card routine evening">
    ${cardHead(t.eveningTitle, '🌙', '')}
    ${subList('eveningKid', t.kidTitle, '🎒', 'kid', t)}
    ${subList('eveningMom', t.momTitle, '💗', 'mom', t)}
  </section>`;
}

function subList(key, title, emoji, cls, t) {
  return `<div class="sub ${cls}">
    <div class="sub-head">
      <h3><span aria-hidden="true">${emoji}</span> ${esc(title)}</h3>
      <div class="head-actions">${editButtons(key, t)}</div>
    </div>
    <div class="items">${listBody(key, t, '')}</div>
  </div>`;
}

function homeworkCard(t) {
  return `<section class="card homework">
    ${cardHead(t.homeworkTitle, '📝', editButtons('homework', t))}
    <div class="items big-items">${listBody('homework', t, 'homework-item')}</div>
  </section>`;
}

function suppliesCard(t) {
  const tomorrow = tomorrowIndex();
  const tomorrowList = state.supplies[DAY_KEYS[tomorrow]] || [];
  const sel = (ui.suppliesDay == null) ? tomorrow : ui.suppliesDay;
  const dayKey = DAY_KEYS[sel];
  const list = state.supplies[dayKey] || [];
  const field = state.lang;

  const chips = tomorrowList.length
    ? tomorrowList.map(s => `<span class="chip">${esc(pick(s))}</span>`).join('')
    : `<span class="muted">${esc(t.tomorrowEmpty)}</span>`;

  const tabs = DAY_KEYS.map((k, i) => `
    <button type="button" class="day-tab ${i === sel ? 'on' : ''} ${i === tomorrow ? 'is-tomorrow' : ''}" data-action="pick-day" data-day="${k}" aria-pressed="${i === sel}">
      ${esc(weekName(i))}${i === tomorrow ? '<i class="dot" aria-hidden="true"></i>' : ''}
    </button>`).join('');

  const rows = list.map(s => `
    <div class="supply-row">
      <input type="text" data-edit="supply" data-day="${dayKey}" data-id="${s.id}" data-field="${field}" value="${esc(s[field] || s.ko || s.en || '')}" placeholder="${esc(t.addSupplyPlaceholder)}" />
      <button type="button" class="del" data-action="del-supply" data-day="${dayKey}" data-id="${s.id}" aria-label="${esc(t.delete)}">✕</button>
    </div>`).join('');

  return `<section class="card supplies">
    ${cardHead(t.suppliesTitle, '📦', `<span class="card-note">${esc(weekName(tomorrow))}</span>`)}
    <div class="tomorrow-box">
      <div class="tomorrow-head">
        <span class="badge">${esc(t.tomorrowBadge)}</span>
        <span>${esc(t.tomorrowIs)} <b>${esc(weekName(tomorrow))}${state.lang === 'ko' ? '요일' : ''}</b></span>
      </div>
      <div class="chips">${chips}</div>
    </div>
    <div class="day-editor">
      <p class="editor-title">${esc(t.editByDay)}</p>
      <div class="day-tabs" role="group">${tabs}</div>
      <div class="supply-list">${rows || `<p class="muted">${esc(t.noSupplies)}</p>`}</div>
      <div class="add-supply">
        <input type="text" id="newSupply" placeholder="${esc(t.addSupplyPlaceholder)}" />
        <button type="button" class="mini-btn" data-action="add-supply" data-day="${dayKey}">${esc(t.add)}</button>
      </div>
    </div>
  </section>`;
}

function dexCell(p) {
  const owned = state.collected.indexOf(p.key) !== -1;
  const name = owned ? (pick(p) || T().emptyName) : '???';
  return `<button type="button" class="dex-cell ${owned ? 'owned' : 'locked'}" data-action="open-dex" data-key="${p.key}" aria-label="${esc(name)}">
    <span class="dex-art"><img src="${esc(p.img)}" alt="${esc(name)}" loading="lazy" data-fb="1" /></span>
    <span class="dex-meta">
      <span class="no">#${pad2dex(p.id)}</span>
      <span class="nm">${esc(name)}</span>
    </span>
    ${owned ? '<span class="owned-star" aria-hidden="true"></span>' : ''}
  </button>`;
}
function pad2dex(id) {
  return String(id).padStart(3, '0');
}

/* 받침에 맞는 한국어 조사 (을/를) */
function withObjectParticle(name) {
  const last = (name || '').trim().slice(-1);
  const code = last.charCodeAt(0);
  if (code >= 0xAC00 && code <= 0xD7A3) {
    const hasBatchim = (code - 0xAC00) % 28 !== 0;
    return name + (hasBatchim ? '을' : '를');
  }
  return name + '을(를)';
}

function dexCard(t) {
  const got = state.collected.length;
  const total = state.dex.length;
  return `<section class="card dex">
    ${cardHead(t.dexTitle, '<span class="mini-ball"></span>', `<span class="dex-count">${got} / ${total}</span>`)}
    <p class="dex-hint">${esc(t.dexHint)}</p>
    <div class="dex-grid">${state.dex.map(dexCell).join('')}</div>
    <p class="dex-tap-hint">${esc(t.dexTapHint)}</p>
  </section>`;
}

function wireImages(scope) {
  const imgs = scope.querySelectorAll('img[data-fb]');
  for (let i = 0; i < imgs.length; i++) {
    if (imgs[i].dataset.wired) continue;
    imgs[i].dataset.wired = '1';
    imgs[i].addEventListener('error', function handler() {
      this.removeEventListener('error', handler);
      this.src = FALLBACK_IMG;
      this.classList.add('fallback');
    });
  }
}

/* ------------------------------ 토스트 ---------------------------------- */
let toastTimer = null;
function toast(msg) {
  elToast.textContent = msg;
  elToast.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => elToast.classList.remove('show'), 2400);
}

/* ------------------------------ 축하 연출 -------------------------------- */
let celebrateTimer = null;
function celebrate(p) {
  const t = T();
  const name = pick(p) || t.emptyName;
  const target = state.lang === 'ko' ? withObjectParticle(name) : name;
  elCelebrate.innerHTML = `<div class="celebrate-card">
    <i class="spark s1" aria-hidden="true"></i>
    <i class="spark s2" aria-hidden="true"></i>
    <i class="spark s3" aria-hidden="true"></i>
    <img src="${esc(p.img)}" alt="${esc(name)}" data-fb="1" />
    <p class="cel-title">${esc(t.newPokemon.replace('{name}', target))}</p>
    <p class="cel-sub">${esc(t.keepGoing)}</p>
  </div>`;
  wireImages(elCelebrate);
  elCelebrate.classList.remove('hidden');
  // 강제 리플로우 후 애니메이션
  void elCelebrate.offsetWidth;
  elCelebrate.classList.add('show');
  if (celebrateTimer) clearTimeout(celebrateTimer);
  celebrateTimer = setTimeout(() => {
    elCelebrate.classList.remove('show');
    elCelebrate.classList.add('hidden');
  }, 2300);
}

/* ------------------------------ 동작: 완료 ------------------------------ */
function collectNext() {
  const next = state.dex.find(p => state.collected.indexOf(p.key) === -1);
  if (!next) return null;
  state.collected.push(next.key);
  return next;
}

function toggleItem(listKey, id) {
  const list = getList(listKey);
  const it = list.find(x => x.id === id);
  if (!it) return;

  if (isDone(id)) {
    state.doneIds = state.doneIds.filter(x => x !== id);
    save();
    render();
    return;
  }

  state.doneIds.push(id);
  let newP = null;
  if (state.awardedIds.indexOf(id) === -1) {
    state.awardedIds.push(id);
    newP = collectNext();
  }
  save();
  render();
  chime();

  if (newP) {
    celebrate(newP);
    if (state.collected.length === state.dex.length) {
      const t = T();
      setTimeout(() => toast(t.allCollected), 2500);
    }
  }
  praise();

  if (state.doneIds.length === todayTotal() && todayTotal() > 0) {
    setTimeout(() => toast(T().nothingToDo), 700);
  }
}

/* ------------------------------ 동작: 편집 ------------------------------ */
function addItem(listKey) {
  const list = getList(listKey);
  const it = { id: uid(), ko: '', en: '' };
  list.push(it);
  ui.focusId = it.id;
  save();
  render();
}
function deleteItem(listKey, id) {
  if (listKey === 'homework') {
    state.homework = state.homework.filter(x => x.id !== id);
  } else if (state.routines[listKey]) {
    state.routines[listKey] = state.routines[listKey].filter(x => x.id !== id);
  }
  state.doneIds = state.doneIds.filter(x => x !== id);
  save();
  render();
}
function updateItemField(listKey, id, field, value) {
  const list = getList(listKey);
  const it = list.find(x => x.id === id);
  if (!it) return;
  it[field] = value;
  save();
}

/* ------------------------------ 동작: 준비물 ---------------------------- */
/* 내일 준비물 큰 박스만 다시 그리기 (준비물 텍스트 수정 시) */
function refreshTomorrowBox() {
  const box = root.querySelector('.tomorrow-box .chips');
  if (!box) return;
  const list = state.supplies[DAY_KEYS[tomorrowIndex()]] || [];
  box.innerHTML = list.length
    ? list.map(s => `<span class="chip">${esc(pick(s))}</span>`).join('')
    : `<span class="muted">${esc(T().tomorrowEmpty)}</span>`;
}

function addSupply(dayKey) {
  const input = document.getElementById('newSupply');
  const value = input ? input.value.trim() : '';
  if (!value) { if (input) input.focus(); return; }
  if (!Array.isArray(state.supplies[dayKey])) state.supplies[dayKey] = [];
  const it = { id: uid(), ko: '', en: '' };
  it[state.lang] = value;
  state.supplies[dayKey].push(it);
  save();
  render();
  toast(value);
}
function deleteSupply(dayKey, id) {
  if (!Array.isArray(state.supplies[dayKey])) return;
  state.supplies[dayKey] = state.supplies[dayKey].filter(x => x.id !== id);
  save();
  render();
}

/* ------------------------------ 동작: 오늘 초기화 ----------------------- */
function resetToday() {
  state.doneIds = [];
  state.awardedIds = [];
  state.day = dateKey();
  save();
  render();
  if (ui.settingsOpen) renderSettings();
  toast(T().resetDone);
}
function resetAll() {
  const lang = state.lang;
  state = defaultState();
  state.lang = lang;
  save();
  render();
  if (ui.settingsOpen) renderSettings();
  toast(T().allReset);
}

/* ------------------------------ 확인 대화상자 --------------------------- */
function askConfirm(title, message, onOk) {
  ui.confirmCfg = { title: title, message: message, onOk: onOk };
  const t = T();
  elConfirm.innerHTML = `<div class="modal-back" data-action="confirm-cancel"></div>
    <div class="modal-card narrow" role="dialog" aria-modal="true" aria-label="${esc(title)}">
      <div class="modal-head"><h2>⚠️ ${esc(title)}</h2></div>
      <div class="modal-body"><p class="confirm-msg">${esc(message)}</p></div>
      <div class="modal-foot">
        <button type="button" class="btn ghost" data-action="confirm-cancel">${esc(t.cancel)}</button>
        <button type="button" class="btn danger" data-action="confirm-ok">${esc(t.ok)}</button>
      </div>
    </div>`;
  elConfirm.classList.remove('hidden');
  document.body.classList.add('modal-open');
}
function closeConfirm() {
  elConfirm.classList.add('hidden');
  elConfirm.innerHTML = '';
  ui.confirmCfg = null;
  if (elSettings.classList.contains('hidden')) document.body.classList.remove('modal-open');
}

/* ------------------------------ 도감 상세 ------------------------------- */
function openDex(key) {
  const p = state.dex.find(x => x.key === key);
  if (!p) return;
  const t = T();
  const owned = state.collected.indexOf(key) !== -1;
  const name = owned ? (pick(p) || t.emptyName) : '???';
  elDex.innerHTML = `<div class="modal-back" data-action="close-dex"></div>
    <div class="modal-card dex-modal" role="dialog" aria-modal="true" aria-label="${esc(name)}">
      <div class="modal-head">
        <h2>${owned ? '#' + pad2dex(p.id) + ' ' + esc(name) : '#' + pad2dex(p.id)}</h2>
        <button type="button" class="close" data-action="close-dex" aria-label="${esc(t.close)}">✕</button>
      </div>
      <div class="dex-big ${owned ? 'owned' : 'locked'}">
        <img src="${esc(p.img)}" alt="${esc(name)}" data-fb="1" />
      </div>
      <p class="dex-msg">${owned
        ? esc(t.dexDetailOwned.replace('{name}', name))
        : esc(t.dexDetailLocked)}</p>
      <div class="modal-foot">
        <button type="button" class="btn" data-action="close-dex">${esc(t.close)}</button>
      </div>
    </div>`;
  wireImages(elDex);
  elDex.classList.remove('hidden');
  document.body.classList.add('modal-open');
}
function closeDex() {
  elDex.classList.add('hidden');
  elDex.innerHTML = '';
  if (elSettings.classList.contains('hidden') && elConfirm.classList.contains('hidden')) {
    document.body.classList.remove('modal-open');
  }
}

/* ------------------------------ 설정 모달 ------------------------------- */
function openSettings() {
  ui.settingsOpen = true;
  renderSettings();
  elSettings.classList.remove('hidden');
  document.body.classList.add('modal-open');
}
function closeSettings() {
  ui.settingsOpen = false;
  elSettings.classList.add('hidden');
  elSettings.innerHTML = '';
  if (elDex.classList.contains('hidden') && elConfirm.classList.contains('hidden')) {
    document.body.classList.remove('modal-open');
  }
  render();
}

function renderSettings() {
  const t = T();
  let scrollTop = 0;
  const prevBody = elSettings.querySelector('.modal-body');
  if (prevBody) scrollTop = prevBody.scrollTop;

  elSettings.innerHTML = `<div class="modal-back" data-action="close-settings"></div>
    <div class="modal-card settings" role="dialog" aria-modal="true" aria-label="${esc(t.settings)}">
      <div class="modal-head">
        <h2>⚙️ ${esc(t.settings)}</h2>
        <button type="button" class="close" data-action="close-settings" aria-label="${esc(t.close)}">✕</button>
      </div>
      <div class="modal-body">

        <section class="setting-block">
          <h3>🔊 ${esc(t.praiseSection)}</h3>
          <label class="switch-row">
            <span>${esc(t.praiseOn)}</span>
            <input type="checkbox" data-setting="praiseOn" ${state.praiseOn ? 'checked' : ''} />
            <span class="sw" aria-hidden="true"></span>
          </label>
          <div class="seg">
            <button type="button" class="seg-btn ${state.praiseSource === 'tts' ? 'on' : ''}" data-action="set-source" data-source="tts">${esc(t.srcTts)}</button>
            <button type="button" class="seg-btn ${state.praiseSource === 'rec' ? 'on' : ''}" data-action="set-source" data-source="rec">${esc(t.srcRec)}</button>
          </div>
          <button type="button" class="btn small ghost preview-btn" data-action="praise-preview">🔈 ${esc(t.previewPraise)}</button>
        </section>

        <section class="setting-block" id="recSection">${recSectionHTML(t)}</section>

        <section class="setting-block">
          <h3>🎨 ${esc(t.charSection)}</h3>
          <p class="muted small">${esc(t.charHint)}</p>
          <div class="char-list">
            ${state.dex.map(charRowHTML).join('')}
          </div>
        </section>

        <section class="setting-block">
          <h3>🧹 ${esc(t.dataSection)}</h3>
          <div class="data-actions">
            <button type="button" class="btn ghost" data-action="reset-today">🔄 ${esc(t.resetTodayBtn)}</button>
            <button type="button" class="btn danger ghost" data-action="reset-all">🗑 ${esc(t.resetAllBtn)}</button>
          </div>
        </section>

      </div>
      <div class="modal-foot">
        <button type="button" class="btn" data-action="close-settings">${esc(t.close)}</button>
      </div>
    </div>`;

  wireImages(elSettings);
  const body = elSettings.querySelector('.modal-body');
  if (body && scrollTop) body.scrollTop = scrollTop;
}

function recSectionHTML(t) {
  const r = ui.rec;
  const status = r.has ? '✅ ' + esc(t.recorded) : '⚪ ' + esc(t.noRecording);
  const actionBtn = r.recording
    ? `<button type="button" class="btn danger" data-action="rec-stop">⏹ ${esc(t.recStop)} (${r.seconds}s)</button>`
    : `<button type="button" class="btn" data-action="rec-start">⏺ ${esc(t.recStart)}</button>`;
  return `<h3>🎙️ ${esc(t.recSection)}</h3>
    <p class="muted small">${esc(t.recHint)}</p>
    <p class="rec-status ${r.has ? 'has' : ''}">${status}</p>
    <div class="rec-actions">
      ${actionBtn}
      <button type="button" class="btn small ghost" data-action="rec-play" ${r.has ? '' : 'disabled'}>▶ ${esc(t.recPlay)}</button>
      <button type="button" class="btn small ghost" data-action="rec-del" ${r.has ? '' : 'disabled'}>🗑 ${esc(t.recDel)}</button>
    </div>
    ${r.error ? `<p class="error">${esc(r.error)}</p>` : ''}
    ${r.recording ? '<div class="rec-pulse" aria-hidden="true"><span></span><span></span><span></span></div>' : ''}`;
}

function refreshRecSection() {
  const sec = document.getElementById('recSection');
  if (!sec) return;
  sec.innerHTML = recSectionHTML(T());
}

function charRowHTML(p) {
  const t = T();
  const name = pick(p) || t.emptyName;
  const isData = p.img.indexOf('data:') === 0;
  return `<details class="char-row">
    <summary>
      <img src="${esc(p.img)}" alt="" data-fb="1" />
      <span class="char-name">${esc(name)}</span>
      <span class="no">#${pad2dex(p.id)}</span>
    </summary>
    <div class="char-fields">
      <label class="fld"><span>${esc(t.nameKo)}</span><input type="text" data-dex="${p.key}" data-field="ko" value="${esc(p.ko)}" /></label>
      <label class="fld"><span>${esc(t.nameEn)}</span><input type="text" data-dex="${p.key}" data-field="en" value="${esc(p.en)}" /></label>
      <label class="fld wide"><span>${esc(t.imgUrl)}</span><input type="url" data-dex="${p.key}" data-field="img" value="${isData ? '' : esc(p.img)}" placeholder="https://..." /></label>
      ${isData ? `<p class="muted small">${esc(t.uploadedImg)}</p>` : ''}
      <div class="char-buttons">
        <label class="btn small file-btn">📁 ${esc(t.upload)}<input type="file" accept="image/*" data-upload="${p.key}" /></label>
        <button type="button" class="btn small ghost" data-action="dex-reset" data-key="${p.key}">↩ ${esc(t.resetItem)}</button>
      </div>
    </div>
  </details>`;
}

/* ------------------------------ 이벤트 ---------------------------------- */
document.addEventListener('click', function (e) {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;
  const t = T();

  switch (action) {
    case 'set-lang': {
      const lang = el.dataset.lang;
      if (lang === state.lang) return;
      state.lang = lang;
      save();
      render();
      if (ui.settingsOpen) renderSettings();
      break;
    }
    case 'toggle-weekend': {
      state.weekendMode = !state.weekendMode;
      ui.suppliesDay = null;
      save();
      render();
      toast(state.weekendMode ? t.weekendOnToast : t.weekendOffToast);
      break;
    }
    case 'open-settings':
      openSettings();
      break;
    case 'close-settings':
      closeSettings();
      break;
    case 'toggle': {
      const id = el.dataset.id;
      const list = el.dataset.list;
      if (ui.editing[list]) return;
      toggleItem(list, id);
      break;
    }
    case 'edit':
      ui.editing[el.dataset.list] = true;
      render();
      break;
    case 'edit-done':
      ui.editing[el.dataset.list] = false;
      render();
      break;
    case 'add-item':
      addItem(el.dataset.list);
      break;
    case 'del-item':
      deleteItem(el.dataset.list, el.dataset.id);
      break;
    case 'pick-day':
      ui.suppliesDay = DAY_KEYS.indexOf(el.dataset.day);
      render();
      break;
    case 'add-supply':
      addSupply(el.dataset.day);
      break;
    case 'del-supply':
      deleteSupply(el.dataset.day, el.dataset.id);
      break;
    case 'reset-today':
      askConfirm(t.confirmTitle, t.resetTodayMsg, resetToday);
      break;
    case 'reset-all':
      askConfirm(t.confirmTitle, t.resetAllMsg, resetAll);
      break;
    case 'confirm-ok': {
      const cfg = ui.confirmCfg;
      closeConfirm();
      if (cfg && typeof cfg.onOk === 'function') cfg.onOk();
      break;
    }
    case 'confirm-cancel':
      closeConfirm();
      break;
    case 'open-dex':
      openDex(el.dataset.key);
      break;
    case 'close-dex':
      closeDex();
      break;
    case 'set-source':
      state.praiseSource = el.dataset.source;
      save();
      renderSettings();
      break;
    case 'praise-preview':
      if (state.praiseSource === 'rec') {
        playRecording().then(ok => { if (!ok) ttsPraise(); }).catch(() => ttsPraise());
      } else {
        ttsPraise();
      }
      break;
    case 'rec-start':
      startRecording();
      break;
    case 'rec-stop':
      stopRecording();
      break;
    case 'rec-play':
      playRecording().then(ok => { if (!ok) toast(t.noRecording); }).catch(() => toast(t.noRecording));
      break;
    case 'rec-del':
      idbDel('praise').then(() => {
        ui.rec.has = false;
        ui.rec.error = '';
        if (state.praiseSource === 'rec') state.praiseSource = 'tts';
        save();
        toast(t.recDeleted);
        refreshRecSection();
      }).catch(() => {});
      break;
    case 'dex-reset': {
      const key = el.dataset.key;
      const seed = DEX_SEED.find(s => s.key === key);
      const p = state.dex.find(x => x.key === key);
      if (!seed || !p) return;
      p.ko = seed.ko;
      p.en = seed.en;
      p.img = ART(seed.id);
      p.custom = false;
      save();
      renderSettings();
      render();
      break;
    }
    default:
      break;
  }
});

document.addEventListener('input', function (e) {
  const inp = e.target;

  // 루틴/숙제 항목 텍스트
  if (inp.matches('[data-edit="item"]')) {
    updateItemField(inp.dataset.list, inp.dataset.id, inp.dataset.field, inp.value);
    return;
  }
  // 준비물 텍스트
  if (inp.matches('[data-edit="supply"]')) {
    const dayKey = inp.dataset.day;
    const list = state.supplies[dayKey] || [];
    const it = list.find(x => x.id === inp.dataset.id);
    if (!it) return;
    it[inp.dataset.field] = inp.value;
    save();
    refreshTomorrowBox();
    return;
  }
  // 도감 캐릭터 설정
  if (inp.matches('[data-dex]')) {
    const p = state.dex.find(x => x.key === inp.dataset.dex);
    if (!p) return;
    const field = inp.dataset.field;
    if (field === 'img') {
      if (!inp.value.trim()) return;
      p.img = inp.value.trim();
      p.custom = true;
    } else {
      p[field] = inp.value;
      p.custom = true;
    }
    save();
    // 요약 썸네일 이름 갱신
    const row = inp.closest('.char-row');
    if (row) {
      const nm = row.querySelector('.char-name');
      if (nm) nm.textContent = pick(p) || T().emptyName;
    }
    if (field === 'img') {
      // 주소 입력이 멈추면 설정 목록을 다시 그려 썸네일/폴백을 갱신한다
      clearTimeout(ui.imgDebounce);
      ui.imgDebounce = setTimeout(() => { if (ui.settingsOpen) renderSettings(); }, 900);
    }
    return;
  }
});

document.addEventListener('change', function (e) {
  const el = e.target;
  if (el.matches('[data-setting="praiseOn"]')) {
    state.praiseOn = !!el.checked;
    save();
    return;
  }
  if (el.matches('input[type="file"][data-upload]')) {
    const file = el.files && el.files[0];
    const key = el.dataset.upload;
    if (!file) return;
    readImageFile(file).then(dataUrl => {
      const p = state.dex.find(x => x.key === key);
      if (!p || !dataUrl) return;
      p.img = dataUrl;
      p.custom = true;
      if (save()) toast(T().savedImg);
      renderSettings();
      render();
    }).catch(() => {
      toast(T().imgTooBig);
    });
  }
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Enter' && e.target && e.target.id === 'newSupply') {
    e.preventDefault();
    const dayKey = DAY_KEYS[(ui.suppliesDay == null) ? tomorrowIndex() : ui.suppliesDay];
    addSupply(dayKey);
    return;
  }
  if (e.key === 'Escape') {
    if (!elConfirm.classList.contains('hidden')) { closeConfirm(); return; }
    if (!elDex.classList.contains('hidden')) { closeDex(); return; }
    if (!elSettings.classList.contains('hidden')) { closeSettings(); return; }
  }
});

/* ------------------------------ 시작 ------------------------------------ */
(function init() {
  render();
  // 녹음 존재 여부 확인
  idbGet('praise').then(rec => {
    ui.rec.has = !!(rec && rec.blob);
  }).catch(() => { ui.rec.has = false; });

  // 자정이 지나면 자동으로 새 날로
  setInterval(() => {
    const today = dateKey();
    if (state.day !== today) {
      rolloverIfNeeded(state);
      save();
      render();
    }
  }, 60000);

  // 탭이 다시 보일 때도 확인
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && state.day !== dateKey()) {
      rolloverIfNeeded(state);
      save();
      render();
    }
  });
})();
