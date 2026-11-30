"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { REPO_URL } from "@/lib/dados"

const ITENS = [
  { href: "/", rotulo: "Início" },
  { href: "/demo", rotulo: "Demonstração" },
  { href: "/candidaturas", rotulo: "Candidaturas" },
  { href: "/sobre", rotulo: "Sobre o projeto" },
]

export function Navegacao() {
  const atual = usePathname()
  return (
    <header className="sticky top-0 z-30 bg-noite text-[#EDEAE0]">
      <div className="bg-menta px-4 py-1.5 text-center font-mono text-[11.5px] font-bold tracking-wide text-noite">Dados fictícios · ambiente de demonstração</div>
      <nav aria-label="Principal" className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-5 gap-y-2 px-4 py-3">
        <Link href="/" aria-label="Tenvag, início" className="mr-2 flex items-center">
          <Image src="/marca/tenvag-branco.svg" alt="tenvag" width={96} height={30} priority />
        </Link>
        <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[14px] font-semibold">
          {ITENS.map((i) => {
            const ativo = i.href === "/" ? atual === "/" : atual.startsWith(i.href)
            return (
              <li key={i.href}>
                <Link href={i.href} aria-current={ativo ? "page" : undefined} className={ativo ? "text-white underline decoration-menta decoration-2 underline-offset-8" : "text-[#AEBBB3] hover:text-white"}>
                  {i.rotulo}
                </Link>
              </li>
            )
          })}
          <li>
            <a href={REPO_URL} target="_blank" rel="noreferrer" className="text-[#AEBBB3] hover:text-white">
              GitHub ↗
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
