import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Loterias BR — MVP',
  description: 'Resultados das loterias brasileiras com UI minimalista',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <div className="container-max py-6">
          <header className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">Loterias BR</h1>
              <p className="text-mute text-sm">Resultados oficiais • Não realizamos apostas</p>
            </div>
            <a
              href="https://github.com/"
              target="_blank"
              className="badge hover:bg-white/10"
            >
              <span>⭐</span> <span>Dar estrela</span>
            </a>
          </header>
          {children}
          <footer className="mt-10 text-xs text-mute">© {new Date().getFullYear()} Loterias BR • Fontes: CAIXA (dados públicos). App informativo.</footer>
        </div>
      </body>
    </html>
  )
}