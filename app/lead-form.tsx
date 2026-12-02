'use client'

import { useState } from 'react'

const ENDPOINT = process.env.NEXT_PUBLIC_LEAD_ENDPOINT
const REDIRECT = process.env.NEXT_PUBLIC_REDIRECT_URL

export default function LeadForm({ variant, aulaData }: { variant: 1 | 2; aulaData: string }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form).entries())

    setStatus('sending')
    try {
      if (ENDPOINT) {
        const res = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...data, origem: 'captura-vde-enap', variante: `h${variant}` }),
        })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
      }
      setStatus('ok')
      if (REDIRECT) window.location.href = REDIRECT
    } catch {
      setStatus('error')
    }
  }

  if (status === 'ok') {
    return (
      <div className="form-success">
        <span className="ok">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
        </span>
        <h4>Inscrição confirmada!</h4>
        <p>
          Fica de olho no seu WhatsApp e no seu e-mail: o link da aula do dia{' '}
          {aulaData} e o raio-x do ENAP vão chegar por lá.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor="nome">Nome</label>
        <input id="nome" type="text" name="nome" placeholder="Seu nome completo" required autoComplete="name" />
      </div>
      <div className="field">
        <label htmlFor="whatsapp">Número (WhatsApp)</label>
        <input id="whatsapp" type="tel" name="whatsapp" placeholder="(00) 00000-0000" required autoComplete="tel" inputMode="tel" />
      </div>
      <div className="field">
        <label htmlFor="email">E-mail</label>
        <input id="email" type="email" name="email" placeholder="Seu melhor e-mail" required autoComplete="email" />
      </div>

      <button type="submit" className="btn btn-primary btn-block btn-upper" disabled={status === 'sending'}>
        {status === 'sending' ? 'Enviando...' : 'Quero passar no ENAP'}
      </button>

      {status === 'error' && (
        <p className="form-error">Algo deu errado no envio. Tenta de novo em alguns segundos.</p>
      )}
    </form>
  )
}
