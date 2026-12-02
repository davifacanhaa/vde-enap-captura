import Image from 'next/image'
import Fx from './fx'
import Faq from './faq'
import LeadForm from './lead-form'

/* =========================================================
   AULA: data e horário (deixe hora vazia para esconder)
   ========================================================= */
const AULA = { data: '16/12', hora: '' }

/* =========================================================
   HEADLINES: / usa a 1, /v2 usa a 2
   ========================================================= */
const HEADLINES = {
  1: {
    h1: (
      <>
        O passo a passo completo para ser aprovado na{' '}
        <span className="grad-text">1ª prova da história do ENAP.</span>
      </>
    ),
    h2: (
      <>
        Em uma aula gratuita eu vou te mostrar exatamente o que você precisa
        fazer para garantir pelo menos <b>60% de acertos</b> nesse exame inédito.
      </>
    ),
  },
  2: {
    h1: (
      <>
        Descubra exatamente o que fazer para ser{' '}
        <span className="grad-text">aprovado no ENAP!</span>
      </>
    ),
    h2: (
      <>
        No dia <b>{AULA.data}</b> nós faremos uma aula ao vivo e gratuita para
        te mostrar o passo a passo exato até o dia da prova para você se tornar
        habilitado.
      </>
    ),
  },
}

/* =========================================================
   LINHA DO TEMPO (portarias publicadas no DOU)
   st: 'on' (publicado/verde) | 'wait' (aguardando)
   ========================================================= */
const ATUALIZADO_EM = '02/12/2026'
const LINHA_DO_TEMPO: { t: string; d: string; st: 'on' | 'wait' }[] = [
  { t: '02/07/2026', d: 'Portaria Normativa AGU nº 228 cria o grupo de trabalho que desenhou o novo modelo dos concursos', st: 'on' },
  { t: '12/11/2026', d: 'Portaria Normativa AGU nº 243 institui oficialmente o ENAP', st: 'on' },
  { t: '24/11/2026', d: 'Portaria AGU nº 405 nomeia a banca examinadora do 1º ENAP', st: 'on' },
  { t: 'Banca', d: 'Cebraspe definido como banca organizadora', st: 'on' },
  { t: 'Edital', d: 'Publicação do edital do 1º ENAP', st: 'wait' },
  { t: 'Prova', d: 'Data da prova objetiva, definida no edital', st: 'wait' },
]

const DISCIPLINAS = [
  'Direito Constitucional',
  'Direito Administrativo',
  'Teoria Geral do Direito, Políticas Públicas e Formação Humanística',
  'Direitos Humanos',
  'Direito Processual Civil',
  'Direito Civil',
  'Direito Digital',
]

const CARREIRAS = [
  { n: 'Advogado da União', v: '50 vagas' },
  { n: 'Procurador da Fazenda Nacional', v: '50 vagas' },
  { n: 'Procurador Federal', v: '50 vagas' },
  { n: 'Procurador do Banco Central', v: '20 vagas' },
]

const IconCheck = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
)
const IconLive = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M6.3 6.3a9 9 0 0 0 0 12.7M17.7 6.3a9 9 0 0 1 0 12.7M3.5 3.5a13 13 0 0 0 0 17M20.5 3.5a13 13 0 0 1 0 17" /></svg>
)
const IconCalendar = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2v4m8-4v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18" /></svg>
)
const IconClock = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
)
const IconGift = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="8" width="18" height="4" rx="1" /><path d="M12 8v13m7-9v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7m2.5-4a2.5 2.5 0 0 1 0-5C9.5 3 12 8 12 8s2.5-5 4.5-5a2.5 2.5 0 0 1 0 5" /></svg>
)
const IconScan = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h2m10 0h2a2 2 0 0 1 2 2v2m0 10v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 12h10" /></svg>
)

const features = [
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z" /><path d="M14 2v4a2 2 0 0 0 2 2h4M10 9H8m8 4H8m8 4H8" /></svg>,
    title: 'O que já se sabe da prova',
    text: 'Tudo o que as portarias já definiram e o que ainda depende do edital, explicado sem juridiquês.',
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>,
    title: 'Como chegar aos 60%',
    text: 'Numa prova de 60 questões, são 36 acertos. Você vai ver de onde tirar cada um deles.',
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13 5h8m-8 7h8m-8 7h8M3 17l2 2l4-4M3 7l2 2l4-4" /></svg>,
    title: 'Por onde começar nas 7 áreas',
    text: 'A ordem de estudo que faz sentido pra quem quer render mais em menos tempo.',
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" /></svg>,
    title: 'O padrão Cebraspe',
    text: 'Como a banca costuma cobrar e como treinar desde já no estilo que vai aparecer na prova.',
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M8 2v4m8-4v4" /><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01" /></svg>,
    title: 'O cronograma até a prova',
    text: 'O passo a passo exato do dia de hoje até o dia da prova, pra você chegar habilitado.',
  },
  {
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>,
    title: 'Como estudar trabalhando',
    text: 'Um jeito realista de encaixar a preparação na sua rotina, sem largar tudo.',
  },
]

const faqs = [
  {
    q: 'O que é o ENAP?',
    a: 'O Exame Nacional da Advocacia Pública foi criado pela AGU na Portaria Normativa nº 243/2026. É uma prova objetiva e eliminatória que habilita você a se inscrever nos concursos de Advogado da União, Procurador da Fazenda Nacional, Procurador Federal e Procurador do Banco Central.',
  },
  {
    q: 'Quantos acertos eu preciso para ser habilitado?',
    a: 'Na ampla concorrência, 60% da prova. Para candidatos autodeclarados pretos, pardos, indígenas, quilombolas ou com deficiência, 50%. Numa prova de 60 questões, isso dá 36 e 30 acertos.',
  },
  {
    q: 'Quando vai ser a prova?',
    a: 'A data, a taxa e os locais saem no edital, que ainda não foi publicado. Quem se inscreve aqui recebe a atualização assim que ele sair.',
  },
  {
    q: 'Quanto tempo vale a habilitação?',
    a: 'Dois anos a partir do resultado definitivo, prorrogáveis por mais dois. Ou seja, passando na 1ª edição, você pode prestar todos os concursos das quatro carreiras que abrirem nesse período.',
  },
  {
    q: 'O que é o raio-x do ENAP?',
    a: 'Um material com tudo o que já foi publicado sobre a 1ª prova: portarias, regras, disciplinas, carreiras e datas, reunido num lugar só. Você recebe ao se inscrever.',
  },
  {
    q: 'A aula é paga?',
    a: `Não. A aula do dia ${AULA.data} é ao vivo e 100% gratuita. É só preencher seus dados para garantir o acesso.`,
  },
]

export default function Landing({ variant }: { variant: 1 | 2 }) {
  const head = HEADLINES[variant]

  return (
    <>
      <Fx />

      {/* Hero */}
      <section className="hero" id="topo">
        <div className="wrap">
          <div className="hero-top">
            <div className="hero-logo">
              {/* TODO: trocar pela logo do VDE ENAP quando chegar */}
              <Image src="/logo-vde-full.png" alt="Método VDE Concursos" width={100} height={84} style={{ height: 84, width: 'auto' }} priority />
            </div>
            <h1>{head.h1}</h1>
            <p className="hero-sub">
              {head.h2}
              <span className="hero-cta-line">Garanta sua vaga preenchendo os dados abaixo.</span>
            </p>

            <div className="hero-form" id="inscricao">
              <div className="capture">
                <LeadForm variant={variant} aulaData={AULA.data} />
              </div>
            </div>

            <div className="hero-cargos">
              <span className="cargo"><span className="ck"><IconLive /></span>Ao vivo</span>
              <span className="cargo"><span className="ck"><IconCalendar /></span>{AULA.data}</span>
              {AULA.hora && <span className="cargo"><span className="ck"><IconClock /></span>{AULA.hora}</span>}
              <span className="cargo"><span className="ck"><IconGift /></span>Raio-x do ENAP</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2ª dobra: linha do tempo das portarias */}
      <section className="sec sec-alt sec-sm">
        <div className="wrap">
          <div className="sec-head reveal">
            <h2>
              Tudo o que já saiu sobre o <span className="grad-text">1º ENAP</span>
            </h2>
          </div>

          <div className="edital-block reveal">
            <div className="edital-title">Linha do tempo oficial</div>
            <div className="edital-wrap">
              {LINHA_DO_TEMPO.map((item) => (
                <div className="edital-row" key={item.d}>
                  <span className="t">{item.t}</span>
                  <span className="d">{item.d}</span>
                  <span className={`st ${item.st}`}>
                    <span className="dot" />
                    {item.st === 'on' ? 'Publicado' : 'Aguardando'}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <p className="edital-note">Conforme portarias publicadas pela AGU no Diário Oficial da União. Atualizado em {ATUALIZADO_EM}.</p>
        </div>
      </section>

      {/* Sobre a prova */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head reveal">
            <h2>
              Como vai ser a <span className="grad-text">prova do ENAP</span>
            </h2>
            <p>O que a Portaria Normativa AGU nº 243 já definiu sobre o exame.</p>
          </div>

          <div className="stats reveal">
            <div className="stat"><span className="n">60+</span><span className="l">questões objetivas</span></div>
            <div className="stat"><span className="n">60%</span><span className="l">de acertos para ser habilitado <em>(50% para cotistas)</em></span></div>
            <div className="stat"><span className="n">Cebraspe</span><span className="l">banca organizadora</span></div>
            <div className="stat"><span className="n">2 anos</span><span className="l">de validade, prorrogável por mais 2</span></div>
          </div>

          <div className="about-grid">
            <div className="about-card reveal">
              <h3>As 7 áreas que vão cair</h3>
              <ol className="disc-list">
                {DISCIPLINAS.map((d, i) => (
                  <li key={d}><span className="num">{i + 1}</span><span>{d}</span></li>
                ))}
              </ol>
            </div>
            <div className="about-card reveal">
              <h3>Uma prova, quatro carreiras</h3>
              <p className="about-p">A habilitação é obrigatória para se inscrever nos concursos de:</p>
              <ul className="carreira-list">
                {CARREIRAS.map((c) => (
                  <li key={c.n}><span className="ck"><IconCheck /></span><span className="cn">{c.n}</span><span className="cv">{c.v}</span></li>
                ))}
              </ul>
              <p className="about-foot"><b>170 vagas</b> autorizadas no concurso unificado da AGU.</p>
            </div>
          </div>

          <div className="raiox reveal">
            <span className="raiox-ic"><IconScan /></span>
            <p>
              Se você quer receber um <b>raio-x completo</b> sobre tudo o que está
              disponível para a 1ª prova do ENAP, clica no botão abaixo.
            </p>
            <a className="btn btn-primary btn-lg" href="#inscricao">Quero o raio-x do ENAP</a>
          </div>
        </div>
      </section>

      {/* Por que começar agora */}
      <section className="sec sec-alt">
        <div className="wrap narrow" style={{ textAlign: 'center' }}>
          <h2 className="reveal">
            Por que começar a se preparar <span className="grad-text">agora?</span>
          </h2>
          <ul className="check-list reveal">
            <li><span className="ck"><IconCheck /></span><span><b>É a porta de entrada obrigatória:</b> sem a habilitação no ENAP, você não consegue se inscrever nos concursos das quatro carreiras da AGU.</span></li>
            <li><span className="ck"><IconCheck /></span><span><b>Você não disputa vaga com ninguém:</b> o ENAP é eliminatório. Basta chegar aos 60% de acertos para ser habilitado.</span></li>
            <li><span className="ck"><IconCheck /></span><span><b>Uma prova vale para quatro concursos:</b> você se habilita uma vez e concorre em todas as carreiras que abrirem nos próximos anos.</span></li>
            <li><span className="ck"><IconCheck /></span><span><b>É uma prova inédita:</b> ninguém tem prova anterior pra treinar. Quem entende cedo o que a portaria pede e organiza a preparação chega na frente.</span></li>
          </ul>
          <div className="callout reveal">
            Numa prova de 60 questões, 60% são <b>36 acertos</b>. Na aula do dia{' '}
            {AULA.data} eu te mostro o caminho até eles.
          </div>
        </div>
      </section>

      {/* O que você vai descobrir */}
      <section className="sec">
        <div className="wrap">
          <div className="sec-head reveal">
            <h2>
              O que você vai descobrir na <span className="grad-text">aula ao vivo e gratuita</span>
            </h2>
            <p>Ao vivo no dia {AULA.data}. Você sai com um caminho claro pra começar a preparação hoje.</p>
          </div>
          <div className="feat-grid">
            {features.map((f) => (
              <div className="feat-card reveal" key={f.title}>
                <div className="feat-ic">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            ))}
          </div>
          <div className="cta-band reveal">
            <a className="btn btn-primary btn-lg" href="#inscricao">Quero participar da aula</a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="sec sec-alt">
        <div className="wrap">
          <div className="sec-head reveal">
            <h2>Perguntas frequentes</h2>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      {/* CTA final */}
      <section className="final">
        <div className="wrap reveal">
          <h2>
            A advocacia pública <span className="grad-text">começa pelo ENAP.</span>
          </h2>
          <p>
            Se inscreva na aula gratuita do dia {AULA.data} e receba o raio-x
            com todas as informações do ENAP até agora.
          </p>
          <a className="btn btn-primary btn-lg" href="#inscricao">Quero passar no ENAP</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="site">
        <div className="wrap foot">
          <Image src="/logo-vde-full.png" alt="Método VDE Concursos" width={52} height={44} style={{ height: 44, width: 'auto' }} />
          <p className="legal">
            VDE ENAP é um curso preparatório independente da Vício de uma
            Estudante, sem vínculo com a AGU ou o Cebraspe. Vício de Uma Estudante ©
          </p>
        </div>
      </footer>
    </>
  )
}
