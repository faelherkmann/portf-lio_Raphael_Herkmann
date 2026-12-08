export type Lang = "pt" | "en";

/** Texto com versão em português e em inglês. Todo conteúdo visível usa este formato. */
export type Localized = Record<Lang, string>;

export const LANGS: readonly Lang[] = ["pt", "en"] as const;
