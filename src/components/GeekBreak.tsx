import { useState } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { ui } from "../i18n/strings";
import { MOVES, decide, moveNames, randomMove, type Move, type RoundResult } from "../lib/rpsls";

type Round = { player: Move; browser: Move; result: RoundResult };

/** Easter egg: pedra, papel, tesoura, lagarto, Spock contra o navegador. Estado só em memória. */
export function GeekBreak() {
  const { t } = useLanguage();
  const [round, setRound] = useState<Round | null>(null);
  const [score, setScore] = useState({ you: 0, browser: 0 });

  function play(player: Move) {
    const browser = randomMove();
    const result = decide(player, browser);
    setRound({ player, browser, result });
    if (result.outcome === "win") setScore((s) => ({ ...s, you: s.you + 1 }));
    if (result.outcome === "lose") setScore((s) => ({ ...s, browser: s.browser + 1 }));
  }

  const verdict =
    round &&
    (round.result.outcome === "draw"
      ? t(ui.game.draw)
      : `${round.result.reason ? t(round.result.reason) + ". " : ""}${t(round.result.outcome === "win" ? ui.game.win : ui.game.lose)}.`);

  return (
    <section aria-labelledby="game-title" className="px-5 pb-20 sm:px-8">
      <div className="card mx-auto max-w-3xl p-6 sm:p-8">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h2 id="game-title" className="font-hand text-[34px] leading-none text-accent-ink">
            {t(ui.game.title)}
          </h2>
          <p className="font-mono text-[14px] text-ink">
            {t(ui.game.you)} <strong>{score.you}</strong> × <strong>{score.browser}</strong> {t(ui.game.browser)}
          </p>
        </div>
        <p className="mt-2 text-[15px] text-muted">{t(ui.game.lead)}</p>

        <div role="group" aria-label={t(ui.game.pick)} className="mt-5 flex flex-wrap gap-2">
          {MOVES.map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => play(m)}
              className={`min-h-11 rounded-full border px-4 text-[14px] font-medium transition ${
                round?.player === m ? "border-ink bg-ink text-paper" : "border-rule bg-paper text-ink hover:border-ink/50"
              }`}
            >
              {t(moveNames[m])}
            </button>
          ))}
        </div>

        <div className="mt-5 flex min-h-12 flex-wrap items-center justify-between gap-3 rounded-xl border border-dashed border-rule bg-paper/60 px-4 py-3">
          <p role="status" aria-live="polite" className="text-[15px] text-ink">
            {round ? (
              <>
                <span className="text-muted">
                  {t(moveNames[round.player])} vs {t(moveNames[round.browser])}:
                </span>{" "}
                <strong className={round.result.outcome === "win" ? "text-ok" : round.result.outcome === "lose" ? "text-accent-ink" : ""}>
                  {verdict}
                </strong>
              </>
            ) : (
              <span className="text-faint">{t(ui.game.pick)}</span>
            )}
          </p>
          {(score.you > 0 || score.browser > 0) && (
            <button
              type="button"
              onClick={() => {
                setScore({ you: 0, browser: 0 });
                setRound(null);
              }}
              className="text-[13px] text-faint underline underline-offset-4 hover:text-ink"
            >
              {t(ui.game.reset)}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
