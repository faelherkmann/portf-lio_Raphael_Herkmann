import { describe, expect, it } from "vitest";
import { tokenize } from "./highlight";

describe("tokenize", () => {
  it("reconstrói o código original sem perder caracteres", () => {
    const code = `if (preco <= 0) {\n  erros.push('O campo preco deve ser maior que zero'); // comentário\n}`;
    expect(tokenize(code).map((t) => t.text).join("")).toBe(code);
  });

  it("classifica palavra-chave, string, número e comentário", () => {
    const types = tokenize(`if (x < 18) throw "erro"; // fim`)
      .filter((t) => t.type !== "plain")
      .map((t) => [t.text, t.type]);
    expect(types).toEqual([
      ["if", "keyword"],
      ["18", "number"],
      ["throw", "keyword"],
      ['"erro"', "string"],
      ["// fim", "comment"],
    ]);
  });

  it("trata HTML como texto comum (sem marcação)", () => {
    const tokens = tokenize(`"<script>alert(1)</script>"`);
    expect(tokens).toEqual([{ text: `"<script>alert(1)</script>"`, type: "string" }]);
  });
});
