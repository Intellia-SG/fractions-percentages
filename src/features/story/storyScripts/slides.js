// src/features/story/storyScripts/slides.js
//
// All 4 story slides for "Zara & Kabir's Canned Food Drive".
// Slide images are imported from src/assets/story/ by StoryPhase.jsx;
// see src/assets/story/README.md for the artwork spec.

export const STORY_SLIDES = [
  {
    title: "The Canned Food Drive 🥫",
    text: "Zara and Kabir's class set a goal to fill 20 boxes with canned food for the food bank. So far they've filled 15 boxes. Before checking the exact number, Zara wonders... what percent of the goal have they reached?",
    highlight: "🤔  What percent of the goal is that?",
    answer: null,
    narrationIdx: 0,
    img: '/assets/story/1.png'
  },
  {
    title: "The Percent Trick! 🔵",
    text: "Ollie the owl swooped in with a trick: divide the part by the whole, then multiply by 100! 15 boxes out of 20 means 15 ÷ 20 = 0.75. Multiply by 100 and you get 75.",
    highlight: "➗  15 ÷ 20 × 100 = 75 (that's the percent!)",
    answer: null,
    narrationIdx: 1,
    img: '/assets/story/2.png'
  },
  {
    title: "The Conversion Secret 🧩",
    text: "\"Numerator divided by denominator, times 100, gives you the percent!\" said Ollie. \"It works for any fraction — and you can go backwards too, from a percent to a fraction.\"",
    highlight: "🧩  Numerator ÷ Denominator × 100 = Percent!",
    answer: "Remember: divide the numerator by the denominator, then multiply by 100!",
    narrationIdx: 2,
    img: '/assets/story/3.png'
  },
  {
    title: "Poster Ready! 🚀",
    text: "Zara and Kabir filled in the hallway poster: 75% of the way to their goal! Everyone could see the class's progress at a glance. \"Can we practice more conversions?\" they asked.",
    highlight: "🚀  Fractions and percentages — here we come!",
    answer: null,
    narrationIdx: 3,
    img: '/assets/story/4.png'
  },
];
