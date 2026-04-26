import { FaWhatsapp } from "react-icons/fa";

const whatsappUrl = "https://wa.me/5547988478611";

const structureItems = [
  "Campanhas locais no Google para pacientes com intenção real de implante",
  "Landing page específica para transformar busca em conversa qualificada",
  "Medição por agendamento e oportunidade, não apenas por clique",
  "Acompanhamento mensal sem contrato longo",
];

const comparison = {
  for: [
    "Implantodontistas que já investiram e se frustraram com tráfego pago",
    "Clínicas que querem previsibilidade na agenda",
    "Profissionais que usam dados para decidir onde investir",
    "Equipes prontas para responder rápido pelo WhatsApp",
  ],
  against: [
    "Quem busca volume de mensagens sem filtro",
    "Quem depende apenas de preço baixo para vender implante",
    "Clínicas sem disponibilidade para atendimento comercial",
    "Quem espera resultado sem investimento mínimo em mídia",
  ],
};

const processCards = [
  {
    title: "Diagnóstico local",
    text: "Mapeamos cidade, concorrência, oferta e capacidade de atendimento antes de propor campanha.",
  },
  {
    title: "Página de conversão",
    text: "Criamos uma página focada em implante, com mensagem clara para o paciente certo.",
  },
  {
    title: "Tráfego qualificado",
    text: "Direcionamos buscas com alta intenção para WhatsApp, evitando volume genérico.",
  },
  {
    title: "Ajuste por dados",
    text: "Acompanhamos conversas, agendamentos e custo por oportunidade para melhorar a estrutura.",
  },
];

const faq = [
  {
    question: "A estrutura serve para qualquer clínica odontológica?",
    answer:
      "Ela foi pensada principalmente para clínicas e implantodontistas que querem captar pacientes de implante com intenção de compra.",
  },
  {
    question: "Preciso ter equipe para responder o WhatsApp?",
    answer:
      "Sim. A velocidade e qualidade da resposta influenciam diretamente o volume de agendamentos gerados.",
  },
  {
    question: "O trabalho exige contrato longo?",
    answer:
      "Não. O modelo é mensal, com acompanhamento e ajustes conforme os dados da campanha.",
  },
];

function Brand() {
  return (
    <div className="brand">
      <span className="brand-mark" aria-hidden="true" />
      <span>Implant Leads</span>
    </div>
  );
}

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return <FaWhatsapp className={className} aria-hidden="true" focusable="false" />;
}

function Hero() {
  return (
    <section className="section hero">
      <header className="hero-nav shell">
        <Brand />
        <a className="pill nav-cta" href={whatsappUrl}>
          <WhatsAppIcon className="whatsapp-icon" />
          <span className="desktop-label">Consultoria</span>
          <span className="compact-label">WhatsApp</span>
        </a>
      </header>

      <div className="hero-grid shell">
        <div className="hero-copy">
          <span className="hero-kicker" aria-hidden="true" />
          <p className="eyebrow">Agenda vazia?</p>
          <p className="hero-lead">Gere pacientes de</p>
          <h1>IMPLANTE</h1>
          <p className="hero-subtitle">todos os dias</p>
          <p className="hero-support">
            Estratégias previsíveis de captação de{" "}
            <strong>leads qualificados</strong> para clínicas que querem mais
            conversas com pacientes prontos para decidir.
          </p>
          <a className="pill hero-cta" id="consultoria" href={whatsappUrl}>
            <WhatsAppIcon className="cta-whatsapp-icon" />
            Consultoria
          </a>
          <p className="microcopy">Fale direto pelo WhatsApp e entenda se sua cidade tem demanda.</p>
        </div>

        <div className="hero-visual" aria-label="Profissional de implantes sorrindo">
          <div className="hero-photo">
            <HeroMetricCard className="metric-card-desktop" />
            <HeroMetricCard className="metric-card-mobile" />
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroMetricCard({ className = "" }: { className?: string }) {
  return (
    <div className={`metric-card ${className}`}>
      <span className="growth-icon" aria-hidden="true" />
      <div className="metric-copy">
        <span>Meta da estrutura</span>
        <strong>5+</strong>
        <p>conversas qualificadas por semana</p>
      </div>
    </div>
  );
}

function Positioning() {
  return (
    <section className="section positioning">
      <div className="statement shell">
        <h2>
          Ajudamos implantodontistas que já se frustraram com tráfego pago a voltar a{" "}
          <span>captar pacientes qualificados</span>, sem repetir campanhas genéricas,
          usando uma estrutura focada em busca ativa, WhatsApp e decisão local.
        </h2>
      </div>
    </section>
  );
}

function StructureIncluded() {
  return (
    <section className="section light structure">
      <div className="shell narrow-shell">
        <h2>O que está incluso na estrutura?</h2>
        <div className="included-list">
          {structureItems.map((item) => (
            <div className="included-row" key={item}>
              <span className="tiny-icon" aria-hidden="true" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Comparison() {
  return (
    <section className="section dark comparison">
      <div className="shell">
        <div className="section-heading">
          <h2>Veja se esse modelo faz sentido para sua clínica</h2>
          <p>
            A estrutura funciona melhor quando existe oferta clara, atendimento rápido e
            vontade de medir o que realmente vira oportunidade.
          </p>
        </div>
        <div className="comparison-grid">
          <ComparisonCard title="Para quem é" items={comparison.for} />
          <ComparisonCard title="Para quem não é" items={comparison.against} featured />
        </div>
      </div>
    </section>
  );
}

function ComparisonCard({
  title,
  items,
  featured = false,
}: {
  title: string;
  items: string[];
  featured?: boolean;
}) {
  return (
    <div className={`comparison-card ${featured ? "featured" : ""}`}>
      <h3>{title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item}>
            <span className="check-icon" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function HowItWorks() {
  return (
    <section className="section light how" id="processo">
      <div className="shell">
        <div className="section-heading dark-text">
          <h2>Como funciona?</h2>
          <p>
            Diagnóstico, campanha e triagem organizados para gerar pacientes de
            implante com consistência e controle.
          </p>
        </div>
        <div className="process-grid">
          {processCards.map((card) => (
            <article className="process-card" key={card.title}>
              <span className="process-icon" aria-hidden="true" />
              <h3>{card.title}</h3>
              <p>{card.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="section faq">
      <div className="shell narrow-shell">
        <div className="section-heading dark-text">
          <h2>Dúvidas rápidas</h2>
          <p>Respostas diretas antes de você chamar no WhatsApp.</p>
        </div>
        <div className="faq-list">
          {faq.map((item) => (
            <details className="faq-item" key={item.question}>
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <footer className="section dark final-cta">
      <div className="shell final-cta-grid">
        <div>
          <Brand />
          <h2>Pronto para validar sua cidade?</h2>
          <p>
            Envie uma mensagem e veja se existe demanda local para uma estrutura de
            captação focada em implante.
          </p>
        </div>
        <a className="pill final-cta-button" href={whatsappUrl}>
          <WhatsAppIcon className="cta-whatsapp-icon" />
          Falar no WhatsApp
        </a>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="landing">
      <Hero />
      <Positioning />
      <StructureIncluded />
      <Comparison />
      <HowItWorks />
      <Faq />
      <FinalCta />
    </main>
  );
}
