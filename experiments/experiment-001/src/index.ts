export type AnswerId = "a" | "b" | "c" | "d";

export interface Question {
  id: string;
  prompt: string;
  options: Array<{ id: AnswerId; label: string; score: number }>;
}

export interface SurvivalResult {
  score: number;
  maxScore: number;
  title: string;
  blurb: string;
  shareText: string;
}

export const questions: Question[] = [
  {
    id: "q1",
    prompt: "The news says 'possible unexplained incidents.' You…",
    options: [
      { id: "a", label: "Refresh doomscroll for 3 hours", score: 1 },
      { id: "b", label: "Fill the bathtub and charge every battery", score: 3 },
      { id: "c", label: "Go outside to 'check it out'", score: 0 },
      { id: "d", label: "Text your group chat a meme", score: 2 },
    ],
  },
  {
    id: "q2",
    prompt: "Your only weapon is…",
    options: [
      { id: "a", label: "A frying pan with emotional damage", score: 2 },
      { id: "b", label: "A fire extinguisher you actually know how to use", score: 3 },
      { id: "c", label: "Your phone flashlight and vibes", score: 0 },
      { id: "d", label: "A neighbor's gardening tools (borrowed permanently)", score: 2 },
    ],
  },
  {
    id: "q3",
    prompt: "A stranger asks to join your safehouse. You…",
    options: [
      { id: "a", label: "Open the door immediately — community!", score: 0 },
      { id: "b", label: "Ask three questions through the mail slot", score: 3 },
      { id: "c", label: "Pretend nobody's home forever", score: 2 },
      { id: "d", label: "Trade snacks for their map knowledge", score: 3 },
    ],
  },
  {
    id: "q4",
    prompt: "Food run strategy:",
    options: [
      { id: "a", label: "Midnight supermarket speedrun", score: 2 },
      { id: "b", label: "Raid the office pantry you never cleaned", score: 3 },
      { id: "c", label: "Live on leftover wedding cake energy", score: 1 },
      { id: "d", label: "Start a rooftop herb garden on day one", score: 3 },
    ],
  },
  {
    id: "q5",
    prompt: "Final night. The horde is near. You…",
    options: [
      { id: "a", label: "Barricade, ration, wait for dawn", score: 3 },
      { id: "b", label: "Distract them with a Bluetooth speaker playlist", score: 2 },
      { id: "c", label: "Sprint toward the noise 'to help'", score: 0 },
      { id: "d", label: "Leave a note and take the back stairs", score: 3 },
    ],
  },
];

const MAX_SCORE = questions.reduce(
  (sum, q) => sum + Math.max(...q.options.map((o) => o.score)),
  0,
);

export function scoreAnswers(answers: Record<string, AnswerId>): SurvivalResult {
  let score = 0;
  for (const q of questions) {
    const picked = answers[q.id];
    const opt = q.options.find((o) => o.id === picked);
    if (opt) score += opt.score;
  }

  const ratio = score / MAX_SCORE;
  let title: string;
  let blurb: string;

  if (ratio >= 0.8) {
    title = "Patient Zero… of Competence";
    blurb =
      "You rationed, verified, and didn't open the door for vibes. The apocalypse is annoyed by you.";
  } else if (ratio >= 0.55) {
    title = "Scrappy Survivor";
    blurb =
      "You'd make it past week two — mostly by luck, snacks, and suspiciously good instincts.";
  } else if (ratio >= 0.35) {
    title = "Dramatic Extra";
    blurb =
      "Memorable final scene energy. The documentary would cut to your group chat mid-scream.";
  } else {
    title = "Walking Buffet";
    blurb =
      "You treated the apocalypse like a soft launch. The zombies appreciated your openness.";
  }

  const shareText = `I got “${title}” on Zombie Survival Odds (${score}/${MAX_SCORE}). Try it on Project Lab.`;

  return { score, maxScore: MAX_SCORE, title, blurb, shareText };
}

export { MAX_SCORE };
export { experiment001Definition } from "./definition";
