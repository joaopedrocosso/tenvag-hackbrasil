import type { Metadata } from "next"
import { Instrument_Serif, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google"
import "./globals.css"
import { Navegacao } from "@/components/navegacao"
import { ProvedorDaDemo } from "@/components/estado-demo"

const instrument = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-instrument" })
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" })
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" })

export const metadata: Metadata = {
  title: "Tenvag · versão pocket para o Hack Brasil",
  description: "Encontre as vagas certas. Automatize o trabalho repetitivo da candidatura. Demonstração com dados fictícios.",
  icons: { icon: "/icon.png" },
  robots: { index: false, follow: false },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${instrument.variable} ${jakarta.variable} ${jetbrains.variable}`}>
      <body className="min-h-dvh">
        <ProvedorDaDemo>
          <Navegacao />
          <main id="conteudo" className="mx-auto max-w-6xl px-4 pt-8 pb-16">
            {children}
          </main>
          <footer className="border-t border-linha px-4 py-6 text-center text-[12.5px] text-texto-3">
            Tenvag · versão pocket para o Hack Brasil. Pessoas, empresas e vagas desta demonstração são fictícias.
          </footer>
        </ProvedorDaDemo>
      </body>
    </html>
  )
}
