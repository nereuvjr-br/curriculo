import { Mail, Phone, MapPin, MessageCircle, Server, Shield, Code, Wrench, Star } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-950 text-gray-100 font-sans">
      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-900 via-gray-950 to-blue-950 py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            Nereu Necholson Vieira de Lacerda Junior
          </h1>
          <p className="text-blue-400 text-xl font-medium mb-6">
            Auxiliar de TI | Suporte, Infraestrutura e Redes
          </p>
          <div className="flex flex-wrap gap-4 text-sm text-gray-300">
            <span className="flex items-center gap-2">
              <MapPin size={16} className="text-blue-400" />
              Campina Grande, PB
            </span>
            <a
              href="mailto:nnvljr86@gmail.com"
              className="flex items-center gap-2 hover:text-blue-400 transition-colors"
            >
              <Mail size={16} className="text-blue-400" />
              nnvljr86@gmail.com
            </a>
            <a
              href="tel:+5577998094395"
              className="flex items-center gap-2 hover:text-blue-400 transition-colors"
            >
              <Phone size={16} className="text-blue-400" />
              77 99809-4395
            </a>
          </div>
          <div className="flex flex-wrap gap-3 mt-5">
            <a
              href="https://wa.me/5577998094395"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              <MessageCircle size={16} />
              WhatsApp
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-blue-700 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              <svg viewBox="0 0 24 24" width={16} height={16} fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
              LinkedIn
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              <svg viewBox="0 0 24 24" width={16} height={16} fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>
              GitHub
            </a>
          </div>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-6 py-12 space-y-12">
        {/* Resumo */}
        <section>
          <h2 className="text-2xl font-bold text-blue-400 mb-4 border-b border-gray-800 pb-2">
            Resumo Profissional
          </h2>
          <p className="text-gray-300 leading-relaxed">
            Especialista em TI com mais de{" "}
            <strong className="text-white">10 anos de experiência prática</strong> em suporte técnico,
            administração de redes e infraestrutura de servidores. Expertise comprovada na implementação de
            soluções <strong className="text-white">Open Source</strong> e ambientes de alta disponibilidade.
            Atualmente graduando em{" "}
            <strong className="text-white">Inteligência Artificial na UNIFACISA</strong>, combinando uma base
            sólida de infraestrutura tradicional com as novas demandas de automação e dados.
          </p>
        </section>

        {/* Competências */}
        <section>
          <h2 className="text-2xl font-bold text-blue-400 mb-6 border-b border-gray-800 pb-2">
            Competências Técnicas
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <SkillCard
              icon={<Server size={20} />}
              title="Infraestrutura & Virtualização"
              items={["Proxmox", "Digital Ocean", "Magalu Cloud", "Comet Backup"]}
              description="Administração de ambientes virtualizados e gestão de instâncias em nuvem com automação de backups."
            />
            <SkillCard
              icon={<Shield size={20} />}
              title="Redes & Segurança"
              items={["pfSense", "Ubiquiti", "WireGuard", "Tailscale", "Starlink/Fibra"]}
              description="Configuração avançada de firewalls, switches, access points e VPNs seguras."
            />
            <SkillCard
              icon={<Star size={20} />}
              title="Ecossistema Open Source"
              items={["Rocket.Chat", "Novo SGA", "WordPress"]}
              description="Implementação de ferramentas corporativas substituindo softwares proprietários de alto custo."
            />
            <SkillCard
              icon={<Wrench size={20} />}
              title="Suporte & Hardware"
              items={["Suporte N1/N2/N3", "Servidores", "Diagnóstico de Falhas"]}
              description="Manutenção de parques tecnológicos complexos e suporte técnico em ambientes críticos."
            />
            <SkillCard
              icon={<Code size={20} />}
              title="Desenvolvimento"
              items={["Python", "Next.js"]}
              description="Automação de processos e desenvolvimento de ferramentas web."
            />
          </div>
        </section>

        {/* Experiência */}
        <section>
          <h2 className="text-2xl font-bold text-blue-400 mb-6 border-b border-gray-800 pb-2">
            Experiência Profissional
          </h2>
          <div className="space-y-6">
            <ExperienceCard
              company="NJR Tech"
              role="Consultor de TI e Suporte"
              period="Janeiro de 2015 – Presente"
              items={[
                "Atuação estratégica no suporte e consultoria de infraestrutura para clientes de diversos setores.",
                "Case Cartório Koerner: Modernização total da TI com implementação de comunicação interna (Rocket.Chat), sistema de atendimento (Novo SGA) e central de informações via WordPress.",
                "Estruturação de links de internet redundantes e monitoramento proativo de segurança e backups.",
              ]}
            />
            <ExperienceCard
              company="DF Assistência Técnica LTDA"
              role="Analista e Técnico de Informática"
              period="Janeiro de 2020 – Maio de 2023"
              items={[
                "Atuação em suporte avançado de TI e planejamento de materiais técnicos.",
                "Responsável pela manutenção de hardware e resolução de chamados de rede e conectividade em ambientes críticos.",
              ]}
            />
            <ExperienceCard
              company="Personnaliser Indústria e Comércio de Colchões"
              role="Técnico em Informática"
              period="Setembro de 2015 – Setembro de 2019"
              items={[
                "Gestão integral da infraestrutura tecnológica da fábrica e suporte técnico aos departamentos administrativo e produtivo.",
                "Manutenção da rede local e garantia de disponibilidade dos sistemas internos durante 4 anos de atuação contínua.",
              ]}
            />
          </div>
        </section>

        {/* Formação */}
        <section>
          <h2 className="text-2xl font-bold text-blue-400 mb-4 border-b border-gray-800 pb-2">
            Formação Acadêmica
          </h2>
          <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-blue-800 transition-colors">
            <p className="text-white font-semibold text-lg">Graduação em Inteligência Artificial</p>
            <p className="text-blue-400 font-medium">UNIFACISA</p>
            <span className="inline-block mt-2 bg-blue-900/40 text-blue-300 text-xs px-3 py-1 rounded-full border border-blue-800">
              Em curso
            </span>
          </div>
        </section>

        {/* Diferenciais */}
        <section>
          <h2 className="text-2xl font-bold text-blue-400 mb-6 border-b border-gray-800 pb-2">
            Diferenciais
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            <DifferentialCard
              title="Eficiência Operacional"
              description="Foco em substituir softwares proprietários de alto custo por soluções Open Source estáveis e seguras."
            />
            <DifferentialCard
              title="Alta Disponibilidade"
              description="Experiência real em manter ambientes operacionais 24/7 através de redundância e estratégias de disaster recovery."
            />
            <DifferentialCard
              title="Atualização Constante"
              description="Transição ativa para o campo de IA, buscando aplicar inteligência de dados na otimização do suporte de TI."
            />
          </div>
        </section>
      </div>

      <footer className="text-center py-8 text-gray-600 text-sm border-t border-gray-900">
        © {new Date().getFullYear()} Nereu Necholson Vieira de Lacerda Junior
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
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 hover:border-blue-800 transition-colors">
      <div className="flex items-center gap-3 mb-3">
        <span className="text-blue-400">{icon}</span>
        <h3 className="font-semibold text-white">{title}</h3>
      </div>
      <p className="text-gray-400 text-sm mb-3">{description}</p>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="bg-blue-950 text-blue-300 text-xs px-2 py-1 rounded border border-blue-900"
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
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-blue-800 transition-colors">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
        <div>
          <h3 className="text-white font-bold text-lg">{company}</h3>
          <p className="text-blue-400 font-medium">{role}</p>
        </div>
        <span className="text-gray-500 text-sm mt-1 md:mt-0 whitespace-nowrap">{period}</span>
      </div>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="text-gray-300 text-sm flex gap-2">
            <span className="text-blue-500 mt-1 shrink-0">▸</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function DifferentialCard({ title, description }: { title: string; description: string }) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-5 text-center hover:border-blue-800 transition-colors">
      <h3 className="text-white font-semibold mb-2">{title}</h3>
      <p className="text-gray-400 text-sm">{description}</p>
    </div>
  );
}
