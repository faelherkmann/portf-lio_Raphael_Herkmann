import { describe, expect, it } from "vitest";
import { MOVES, decide, randomMove } from "./rpsls";

describe("pedra, papel, tesoura, lagarto, Spock", () => {
  it("empata quando as jogadas são iguais", () => {
    for (const m of MOVES) expect(decide(m, m).outcome).toBe("draw");
  });

  it("cada jogada vence exatamente duas e perde para duas", () => {
    for (const m of MOVES) {
      const others = MOVES.filter((o) => o !== m).map((o) => decide(m, o).outcome);
      expect(others.filter((o) => o === "win")).toHaveLength(2);
      expect(others.filter((o) => o === "lose")).toHaveLength(2);
    }
  });

  it("é simétrico e sempre explica quem venceu", () => {
    for (const a of MOVES)
      for (const b of MOVES) {
        if (a === b) continue;
        const ab = decide(a, b);
        const ba = decide(b, a);
        expect(ab.outcome).toBe(ba.outcome === "win" ? "lose" : "win");
        expect(ab.reason).not.toBeNull();
        expect(ab.reason).toEqual(ba.reason);
      }
  });

  it("Spock vaporiza pedra", () => {
    expect(decide("spock", "rock")).toEqual({ outcome: "win", reason: { pt: "Spock vaporiza pedra", en: "Spock vaporizes rock" } });
  });

  it("sorteia sempre uma jogada válida", () => {
    for (let i = 0; i < 200; i++) expect(MOVES).toContain(randomMove());
  });
});
