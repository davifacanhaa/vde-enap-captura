import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-poppins',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'VDE ENAP | Aula gratuita sobre a 1ª prova do ENAP',
  description:
    'Aula ao vivo e gratuita com o passo a passo para ser aprovado na 1ª prova do Exame Nacional da Advocacia Pública. Inscreva-se e receba o raio-x completo do ENAP.',
  openGraph: {
    title: 'VDE ENAP | Aula gratuita sobre a 1ª prova do ENAP',
    description:
      'O passo a passo para ser aprovado na 1ª prova da história do ENAP. Aula ao vivo e gratuita.',
    locale: 'pt_BR',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className={poppins.variable}>
      <body>{children}</body>
    </html>
  )
}
