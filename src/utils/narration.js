// src/utils/narration.js
//
// Semantic helper functions wrap narration text with an ElevenLabs
// "style" tag. Every string here MUST exactly match the on-screen
// text shown in UI components (1:1 parity) and the `phrases` array
// in scripts/generate_audio.js, so audioMap.js lookups succeed.

export const say       = (text) => ({ text, style: 'statement' });
export const ask       = (text) => ({ text, style: 'question' });
export const cheer     = (text) => ({ text, style: 'encouragement' });
export const emphasize = (text) => ({ text, style: 'emphasis' });
export const think     = (text) => ({ text, style: 'thinking' });
export const celebrate = (text) => ({ text, style: 'celebration' });
export const instruct  = (text) => ({ text, style: 'instruction' });

export {
  VOICE_SETTINGS,
  VOICE_ID,
  VOICE_MODEL,
} from '../config/audio.config.js';

// ─── INTRO ────────────────────────────────────────────────────────────────
export function introNarration() {
  return [cheer("Let's explore fractions and percentages together!")];
}

// ─── WONDER ──────────────────────────────────────────────────────────────
// Narrates the EXACT question + subtext shown on screen (built from the
// WONDER_QUESTIONS entry itself) so audio/visual text can never drift apart.
export function wonderHookNarration(wonder) {
  if (!wonder) return [];
  return [
    cheer(`Hmm, I wonder! ${wonder.question}`),
    think(wonder.subtext),
  ];
}

// ─── STORY — "Zara & Kabir's Canned Food Drive" ───────────────────────────
export const storyNarrations = {
  conversion: [
    say("Zara and Kabir's class set a goal to fill 20 boxes with canned food for the food bank. So far they've filled 15 boxes. Before checking the exact number, Zara wonders... what percent of the goal have they reached?"),
    say("Ollie the owl swooped in with a trick: divide the part by the whole, then multiply by 100! 15 boxes out of 20 means 15 divided by 20 equals 0.75. Multiply by 100 and you get 75."),
    say("Numerator divided by denominator, times 100, gives you the percent! It works for any fraction — and you can go backwards too, from a percent to a fraction. Numerator, divided by denominator, times 100, equals percent!"),
    celebrate("Zara and Kabir filled in the hallway poster: 75% of the way to their goal! Fractions and percentages — here we come! Your turn now!"),
  ],
};

// ─── SIMULATE ────────────────────────────────────────────────────────────
const SIMULATION_NARRATIONS = [
  [say("Station one — Fraction to Percent! Tap each card to convert it to a percent, then add the percents together. Let's go!")],
  [say("Station two — Fraction Bond! Look at the fraction to percent bond. Find the missing number to complete the fact. Look carefully!")],
  [say("Final station — Percent Sentence! You will see a fraction and percent equation with one blank. Use the number pad to fill it in. You've got this!")],
];

export function simulationStationNarration(stationIndex) {
  return SIMULATION_NARRATIONS[stationIndex] ?? [];
}

// ─── PLAY ─────────────────────────────────────────────────────────────────
export const CORRECT_NARRATIONS = [
  cheer("Excellent! You've got it!"),
  cheer("Brilliant! Keep going!"),
  cheer("That's exactly right! Well done!"),
];

export const WRONG_NARRATIONS = [
  think("Not quite, but good try! Remember: numerator divided by denominator, times 100."),
  think("Almost! Check your numerator and denominator carefully."),
];

export function bossBattleNarration() {
  return [emphasize("The Boss Battle begins! Answer the questions correctly to defeat the boss and claim your Conversion Master trophy!")];
}

export function bossWinNarration() {
  return [celebrate("You defeated the boss! The Golden Conversion Trophy is yours!")];
}
