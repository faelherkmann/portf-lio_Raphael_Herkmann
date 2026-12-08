import { useLanguage } from "../i18n/LanguageContext";
import { ui } from "../i18n/strings";
import { featuredProjects, projects } from "../data/projects";
import type { Localized } from "../i18n/types";

// Sistema solar da stack: órbitas elípticas giradas, planetas posicionados por ângulo.
const CX = 430;
const CY = 252;
const TILT = (-12 * Math.PI) / 180;
const ORBITS = [
  { rx: 72, ry: 30 },
  { rx: 108, ry: 47 },
  { rx: 142, ry: 64 },
] as const;

type Planet = { orbit: 0 | 1 | 2; deg: number; r: number; color: string; label: string };

const PLANETS: Planet[] = [
  { orbit: 0, deg: 205, r: 9, color: "#2f55d4", label: "React" },
  { orbit: 0, deg: 20, r: 8, color: "#2f55d4", label: "TS" },
  { orbit: 1, deg: 330, r: 8, color: "#b8401b", label: "C#" },
  { orbit: 1, deg: 140, r: 8, color: "#6a46c2", label: "Python" },
  { orbit: 2, deg: 55, r: 7, color: "#1a7049", label: "SQL" },
];

/** Converte ângulo na órbita em coordenadas no quadro (já com a inclinação aplicada). */
function place({ orbit, deg }: Planet) {
  const { rx, ry } = ORBITS[orbit];
  const a = (deg * Math.PI) / 180;
  const x0 = rx * Math.cos(a);
  const y0 = ry * Math.sin(a);
  return {
    x: CX + x0 * Math.cos(TILT) - y0 * Math.sin(TILT),
    y: CY + x0 * Math.sin(TILT) + y0 * Math.cos(TILT),
    right: x0 >= 0,
  };
}

const TICKS: { x: number; year: string; label: Localized }[] = [
  { x: 74, year: "2023", label: { pt: "animação", en: "animation" } },
  { x: 152, year: "2025", label: { pt: "2 pós", en: "postgrad" } },
  { x: 230, year: "2027", label: { pt: "ADS FIAP", en: "FIAP" } },
];

/** Estrelinha de quatro pontas desenhada como rabisco de marcador. */
const Sparkle = ({ x, y, s, color }: { x: number; y: number; s: number; color: string }) => (
  <path
    d={`M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s}Z`}
    fill={color}
  />
);

/**
 * Quadro branco do hero: tudo é SVG desenhado à mão (nada copiado de série ou marca).
 * Textos com contorno da cor do quadro para continuarem legíveis sobre as órbitas.
 */
export function Whiteboard() {
  const { t } = useLanguage();
  const total = featuredProjects.length + projects.length;
  const hand = { fontFamily: "'Caveat Variable', cursive", paintOrder: "stroke" as const, stroke: "#fdfcf7", strokeWidth: 5, strokeLinejoin: "round" as const };

  return (
    <svg viewBox="0 0 600 416" role="img" aria-label={t(ui.hero2.boardLabel)} className="block h-auto w-full drop-shadow-[0_22px_28px_rgb(26_29_51/0.18)]">
      {/* moldura de alumínio + superfície do quadro */}
      <rect x="6" y="6" width="588" height="392" rx="14" fill="#d9d4c7" />
      <rect x="14" y="14" width="572" height="376" rx="8" fill="#fdfcf7" />
      {/* bandeja com marcadores */}
      <rect x="170" y="396" width="260" height="14" rx="4" fill="#c4beb0" />
      <rect x="188" y="388" width="58" height="10" rx="3" fill="#2f55d4" />
      <rect x="254" y="388" width="58" height="10" rx="3" fill="#e4572e" />
      <rect x="320" y="388" width="58" height="10" rx="3" fill="#1a7049" />

      {/* equação principal, trocadilho com E = mc² */}
      <text x="36" y="84" fontSize="42" fill="#2f55d4" style={hand}>
        {t({ pt: "estágio = foco · código²", en: "internship = focus · code²" })}
      </text>
      <text x="40" y="120" fontSize="24" fill="#55546a" style={hand}>
        {t({ pt: "(E = mc², versão dev)", en: "(E = mc², dev edition)" })}
      </text>

      <text x="36" y="205" fontSize="32" fill="#1a7049" style={hand}>
        {t({ pt: `Σ projetos = ${total}`, en: `Σ projects = ${total}` })}
      </text>

      {/* linha do tempo em vermelho, de t₀ até a formatura */}
      <g stroke="#e4572e" strokeWidth="3" strokeLinecap="round" fill="none">
        <path d="M48 280 H264" />
        <path d="M256 272 L266 280 L256 288" />
        {TICKS.map((tick) => (
          <path key={tick.x} d={`M${tick.x} 272 V288`} />
        ))}
      </g>
      {TICKS.map((tick) => (
        <g key={tick.year} style={hand} textAnchor="middle">
          <text x={tick.x} y="262" fontSize="24" fill="#b8401b">{tick.year}</text>
          <text x={tick.x} y="314" fontSize="22" fill="#1a1d33">{t(tick.label)}</text>
        </g>
      ))}

      {/* órbitas */}
      <g fill="none" stroke="#1a1d33" strokeWidth="1.6" transform={`rotate(-12 ${CX} ${CY})`}>
        {ORBITS.map((o, i) => (
          <ellipse key={i} cx={CX} cy={CY} rx={o.rx} ry={o.ry} opacity={0.45} strokeDasharray={i === 2 ? "6 7" : undefined} />
        ))}
      </g>
      <circle cx={CX} cy={CY} r="26" fill="#e4572e" />
      <circle cx={CX} cy={CY} r="26" fill="none" stroke="#b8401b" strokeWidth="2" />
      <text x={CX} y={CY + 7} textAnchor="middle" fontSize="20" fontWeight="700" fill="#1a1d33" fontFamily="'Space Grotesk Variable', sans-serif">
        RH
      </text>

      {PLANETS.map((p) => {
        const pos = place(p);
        return (
          <g key={p.label}>
            <circle cx={pos.x} cy={pos.y} r={p.r} fill={p.color} />
            <text
              x={pos.x + (pos.right ? 13 : -13)}
              y={pos.y + 7}
              textAnchor={pos.right ? "start" : "end"}
              fontSize="22"
              fill={p.color}
              style={hand}
            >
              {p.label}
            </text>
          </g>
        );
      })}

      <Sparkle x={556} y={58} s={11} color="#e4572e" />
      <Sparkle x={530} y={86} s={6} color="#2f55d4" />
      <Sparkle x={300} y={152} s={7} color="#f2b705" />
    </svg>
  );
}
