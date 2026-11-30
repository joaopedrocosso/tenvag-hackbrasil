import Link from "next/link"

export default function NaoEncontrada() {
  return (
    <div className="flex flex-col items-start gap-4">
      <h1 className="font-serif text-[40px] font-normal">Página não encontrada</h1>
      <Link href="/" className="inline-flex h-12 items-center rounded-xl bg-marca px-6 font-extrabold text-white">
        Voltar ao início
      </Link>
    </div>
  )
}
