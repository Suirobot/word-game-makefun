// main.js — Anagram Vault screen driver: renders state, reads keyboard and
// tile clicks, runs the vault timer, and exposes deterministic ?shot= states
// so the maker's screenshots show the real game (start / mid-round / end).

import { VAULTS } from './words.js';
import { createGame, currentVault, submitWord, settleVault, shuffleLetters } from './engine.js';

const $ = (id) => document.getElementById(id);
const screens = { start: $('screen-start'), play: $('screen-play'), end: $('screen-end') };

let state = createGame();
let rackOrder = '';
let typed = [];          // indices into rackOrder the player has used, in order
let secondsLeft = 0;
let timer = null;
let feedbackTimer = null;

function show(name) {
  for (const [k, el] of Object.entries(screens)) el.classList.toggle('hidden', k !== name);
}

function currentWord() {
  return typed.map((i) => rackOrder[i]).join('');
}

function render() {
  const vault = currentVault(state);
  $('hud-vault').textContent = `Vault ${Math.min(state.vaultIndex + 1, VAULTS.length)} of ${VAULTS.length}`;
  $('hud-score').textContent = `Score ${state.totalScore + state.score}`;
  $('hud-target').textContent = `Target ${vault.target}`;
  $('hud-time').textContent = `⏱ ${Math.max(0, secondsLeft)}`;
  $('vault-door').textContent = `VAULT ${state.vaultIndex + 1} · ${vault.name} — target ${vault.target} pts`;
  $('progress').style.width = `${Math.min(100, (state.score / vault.target) * 100)}%`;
  const w = currentWord();
  $('current-word').textContent = w ? w.split('').join(' ') : '_ _ _';
  const rack = $('rack');
  rack.innerHTML = '';
  [...rackOrder].forEach((ch, i) => {
    const b = document.createElement('button');
    b.className = 'tile' + (typed.includes(i) ? ' used' : '');
    b.textContent = ch;
    b.addEventListener('click', () => { if (!typed.includes(i)) { typed.push(i); render(); } });
    rack.appendChild(b);
  });
  const found = $('found');
  found.innerHTML = '';
  for (const f of state.found) {
    const s = document.createElement('span');
    s.className = 'chip';
    s.innerHTML = `${f.word.toUpperCase()} <b>+${f.points}</b>`;
    found.appendChild(s);
  }
  $('status').textContent = $('feedback').textContent;
}

function setFeedback(text, kind = '') {
  const fb = $('feedback');
  fb.textContent = text;
  fb.className = 'feedback' + (kind ? ' ' + kind : '');
}

function startVault() {
  const vault = currentVault(state);
  rackOrder = vault.letters;
  typed = [];
  secondsLeft = vault.seconds;
  setFeedback(`Crack the ${vault.name} vault: reach ${vault.target} points before time runs out!`);
  show('play');
  render();
  clearInterval(timer);
  timer = setInterval(() => {
    secondsLeft -= 1;
    if (secondsLeft <= 0) { endVault(); return; }
    render();
  }, 1000);
}

function endVault() {
  clearInterval(timer);
  const res = settleVault(state);
  if (!res.final) {
    startVault();
    setFeedback('🔓 Vault cracked! On to the next one — new letters, higher target.', 'good');
    render();
    return;
  }
  showEnd();
}

function showEnd() {
  show('end');
  if (state.won) {
    $('end-title').textContent = '🏆 ALL VAULTS CRACKED!';
    $('end-text').textContent = 'You emptied every vault with nothing but seven letters at a time.';
  } else {
    $('end-title').textContent = '🔒 THE VAULT SEALED SHUT';
    $('end-text').textContent = `You cracked ${state.cracked} of ${VAULTS.length} vaults. The rest keep their secrets… this time.`;
  }
  $('end-stats').innerHTML =
    `Final score: <b>${state.totalScore}</b><br>Words banked: ${state.found.length} · Best streak: ${state.bestStreak}`;
  const box = $('end-words');
  box.innerHTML = '';
  for (const f of state.found) {
    const s = document.createElement('span');
    s.className = 'chip';
    s.innerHTML = `${f.word.toUpperCase()} <b>+${f.points}</b>`;
    box.appendChild(s);
  }
  render();
  // On the end screen the HUD shows the final totals, not the last vault.
  $('hud-score').textContent = `Score ${state.totalScore}`;
  $('hud-time').textContent = '⏱ 0';
}

function doSubmit() {
  const word = currentWord();
  if (!word) return;
  const res = submitWord(state, word);
  typed = [];
  if (res.ok) {
    let msg = `✔ ${word.toUpperCase()} banked for +${res.points}!`;
    if (res.jackpot) { msg = `💥 JACKPOT! ${word.toUpperCase()} used every tile: +${res.points} and +10 seconds!`; secondsLeft += 10; }
    else if (res.streakBonus > 0) msg += ` (includes +${res.streakBonus} streak bonus)`;
    setFeedback(msg, 'good');
    if (state.score >= currentVault(state).target) { /* target met early — keep going for a bigger score */ }
  } else {
    setFeedback('✖ ' + res.reason, 'bad');
  }
  render();
}

function startGame() {
  state = createGame();
  startVault();
}

// --- input ---------------------------------------------------------------
document.addEventListener('keydown', (e) => {
  if (screens.play.classList.contains('hidden')) return;
  if (e.key === 'Enter') { doSubmit(); return; }
  if (e.key === 'Backspace') { typed.pop(); render(); return; }
  if (/^[a-zA-Z]$/.test(e.key)) {
    const up = e.key.toUpperCase();
    const idx = [...rackOrder].findIndex((ch, i) => ch === up && !typed.includes(i));
    if (idx >= 0) { typed.push(idx); render(); }
  }
});
$('btn-submit').addEventListener('click', doSubmit);
$('btn-clear').addEventListener('click', () => { typed = []; render(); });
$('btn-shuffle').addEventListener('click', () => { rackOrder = shuffleLetters(rackOrder); typed = []; render(); });
$('btn-start').addEventListener('click', startGame);
$('btn-again').addEventListener('click', startGame);

// --- deterministic screenshot states (?shot=start|play|end) ---------------
const shot = new URLSearchParams(location.search).get('shot');
if (shot === 'play' || shot === 'end') {
  state = createGame();
  rackOrder = currentVault(state).letters;
  secondsLeft = 64;
  for (const w of ['crate', 'scare', 'trace']) submitWord(state, w);
  typed = [0, 2, 5]; // S, A, T typed and ready to submit
  if (shot === 'end') {
    // Play a full winning run for the end screen.
    state = createGame();
    for (let v = 0; v < VAULTS.length; v++) {
      const words = v === 0 ? ['scarlet', 'crate'] : v === 1 ? ['painter', 'pirate'] : ['gardens', 'danger', 'grade'];
      for (const w of words) submitWord(state, w);
      secondsLeft = 0;
      settleVault(state);
    }
    showEnd();
  } else {
    show('play');
    setFeedback('✔ TRACE banked for +45! Streak ×3 — keep going!', 'good');
    render();
  }
} else {
  show('start');
  render();
}
