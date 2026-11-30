import Link from "next/link"
import { REPO_URL, VIDEO_URL } from "@/lib/dados"

const PASSOS = [
  { n: "1", t: "Perfil compreendido", d: "Experiências, competências e preferências organizadas, com a origem de cada informação." },
  { n: "2", t: "Vaga priorizada", d: "Vagas agregadas e ordenadas pela aderência ao perfil, com o porquê de cada nota." },
  { n: "3", t: "Candidatura preparada", d: "Formulário preenchido com dados do perfil. O que falta, a pessoa responde." },
  { n: "4", t: "Resultado rastreado", d: "Estado final, data, identificador e as respostas usadas, para conferir depois." },
]

export default function Inicio() {
  return (
    <div className="flex flex-col gap-14">
      <section className="anima-subir grid items-center gap-8 pt-4 md:grid-cols-[1.25fr_1fr]">
        <div className="flex flex-col gap-5">
          <span className="font-mono text-[11.5px] font-bold tracking-[0.14em] text-texto-3 uppercase">Tenvag · Hack Brasil</span>
          <h1 className="font-serif text-[44px] leading-[1.02] font-normal tracking-[-0.015em] md:text-[58px]">
            Encontre as vagas certas. Automatize o trabalho repetitivo da candidatura.
          </h1>
          <p className="max-w-[62ch] text-[16.5px] leading-relaxed text-texto-2">
            A Tenvag entende o perfil do candidato, reúne oportunidades aderentes e prepara candidaturas personalizadas, mantendo o usuário no controle das
            informações e decisões importantes.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/demo" className="inline-flex h-12 items-center rounded-xl bg-marca px-6 text-[15.5px] font-extrabold text-white hover:bg-marca-escura">
              Experimentar demonstração →
            </Link>
            {VIDEO_URL ? (
              <a href={VIDEO_URL} target="_blank" rel="noreferrer" className="inline-flex h-12 items-center rounded-xl border border-linha bg-superficie px-5 text-[15px] font-bold hover:border-marca">
                Assistir ao vídeo
              </a>
            ) : (
              <span aria-disabled="true" className="inline-flex h-12 items-center rounded-xl border border-dashed border-linha px-5 text-[15px] font-bold text-texto-3">
                Assistir ao vídeo · em breve
              </span>
            )}
            <a href={REPO_URL} target="_blank" rel="noreferrer" className="inline-flex h-12 items-center rounded-xl border border-linha bg-superficie px-5 text-[15px] font-bold hover:border-marca">
              Ver o código
            </a>
          </div>
          <p className="text-[13px] text-texto-3">Sem cadastro. A demonstração abre com uma persona fictícia já analisada e leva cerca de 2 minutos.</p>
        </div>
        <div className="rounded-3xl bg-noite p-6 text-[#EDEAE0] shadow-[0_30px_60px_-40px_rgba(14,23,18,.6)]">
          <span className="font-mono text-[11px] tracking-[0.14em] text-[#8A9A90] uppercase">Como funciona</span>
          <ol className="mt-4 flex flex-col gap-3">
            {PASSOS.map((p, i) => (
              <li key={p.n} className="flex items-start gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-menta font-mono text-[13px] font-bold text-noite">{p.n}</span>
                <span className="flex flex-col">
                  <span className="font-bold text-white">
                    {p.t}
                    {i < PASSOS.length - 1 && <span aria-hidden="true" className="ml-2 text-menta">→</span>}
                  </span>
                  <span className="text-[13.5px] text-[#AEBBB3]">{p.d}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="fluxo" className="flex flex-col gap-4">
        <h2 id="fluxo" className="font-serif text-[32px] font-normal">Perfil compreendido → vaga priorizada → candidatura preparada → resultado rastreado</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["Não inventa", "Quando falta uma informação, como a pretensão salarial, a Tenvag pede à pessoa em vez de supor."],
            ["Mostra a origem", "Cada resposta indica de onde veio: experiência, competência ou preferência do perfil."],
            ["Deixa rastro", "Toda execução gera um identificador, horário e um registro que pode ser baixado."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-linha bg-superficie p-5">
              <h3 className="text-[16px] font-extrabold">{t}</h3>
              <p className="mt-1 text-[14px] leading-relaxed text-texto-2">{d}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
