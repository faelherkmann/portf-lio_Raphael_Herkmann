/**
 * Dados pessoais e links. Campos vazios ("") somem do site automaticamente,
 * então dá para preencher aos poucos sem quebrar nada.
 */
export const profile = {
  name: "Raphael Herkmann",
  handle: "faelherkmann",
  location: "Mauá, SP",
  github: "https://github.com/faelherkmann",
  linkedin: "https://www.linkedin.com/in/raphael-herkmann",
  email: "faelherkmann@gmail.com",
  /** Opcional: coloque o PDF em public/ (ex.: "/curriculo-raphael-herkmann.pdf"). */
  cvUrl: "",
} as const;
