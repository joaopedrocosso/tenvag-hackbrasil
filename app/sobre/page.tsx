import Link from "next/link"
import { REPO_URL } from "@/lib/dados"

export const metadata = { title: "Sobre o projeto · Tenvag pocket" }

const BLOCOS = [
  {
    t: "O problema",
    d: "Quem procura emprego no Brasil passa horas repetindo os mesmos dados em portais diferentes e se candidata a vagas que não combinam com o próprio perfil.",
  },
  {
    t: "A proposta",
    d: "A Tenvag reúne vagas de vários portais, mede a aderência de cada uma ao perfil da pessoa e prepara a candidatura com os dados que ela já tem. O que falta, ou é pessoal demais para deduzir, a Tenvag pergunta.",
  },
  {
    t: "Princípios",
    d: "Não inventar informação. Mostrar a origem de cada resposta. Deixar a pessoa revisar antes de enviar. Registrar cada execução com data, identificador e evidência.",
  },
]

export default function Sobre() {
  return (
    <div className="flex max-w-3xl flex-col gap-6">
      <h1 className="font-serif text-[42px] leading-tight font-normal">Sobre o projeto</h1>
      {BLOCOS.map((b) => (
        <section key={b.t}>
          <h2 className="text-[18px] font-extrabold">{b.t}</h2>
          <p className="mt-1 text-[15px] leading-relaxed text-texto-2">{b.d}</p>
        </section>
      ))}
      <section className="rounded-2xl border border-linha bg-superficie p-5">
        <h2 className="text-[18px] font-extrabold">O que é real e o que foi simplificado nesta versão</h2>
        <ul className="mt-2 list-disc pl-5 text-[14.5px] leading-relaxed text-texto-2">
          <li>Real: o fluxo completo (perfil, priorização, candidatura, intervenção, revisão e resultado) e o cálculo de aderência, que roda no navegador e é explicado na tela.</li>
          <li>Simplificado: o cálculo usa uma regra transparente (obrigatório vale 2, desejável 1, parcial metade, com ajustes de nível e modalidade), mais simples que a do produto.</li>
          <li>Controlado: persona, empresas e vagas são fictícias, e o portal de destino é simulado dentro da aplicação.</li>
          <li>Fora desta versão: login, leitura de currículo, coleta de vagas reais, pagamentos e envio em portais de verdade.</li>
        </ul>
        <p className="mt-3 text-[14px] font-bold">Nenhuma candidatura real é enviada por esta versão.</p>
      </section>
      <div className="flex flex-wrap gap-3">
        <Link href="/demo" className="inline-flex h-12 items-center rounded-xl bg-marca px-6 text-[15px] font-extrabold text-white hover:bg-marca-escura">
          Experimentar demonstração →
        </Link>
        <a href={REPO_URL} target="_blank" rel="noreferrer" className="inline-flex h-12 items-center rounded-xl border border-linha bg-superficie px-5 text-[15px] font-bold">
          Ver o código no GitHub
        </a>
      </div>
    </div>
  )
}
