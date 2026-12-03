// engine.js — pure Anagram Vault game logic: no DOM, no timers.
// main.js drives the clock and the screen; everything about whether a word
// counts and what it pays lives here so it can be tested on its own.

import { VAULTS, WORDS, LENGTH_POINTS } from './words.js';

/** Can `word` be built from the rack letters, using each tile at most as
 *  many times as it appears in the rack? */
export function canBuild(word, letters) {
  const pool = {};
  for (const ch of letters) pool[ch] = (pool[ch] || 0) + 1;
  for (const ch of word) {
    if (!pool[ch]) return false;
    pool[ch] -= 1;
  }
  return true;
}

/** Fisher–Yates shuffle of the rack letters (rng injectable for tests). */
export function shuffleLetters(letters, rng = Math.random) {
  const a = [...letters];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  if (a.join('') === letters && a.length > 1) [a[0], a[1]] = [a[1], a[0]];
  return a.join('');
}

export function createGame() {
  return {
    vaultIndex: 0,
    score: 0,
    totalScore: 0,
    streak: 0,
    bestStreak: 0,
    found: [],        // [{word, points}] across the whole run
    foundThisVault: new Set(),
    cracked: 0,
    over: false,
    won: false,
    message: '',
  };
}

export function currentVault(state) {
  return VAULTS[state.vaultIndex];
}

/**
 * Judge one submitted word for the current vault.
 * Returns { ok, points, jackpot, reason } and mutates state on success.
 */
export function submitWord(state, rawWord) {
  const word = String(rawWord || '').toLowerCase().trim();
  const vault = currentVault(state);
  const fail = (reason) => {
    state.streak = 0;
    return { ok: false, points: 0, jackpot: false, reason };
  };
  if (state.over) return fail('The game is over.');
  if (word.length < 3) return fail('Too short — words need at least 3 letters.');
  if (!canBuild(word.toUpperCase(), vault.letters)) return fail('Those letters are not on your rack.');
  if (!WORDS.has(word)) return fail(`“${word.toUpperCase()}” is not in the vault's word list.`);
  if (state.foundThisVault.has(word)) return fail('Already banked that one — find another!');

  const base = LENGTH_POINTS[word.length] || 0;
  const jackpot = word.length === 7;
  const streakBonus = state.streak * 5;
  const points = base + streakBonus + (jackpot ? 50 : 0);
  state.streak += 1;
  state.bestStreak = Math.max(state.bestStreak, state.streak);
  state.score += points;
  state.foundThisVault.add(word);
  state.found.push({ word, points });
  return { ok: true, points, jackpot, base, streakBonus, reason: '' };
}

/** Called when the vault timer ends: crack or seal, then advance/end. */
export function settleVault(state) {
  const vault = currentVault(state);
  if (state.score >= vault.target) {
    state.cracked += 1;
    state.totalScore += state.score;
    if (state.vaultIndex === VAULTS.length - 1) {
      state.over = true;
      state.won = true;
      return { cracked: true, final: true };
    }
    state.vaultIndex += 1;
    state.score = 0;
    state.streak = 0;
    state.foundThisVault = new Set();
    return { cracked: true, final: false };
  }
  state.totalScore += state.score;
  state.over = true;
  state.won = false;
  return { cracked: false, final: true };
}
