"use client"

export default function Erro({ reset }: { error: Error; reset: () => void }) {
  return (
    <div role="alert" className="flex flex-col items-start gap-4 rounded-2xl border border-linha bg-superficie p-6">
      <h1 className="font-serif text-[32px] font-normal">Algo não carregou</h1>
      <p className="text-[14.5px] text-texto-2">A demonstração roda só no seu navegador. Tente de novo; se persistir, reinicie a demonstração.</p>
      <button type="button" onClick={reset} className="h-11 rounded-xl bg-marca px-5 font-extrabold text-white">
        Tentar de novo
      </button>
    </div>
  )
}
