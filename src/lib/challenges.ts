export const challenges = {
  writing: [
    "Write a short story about a librarian who discovers a secret portal in a book.",
    "Describe a bustling market on a planet with two suns.",
    "Compose a poem about the sound of rain on a tin roof.",
    "Your character has just woken up with a new, useless superpower. What is it and what happens next?",
  ],
  drawing: [
    "Sketch a treehouse built in a giant, glowing mushroom.",
    "Draw a portrait of a robot experiencing an emotion for the first time.",
    "Illustrate a mythical creature that controls the weather.",
    "Design a futuristic vehicle powered by music.",
  ],
  music: [
    "Compose a short, melancholic melody for a solo piano.",
    "Create a percussive rhythm for a tribal dance on a volcanic island.",
    "Write a chord progression that feels like floating through space.",
    "Imagine a hero's theme for a small, timid character who must do something brave.",
  ],
} as const;

export type Category = keyof typeof challenges;
