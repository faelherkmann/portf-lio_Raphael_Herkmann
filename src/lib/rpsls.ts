import type { Localized } from "../i18n/types";

export type Move = "rock" | "paper" | "scissors" | "lizard" | "spock";
export type Outcome = "win" | "lose" | "draw";

export const MOVES: readonly Move[] = ["rock", "paper", "scissors", "lizard", "spock"];

export const moveNames: Record<Move, Localized> = {
  rock: { pt: "Pedra", en: "Rock" },
  paper: { pt: "Papel", en: "Paper" },
  scissors: { pt: "Tesoura", en: "Scissors" },
  lizard: { pt: "Lagarto", en: "Lizard" },
  spock: { pt: "Spock", en: "Spock" },
};

/** Regras do jogo (Sam Kass e Karen Bryla): cada jogada vence exatamente duas outras. */
const BEATS: Record<Move, Partial<Record<Move, Localized>>> = {
  rock: {
    scissors: { pt: "Pedra amassa tesoura", en: "Rock crushes scissors" },
    lizard: { pt: "Pedra esmaga lagarto", en: "Rock crushes lizard" },
  },
  paper: {
    rock: { pt: "Papel cobre pedra", en: "Paper covers rock" },
    spock: { pt: "Papel refuta Spock", en: "Paper disproves Spock" },
  },
  scissors: {
    paper: { pt: "Tesoura corta papel", en: "Scissors cuts paper" },
    lizard: { pt: "Tesoura decapita lagarto", en: "Scissors decapitates lizard" },
  },
  lizard: {
    spock: { pt: "Lagarto envenena Spock", en: "Lizard poisons Spock" },
    paper: { pt: "Lagarto come papel", en: "Lizard eats paper" },
  },
  spock: {
    scissors: { pt: "Spock quebra tesoura", en: "Spock smashes scissors" },
    rock: { pt: "Spock vaporiza pedra", en: "Spock vaporizes rock" },
  },
};

export type RoundResult = { outcome: Outcome; reason: Localized | null };

/** Função pura: decide a rodada sem depender de aleatoriedade, então é fácil de testar. */
export function decide(player: Move, opponent: Move): RoundResult {
  if (player === opponent) return { outcome: "draw", reason: null };
  const win = BEATS[player][opponent];
  if (win) return { outcome: "win", reason: win };
  return { outcome: "lose", reason: BEATS[opponent][player] ?? null };
}

/** Sorteia a jogada do navegador. Usa crypto quando disponível para uma distribuição uniforme. */
export function randomMove(): Move {
  let n: number;
  if (typeof crypto !== "undefined" && "getRandomValues" in crypto) {
    n = crypto.getRandomValues(new Uint32Array(1))[0]! % MOVES.length;
  } else {
    n = Math.floor(Math.random() * MOVES.length);
  }
  return MOVES[n]!;
}
