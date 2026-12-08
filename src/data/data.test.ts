import { describe, expect, it } from "vitest";
import { featuredProjects, projects } from "./projects";
import { timeline } from "./timeline";
import { principles } from "./principles";
import { elements, families } from "./stack";
import { ui } from "../i18n/strings";

/** Percorre qualquer objeto e devolve todos os pares { pt, en } encontrados. */
function collectLocalized(value: unknown, path = "root", out: { path: string; pt: unknown; en: unknown }[] = []) {
  if (Array.isArray(value)) value.forEach((v, i) => collectLocalized(v, `${path}[${i}]`, out));
  else if (value && typeof value === "object") {
    const obj = value as Record<string, unknown>;
    if ("pt" in obj && "en" in obj) out.push({ path, pt: obj.pt, en: obj.en });
    else for (const [k, v] of Object.entries(obj)) collectLocalized(v, `${path}.${k}`, out);
  }
  return out;
}

describe("conteúdo bilíngue", () => {
  const all = collectLocalized({ featuredProjects, projects, timeline, principles, elements, families, ui });

  it("encontra textos para validar", () => {
    expect(all.length).toBeGreaterThan(100);
  });

  it.each(all)("$path tem PT e EN preenchidos", ({ pt, en }) => {
    expect(typeof pt === "string" && pt.trim().length > 0).toBe(true);
    expect(typeof en === "string" && en.trim().length > 0).toBe(true);
  });

  it("não usa travessão como separador (regra de estilo do texto)", () => {
    const withDash = all.filter(({ pt, en }) => `${pt} ${en}`.includes("—"));
    expect(withDash.map((d) => d.path)).toEqual([]);
  });
});

describe("links dos projetos", () => {
  const urls = [...featuredProjects, ...projects].flatMap((p) => [p.repoUrl, "videoUrl" in p ? p.videoUrl : undefined]).filter(Boolean) as string[];

  it.each(urls)("%s usa https", (url) => {
    expect(new URL(url).protocol).toBe("https:");
  });

  it("símbolos da tabela periódica são únicos e têm 2 caracteres", () => {
    const symbols = elements.map((e) => e.symbol);
    expect(new Set(symbols).size).toBe(symbols.length);
    for (const s of symbols) expect(s).toHaveLength(2);
  });

  it("ids são únicos", () => {
    const ids = [...featuredProjects, ...projects].map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
