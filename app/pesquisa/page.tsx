import type { Metadata } from 'next'
import Image from 'next/image'
import Survey from './survey'

export const metadata: Metadata = {
  title: 'VDE ENAP | Pesquisa rápida',
  robots: { index: false, follow: false },
}

export default function Page() {
  return (
    <main className="flow">
      <div className="wrap flow-wrap">
        <div className="flow-logo">
          {/* TODO: trocar pela logo do VDE ENAP quando chegar */}
          <Image src="/logo-vde-full.png" alt="Método VDE Concursos" width={70} height={59} style={{ height: 59, width: 'auto' }} priority />
        </div>
        <Survey />
      </div>
    </main>
  )
}
