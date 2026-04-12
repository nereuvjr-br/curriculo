import { Mail, Phone, MapPin, MessageCircle, Server, Shield, Code, Wrench, Star } from "lucide-react";

export default function Home() {
  return (
    <main className="relative min-h-screen selection:bg-blue-500/30">
      {/* Background Layer */}
      <div className="mesh-bg" aria-hidden="true" />
      
      {/* Hero */}
      <section className="relative pt-24 pb-16 px-6 overflow-hidden text-center">
        <div className="max-w-4xl mx-auto animate-reveal flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Disponível para novos desafios
          </div>
          
          <h1 className="text-fluid-h1 font-black text-white mb-4 leading-tight tracking-tight uppercase">
            NEREU <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              VIEIRA JR.
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-400 font-medium mb-3 max-w-3xl mx-auto">
            Especialista em TI <span className="text-white">·</span> Suporte N3 <span className="text-white">·</span> Dev Vibe Coding <span className="text-white">·</span> Infraestrutura & Redes
          </p>
          <p className="text-lg md:text-xl text-blue-400 font-semibold mb-8 max-w-2xl mx-auto">
            Full Stack (Python/Next.js) <span className="text-gray-500">|</span> IA e Dashboards para Cartórios
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400 mb-10">
            <span className="flex items-center gap-2">
              <MapPin size={18} className="text-blue-500" />
              Campina Grande, PB
            </span>
            <a
              href="mailto:nnvljr86@gmail.com"
              className="flex items-center gap-2 hover:text-white transition-colors group"
            >
              <Mail size={18} className="text-blue-500 group-hover:scale-110 transition-transform" />
              nnvljr86@gmail.com
            </a>
            <a
              href="tel:+5583991995330"
              className="flex items-center gap-2 hover:text-white transition-colors group"
            >
              <Phone size={18} className="text-blue-500 group-hover:scale-110 transition-transform" />
              (83) 99199-5330
            </a>
            <a
              href="https://guiadosaojoao.com.br"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-white transition-colors group border-b border-transparent hover:border-blue-500/50"
            >
              <Star size={18} className="text-blue-500 group-hover:scale-110 transition-transform" />
              guiadosaojoao.com.br
            </a>
          </div>

          <p className="text-xs text-gray-500 mb-8 italic max-w-md mx-auto text-center opacity-70">
            * Preferência por contato via WhatsApp (não atendo ligações convencionais devido ao grande volume de spam).
          </p>
          
          <div className="flex flex-wrap justify-center items-center gap-4">
            <a
              href="https://wa.me/5583991995330"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 bg-white text-black px-6 py-3 rounded-xl font-bold transition-all hover:bg-blue-50"
            >
              <MessageCircle size={20} />
              WhatsApp
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
            <div className="flex gap-4">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-14 h-14 rounded-xl glass glass-hover text-gray-400 hover:text-blue-400"
                aria-label="LinkedIn"
              >
                <svg viewBox="0 0 24 24" width={24} height={24} fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-14 h-14 rounded-xl glass glass-hover text-gray-400 hover:text-white"
                aria-label="GitHub"
              >
                <svg viewBox="0 0 24 24" width={24} height={24} fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-6 py-12 space-y-24 mb-24">
        {/* Resumo */}
        <section className="animate-reveal stagger-1">
          <h2 className="text-fluid-h2 font-bold text-white mb-6 flex items-center gap-3">
            <span className="w-8 h-px bg-blue-500/50"></span>
            Resumo Profissional
          </h2>
          <p className="text-gray-400 leading-relaxed text-lg max-w-prose">
            Profissional de TI com mais de <strong className="text-white font-semibold">10 anos em suporte técnico nível 3, redes, infraestrutura de servidores e desenvolvimento com IA (Vibe Coding)</strong>. Experiência comprovada em ambientes de alta disponibilidade e Open Source corporativo. Graduando em <strong className="text-white font-semibold">Inteligência Artificial (UNIFACISA)</strong>, combinando base sólida de infraestrutura com habilidades modernas de automação e desenvolvimento.
          </p>
        </section>

        {/* Projeto em Destaque */}
        <section className="animate-reveal stagger-2">
          <div className="flex items-center gap-3 mb-8">
            <span className="w-8 h-px bg-blue-500/50"></span>
            <h2 className="text-fluid-h2 font-bold text-white">Projeto em Destaque</h2>
          </div>
          <div className="glass border-2 border-blue-500/20 rounded-3xl p-8 md:p-12 relative overflow-hidden group hover:border-blue-500/40 transition-all">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/10 blur-[100px] group-hover:bg-blue-500/20 transition-all"></div>
            
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                <div>
                  <h3 className="text-3xl font-black text-white mb-2 flex items-center gap-3">
                    <span className="text-blue-500">✦</span> Vibe Coding com IA
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 text-blue-400 font-semibold mb-1">
                    <span>Guia do São João</span>
                    <a 
                      href="https://guiadosaojoao.com.br" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-sm bg-blue-500/10 hover:bg-blue-500/20 px-3 py-1 rounded-full border border-blue-500/20 transition-all"
                    >
                      guiadosaojoao.com.br
                    </a>
                  </div>
                  <p className="text-gray-500 text-sm font-medium">Bureau de Inteligência Cultural · Copa do Mundo 2026</p>
                </div>
                <div className="hidden md:block">
                  <span className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-xs font-mono text-gray-400">
                    FEATURED_PROJECT_01
                  </span>
                </div>
              </div>

              <p className="text-white text-lg font-medium mb-8 leading-relaxed">
                Plataforma editorial de curadoria do Maior São João do Mundo — Campina Grande, PB
              </p>

              <div className="grid md:grid-cols-2 gap-6">
                <ul className="space-y-4">
                  <ProjectHighlight 
                    text="Desenvolvimento full-stack com Vibe Coding: identidade visual 'Luxury Nordestina'" 
                  />
                  <ProjectHighlight 
                    text="Data Audit Bureau: modelo matemático próprio de auditoria de impacto cultural" 
                  />
                </ul>
                <ul className="space-y-4">
                  <ProjectHighlight 
                    text="Integração Copa 2026, logística urbana e geointeligência em tempo real" 
                  />
                  <ProjectHighlight 
                    text="Operação editorial independente — sem vínculos governamentais" 
                  />
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Competências */}
        <section className="animate-reveal stagger-3">
          <h2 className="text-fluid-h2 font-bold text-white mb-8 flex items-center gap-3">
            <span className="w-8 h-px bg-blue-500/50"></span>
            Competências Técnicas
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <SkillCard
              icon={<Server size={22} />}
              title="Infraestrutura & Virtualização"
              items={["Proxmox / Virtualização", "Digital Ocean / Magalu Cloud", "Comet Backup / DR"]}
              description="Gestão avançada de ambientes virtualizados e estratégias de Disaster Recovery em nuvem."
            />
            <SkillCard
              icon={<Shield size={22} />}
              title="Redes & VPNs"
              items={["pfSense / Ubiquiti", "WireGuard / Tailscale VPN", "Links Redundantes"]}
              description="Implementação de redes seguras, controle de tráfego e conectividade ininterrupta."
            />
            <SkillCard
              icon={<Code size={22} />}
              title="Desenvolvimento & IA"
              items={["Python / Next.js", "Vibe Coding com IA", "Prompt Engineering"]}
              description="Automação de processos e criação de ferramentas web potencializadas por Inteligência Artificial."
            />
            <SkillCard
              icon={<Star size={22} />}
              title="Soluções Open Source"
              items={["Rocket.Chat / Novo SGA", "WordPress (Intranet)", "Suporte N3 / ITIL"]}
              description="Implementação estratégica de ferramentas colaborativas e gestão sob o framework ITIL."
            />
          </div>
        </section>

        {/* Experiência */}
        <section className="animate-reveal stagger-4">
          <h2 className="text-fluid-h2 font-bold text-white mb-8 flex items-center gap-3">
            <span className="w-8 h-px bg-blue-500/50"></span>
            Experiência Profissional
          </h2>
          <div className="space-y-8">
            <ExperienceCard
              company="NJR Tech"
              role="Consultor de TI Sênior / Suporte N3"
              period="Jan/2015 – Presente"
              items={[
                "Suporte nível 3 para clientes de múltiplos setores: cartórios, indústria e comércio.",
                "Gestão completa de servidores, redes, backups e segurança em regime 24/7.",
                "Implementação de soluções Open Source: Rocket.Chat, Novo SGA, WordPress intranet.",
                "Ambientes Proxmox, nuvem (Digital Ocean, Magalu Cloud) e backup automatizado.",
                "VPNs seguras (WireGuard, Tailscale) e links redundantes Starlink + Fibra.",
                "Automações e ferramentas web com Vibe Coding e IA generativa.",
                "Case Cartório Koerner: modernização completa de TI, zero downtime, corte de custos de licença.",
              ]}
            />
            <ExperienceCard
              company="DF Assistência Técnica LTDA"
              role="Analista / Técnico de Informática"
              period="Jan/2020 – Mai/2023"
              items={[
                "Suporte avançado N2/N3 em ambientes críticos de rede e hardware.",
                "Gestão de chamados com SLA e continuidade operacional.",
                "Planejamento e controle de materiais técnicos para operações de campo.",
              ]}
            />
            <ExperienceCard
              company="Personnaliser Colchões"
              role="Técnico de TI"
              period="Set/2015 – Set/2019"
              items={[
                "Gestão integral da infraestrutura tecnológica em ambiente industrial por 4 anos.",
                "Suporte aos departamentos administrativo e produtivo.",
                "Manutenção de rede local e disponibilidade contínua dos sistemas.",
              ]}
            />
          </div>
        </section>

        {/* Formação & Idiomas */}
        <section className="animate-reveal stagger-5 grid md:grid-cols-2 gap-8 text-white">
          <div>
            <h2 className="text-fluid-h2 font-bold mb-6 flex items-center gap-3">
              <span className="w-8 h-px bg-blue-500/50"></span>
              Formação
            </h2>
            <div className="glass glass-hover rounded-2xl p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="font-bold text-xl mb-1">Graduação em IA</p>
                  <p className="text-blue-400 font-medium text-sm">UNIFACISA</p>
                </div>
                <span className="bg-blue-500/10 text-blue-400 text-xs px-3 py-1 rounded-full border border-blue-500/20 font-medium font-mono">
                  EM CURSO
                </span>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-fluid-h2 font-bold mb-6 flex items-center gap-3">
              <span className="w-8 h-px bg-blue-500/50"></span>
              Idiomas
            </h2>
            <div className="glass glass-hover rounded-2xl p-8 flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-400 font-medium">Português</span>
                <span className="text-blue-400 font-bold uppercase text-xs tracking-widest">Nativo</span>
              </div>
              <div className="w-full h-px bg-white/5" />
              <div className="flex justify-between items-center">
                <span className="text-gray-400 font-medium">Inglês</span>
                <span className="text-blue-400 font-bold uppercase text-xs tracking-widest">Técnico</span>
              </div>
            </div>
          </div>
        </section>

        {/* Diferenciais */}
        <section className="animate-reveal stagger-5">
          <h2 className="text-fluid-h2 font-bold text-white mb-8 flex items-center gap-3">
            <span className="w-8 h-px bg-blue-500/50"></span>
            Diferenciais Estratégicos
          </h2>
          <div className="grid md:grid-cols-5 gap-4">
            <DifferentialCard
              title="10+ anos"
              description="Experiência sólida"
            />
            <DifferentialCard
              title="24/7"
              description="Alta disponibilidade"
            />
            <DifferentialCard
              title="Open Source"
              description="Estratégico"
            />
             <DifferentialCard
              title="Vibe Coding"
              description="Potencializado por IA"
            />
            <DifferentialCard
              title="Críticos"
              description="Foco em ambientes"
            />
          </div>
        </section>
      </div>

      <footer className="text-center py-12 text-gray-600 text-sm border-t border-white/5 relative z-10">
        <p>© {new Date().getFullYear()} Nereu Vieira Jr</p>
      </footer>
    </main>
  );
}

function SkillCard({
  icon,
  title,
  items,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  items: string[];
  description: string;
}) {
  return (
    <div className="glass glass-hover rounded-2xl p-6 group">
      <div className="flex items-center gap-4 mb-4">
        <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400 group-hover:bg-blue-500 group-hover:text-black transition-all">
          {icon}
        </div>
        <h3 className="font-bold text-white text-lg">{title}</h3>
      </div>
      <p className="text-gray-400 text-sm mb-6 leading-relaxed">{description}</p>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="bg-white/5 text-gray-300 text-xs px-3 py-1 rounded-lg border border-white/10 font-medium"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function ExperienceCard({
  company,
  role,
  period,
  items,
}: {
  company: string;
  role: string;
  period: string;
  items: string[];
}) {
  return (
    <div className="glass glass-hover rounded-2xl p-8 relative overflow-hidden group">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6 relative z-10">
        <div>
          <h3 className="text-white font-bold text-2xl mb-1">{company}</h3>
          <p className="text-blue-400 font-semibold">{role}</p>
        </div>
        <span className="text-gray-500 font-mono text-sm mt-2 md:mt-0 px-3 py-1 rounded-lg bg-white/5 border border-white/10">
          {period}
        </span>
      </div>
      <ul className="space-y-3 relative z-10">
        {items.map((item, i) => (
          <li key={i} className="text-gray-400 text-sm md:text-base flex gap-3 leading-relaxed">
            <span className="text-blue-500 font-bold">/</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ProjectHighlight({ text }: { text: string }) {
  return (
    <li className="text-gray-400 text-sm flex gap-3 leading-relaxed group/item">
      <span className="text-blue-500 font-bold group-hover/item:scale-125 transition-transform">✦</span>
      {text}
    </li>
  );
}

function DifferentialCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="glass glass-hover rounded-2xl p-6 text-center border-b-4 border-b-blue-500/20 hover:border-b-blue-500 transition-all flex flex-col items-center">
      <h3 className="text-white font-bold text-lg mb-3">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
    </div>
  );
}

