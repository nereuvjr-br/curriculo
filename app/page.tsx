"use client";

import { Mail, Phone, MapPin, MessageCircle, Server, Shield, Code, Wrench, Star, Download, Brain, Bot, Cloud } from "lucide-react";

export default function Home() {
  return (
    <main className="relative min-h-screen selection:bg-blue-500/30">
      
      {/* JSON-LD Structured Data for Person/Resume */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Nereu Vieira Jr",
            "jobTitle": "Especialista em TI, Suporte N3 e Desenvolvedor Vibe Coding",
            "url": "https://www.nereujr.com.br",
            "sameAs": [
              "https://www.linkedin.com/in/nereuvieirajr",
              "https://github.com/nereuvieirajr"
            ],
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Campina Grande",
              "addressRegion": "PB",
              "addressCountry": "BR"
            },
            "description": "Especialista em infraestrutura crítica com mais de uma década de experiência e pioneiro em Vibe Coding com IA."
          })
        }}
      />

      {/* ========================================== */}
      {/* DEDICATED PRINT LAYOUT (PDF ONLY)         */}
      {/* ========================================== */}
      <div id="dedicated-print-resume" className="hidden print:block font-sans text-black p-0 m-0 max-w-[210mm] mx-auto print:py-6">
        {/* Print Header */}
        <header className="border-b-[3px] border-black pb-4 mb-6 flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-black uppercase tracking-tighter leading-none mb-2">Nereu Vieira Jr.</h1>
            <p className="text-lg font-bold text-gray-800 uppercase tracking-tight">Especialista em TI | Suporte N3 e Dev Vibe Coding</p>
          </div>
          <div className="flex items-start gap-4 text-right">
            <div className="text-sm font-medium leading-tight">
              <p>Campina Grande, PB</p>
              <p>(83) 98658-3508</p>
              <p>contato@nereujr.com.br</p>
              <p>linkedin.com/in/nereu-vieira-jr-b8680538a</p>
              <p>github.com/nereuvjr-br</p>
              <p className="font-bold underline mt-1">nereujr.com.br</p>
            </div>
            <div className="flex flex-col items-center">
              <img 
                src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://www.nereujr.com.br" 
                alt="QR Code Website" 
                className="w-16 h-16 border border-black p-1"
              />
              <span className="text-[8px] font-black uppercase mt-1">Versão Digital</span>
            </div>
          </div>
        </header>

        <div className="flex justify-between gap-8">
          {/* Main Column (Print) */}
          <div className="flex-1 w-2/3 space-y-8">
            <section>
              <h2 className="text-lg font-black uppercase border-b-2 border-black mb-3">Resumo Profissional</h2>
              <p className="text-sm leading-relaxed text-justify">
                Especialista em TI e Graduando em IA com 10+ anos de experiência na intersecção entre infraestrutura robusta e automação inteligente. Expert em transformar processos manuais lentos em fluxos digitais escaláveis utilizando Vibe Coding e IA. Sólido conhecimento em modelagem de dados, segurança perimetral e implementação de soluções de alta disponibilidade em ambientes críticos.
              </p>
            </section>

            <section>
              <h2 className="text-lg font-black uppercase border-b-2 border-black mb-3">Projetos em Destaque</h2>
              <div className="space-y-4">
                <div className="border-l-4 border-black pl-4 py-1">
                  <h3 className="font-black text-base">Guia do São João — Vibe Coding com IA</h3>
                  <p className="text-xs font-bold text-gray-700 mb-2 italic">Bureau de Inteligência Cultural · Copa do Mundo 2026</p>
                  <ul className="text-sm space-y-1 list-disc list-inside">
                    <li><strong>Geointeligência:</strong> Integração de dados em tempo real e visualização complexa para tomada de decisão.</li>
                    <li><strong>Auditoria de Impacto Cultural:</strong> Modelo matemático próprio para análise de dados e métricas do evento.</li>
                  </ul>
                </div>

              </div>
            </section>

            <section>
              <h2 className="text-lg font-black uppercase border-b-2 border-black mb-3">Experiência Profissional</h2>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-start mb-0.5">
                      <h3 className="font-black text-sm uppercase">NJR Tech</h3>
                      <span className="text-[10px] font-bold">Jan/2015 – Presente</span>
                    </div>
                    <p className="text-[11px] font-bold text-gray-700 mb-1">Consultor de TI Sênior / Suporte N3</p>
                    <ul className="text-[10pt] leading-snug space-y-0.5 list-disc list-inside">
                      <li><strong>Otimização de Processos:</strong> Implementação de soluções Open Source (Rocket.Chat, Novo SGA) resultando na padronização do atendimento ao cliente e redução de X% no tempo de resposta.</li>
                      <li><strong>Integração de Sistemas:</strong> Desenvolvimento de conectores via API para unificar dados de infraestrutura e facilitar a tomada de decisão gerencial.</li>
                      <li><strong>Case Cartório Koerner:</strong> Modernização tecnológica com foco em zero downtime, garantindo a continuidade de processos legais críticos e conformidade com Provimento 213 CNJ.</li>
                      <li>Gestão 24/7: servidores, redes, backups e segurança.</li>
                      <li>VPNs (WireGuard, Tailscale) e Redundância Starlink + Fibra.</li>
                    </ul>
                  </div>
                  <div>
                    <div className="flex justify-between items-start mb-0.5">
                      <h3 className="font-black text-sm uppercase">DF Assistência Técnica LTDA</h3>
                      <span className="text-[10px] font-bold">Jan/2020 – Mai/2023</span>
                    </div>
                    <p className="text-[11px] font-bold text-gray-700 mb-1">Analista / Técnico de Informática</p>
                    <ul className="text-[10pt] leading-snug space-y-0.5 list-disc list-inside">
                      <li>Suporte avançado N2/N3 em ambientes críticos de rede.</li>
                      <li>Gestão de chamados com SLA e continuidade operacional.</li>
                      <li>Planejamento e controle de materiais técnicos de campo.</li>
                    </ul>
                  </div>
                  <div>
                    <div className="flex justify-between items-start mb-0.5">
                      <h3 className="font-black text-sm uppercase">Personnaliser Colchões</h3>
                      <span className="text-[10px] font-bold">Set/2015 – Set/2019</span>
                    </div>
                    <p className="text-[11px] font-bold text-gray-700 mb-1">Técnico de TI</p>
                    <ul className="text-[10pt] leading-snug space-y-0.5 list-disc list-inside">
                      <li>Gestão integral da infra de ambiente industrial por 4 anos.</li>
                      <li>Suporte administrativo/produtivo e manutenção de rede local.</li>
                    </ul>
                  </div>
                </div>
            </section>
          </div>

          {/* Sidebar Column (Print) */}
          <div className="w-1/3 space-y-8">
            <section>
              <h2 className="text-lg font-black uppercase border-b-2 border-black mb-3">Competências</h2>
              <ul className="text-sm space-y-2">
                <li><strong>Engenharia de Dados & SQL:</strong> Python, Modelagem de dados relacionais, consultas complexas, BigQuery e ETL.</li>
                <li><strong>Automação Low-Code/No-Code:</strong> Make (Integromat), Google Apps Script e n8n.</li>
                <li><strong>Visualização de Dados:</strong> Criação de dashboards dinâmicos do zero com Vibe Coding, integrados a bases em tempo real.</li>
                <li><strong>Gestão de Processos:</strong> Mapeamento de fluxos, melhorias sistêmicas (Foco em ROI e escalabilidade).</li>
                <li><strong>Stack de IA (Generativa):</strong> Engenharia de Prompt, APIs de LLMs (Gemini/OpenAI) e Vibe Coding.</li>
                <li><strong>Machine Learning & IA Analítica:</strong> Python, Modelos preditivos, rotulação de datasets e NLP.</li>
                <li><strong>Infraestrutura e Redes:</strong> Proxmox, Cloud, pfSense, VPNs (WireGuard), Backup e Alta Disponibilidade.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-lg font-black uppercase border-b-2 border-black mb-3">Formação</h2>
              <p className="font-black text-sm">Graduando em IA (UNIFACISA)</p>
              <div className="mt-1 space-y-1">
                <p className="text-[11px] leading-tight text-gray-700">
                  <strong className="text-black">Módulos Concluídos:</strong> Modelagem de Soluções com IA, Aplicações na Nuvem e Programação Estruturada.
                </p>
                <p className="text-[11px] leading-tight text-gray-700">
                  <strong className="text-black">Cursando (2026.2):</strong> Machine Learning, Construção/Rotulação de Datasets e Ciência de Dados Avançada.
                </p>
                <p className="text-[11px] leading-tight text-gray-700 font-bold mt-1 pt-1 border-t border-gray-300">
                  Competência Adicional (2026.3): <span className="font-normal">Criação e Modelagem de Banco de Dados Relacionais.</span>
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-lg font-black uppercase border-b-2 border-black mb-3">Idiomas</h2>
              <div className="flex justify-between text-sm">
                <span>Português</span>
                <span className="font-bold">Nativo</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Inglês</span>
                <span className="font-bold whitespace-nowrap">Técnico (leitura)</span>
              </div>
            </section>

            <section>
              <h2 className="text-lg font-black uppercase border-b-2 border-black mb-3">Diferenciais</h2>
              <ul className="text-sm space-y-1">
                <li>✦ 10+ anos de experiência</li>
                <li>✦ Alta disponibilidade 24/7</li>
                <li>✦ Open Source estratégico</li>
                <li>✦ Vibe Coding com IA</li>
                <li>✦ Ambientes críticos</li>
              </ul>
            </section>
          </div>
        </div>
      </div>

      {/* ========================================== */}
      {/* WEB INTERACTIVE LAYOUT (NO-PRINT)          */}
      {/* ========================================== */}
      <div className="no-print">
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
            
            <h1 className="text-fluid-h1 font-black text-white mb-4 leading-tight tracking-tight uppercase relative">
              <span className="relative inline-block">
                Nereu
                <div className="absolute -inset-1 bg-blue-500/20 blur-2xl rounded-full opacity-50" aria-hidden="true"></div>
              </span> <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 relative inline-block">
                Vieira Jr.
                <div className="absolute -inset-1 bg-cyan-500/20 blur-2xl rounded-full opacity-50" aria-hidden="true"></div>
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-400 font-medium mb-3 max-w-3xl mx-auto">
              Especialista em Infraestrutura <span className="text-white">·</span> Redes <span className="text-white">·</span> Alta Disponibilidade
            </p>
            <p className="text-lg md:text-xl text-blue-400 font-semibold mb-8 max-w-2xl mx-auto uppercase tracking-wide">
              Suporte N3 e Desenvolvedor Vibe Coding
            </p>
            
            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-400 mb-10">
              <span className="flex items-center gap-2">
                <MapPin size={18} className="text-blue-500" />
                Campina Grande, PB
              </span>
              <a href="mailto:contato@nereujr.com.br" className="flex items-center gap-2 hover:text-white transition-colors group">
                <Mail size={18} className="text-blue-500 group-hover:scale-110 transition-transform" />
                contato@nereujr.com.br
              </a>
              <a href="tel:+5583986583508" className="flex items-center gap-2 hover:text-white transition-colors group">
                <Phone size={18} className="text-blue-500 group-hover:scale-110 transition-transform" />
                (83) 98658-3508
              </a>
              <a href="https://guiadosaojoao.com.br" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white transition-colors group border-b border-transparent hover:border-blue-500/50">
                <Star size={18} className="text-blue-500 group-hover:scale-110 transition-transform" />
                guiadosaojoao.com.br
              </a>
            </div>

            <p className="text-xs text-gray-500 mb-8 italic max-w-md mx-auto text-center opacity-70">
              * Preferência por contato via WhatsApp (não atendo ligações convencionais devido ao grande volume de spam).
            </p>
            
            <div className="flex flex-wrap justify-center items-center gap-4">
              <a href="https://wa.me/5583986583508" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 bg-white text-black px-6 py-3 rounded-xl font-bold transition-all hover:bg-blue-50">
                <MessageCircle size={20} />
                WhatsApp
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </a>
              <div className="flex gap-4">
                <a href="https://www.linkedin.com/in/nereu-vieira-jr-b8680538a/" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-14 h-14 rounded-xl glass glass-hover text-gray-400 hover:text-blue-400" aria-label="LinkedIn">
                  <svg viewBox="0 0 24 24" width={24} height={24} fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
                </a>
                <a href="https://github.com/nereuvjr-br" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-14 h-14 rounded-xl glass glass-hover text-gray-400 hover:text-white" aria-label="GitHub">
                  <svg viewBox="0 0 24 24" width={24} height={24} fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>
                </a>
              </div>
              <button 
                onClick={() => window.print()} 
                className="flex items-center gap-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 px-6 py-3 rounded-xl font-bold transition-all border border-blue-500/20 group"
              >
                <Download size={20} className="group-hover:translate-y-0.5 transition-transform" />
                Baixar PDF
              </button>
            </div>

            <div className="mt-16 animate-bounce opacity-50 flex flex-col items-center gap-2">
              <span className="text-[10px] uppercase tracking-widest font-bold text-blue-500/50">Explorar</span>
              <div className="w-px h-12 bg-gradient-to-b from-blue-500/50 to-transparent"></div>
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
              <strong className="text-white font-semibold">Especialista em TI</strong> e Graduando em IA com 10+ anos de experiência na intersecção entre <strong className="text-white font-semibold">infraestrutura robusta</strong> e automação inteligente. Expert em transformar processos manuais lentos em <strong className="text-blue-400 font-semibold">fluxos digitais escaláveis</strong> utilizando Vibe Coding e IA. Sólido conhecimento em modelagem de dados, segurança perimetral e implementação de soluções de alta disponibilidade em ambientes críticos.
            </p>
          </section>

          {/* Projetos em Destaque */}
          <section className="animate-reveal stagger-2">
            <div className="flex items-center gap-3 mb-8">
              <span className="w-8 h-px bg-blue-500/50"></span>
              <h2 className="text-fluid-h2 font-bold text-white">Projetos em Destaque</h2>
            </div>
            
            <div className="space-y-8">
              <div className="glass border-2 border-blue-500/20 rounded-3xl p-8 md:p-12 relative overflow-hidden group hover:border-blue-500/40 transition-all">
                <div className="relative z-10">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                    <div>
                      <h3 className="text-3xl font-black text-white mb-2 flex items-center gap-3">
                        <span className="text-blue-500">✦</span> Guia do São João
                      </h3>
                      <div className="flex flex-wrap items-center gap-3 text-blue-400 font-semibold mb-1">
                        <span>Vibe Coding com IA</span>
                        <a href="https://guiadosaojoao.com.br" target="_blank" rel="noopener noreferrer" className="text-sm bg-blue-500/10 hover:bg-blue-500/20 px-3 py-1 rounded-full border border-blue-500/20 transition-all">guiadosaojoao.com.br</a>
                      </div>
                      <p className="text-gray-500 text-sm font-medium">Bureau de Inteligência Cultural · Copa do Mundo 2026</p>
                    </div>
                  </div>
                  <p className="text-white text-lg font-medium mb-8 leading-relaxed">Plataforma editorial de curadoria do Maior São João do Mundo — Campina Grande, PB</p>
                  <div className="grid md:grid-cols-2 gap-6">
                    <ul className="space-y-4">
                      <ProjectHighlight text="Geointeligência em tempo real: transformação de dados complexos em informação visual interativa." />
                      <ProjectHighlight text="Auditoria de Impacto Cultural: modelo matemático próprio para análise de dados e métricas." />
                    </ul>
                    <ul className="space-y-4">
                      <ProjectHighlight text="Desenvolvimento full-stack com Vibe Coding focando em experiência e UX 'Luxury Nordestina'." />
                      <ProjectHighlight text="Integração logística e operacional independente." />
                    </ul>
                  </div>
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
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <SkillCard icon={<Server size={22} />} title="Engenharia de Dados & SQL" items={["Python", "SQL", "ETL"]} description="Modelagem de dados relacionais, consultas complexas em SQL, integração com BigQuery e automação com Python." />
              <SkillCard icon={<Brain size={22} />} title="Machine Learning" items={["Python", "Modelos", "NLP"]} description="Uso de Python para desenvolvimento de modelos preditivos, processamento de linguagem natural e rotulação de datasets." />
              <SkillCard icon={<Bot size={22} />} title="Agentes & LLMs" items={["OpenAI", "Gemini", "Pipelines"]} description="Implementação de pipelines cognitivos e agentes de IA para orquestração de fluxos de negócio." />
              <SkillCard icon={<Wrench size={22} />} title="Low-Code/No-Code" items={["Make", "Apps Script", "n8n"]} description="Experiência em automação de fluxos com Make (Integromat), Google Apps Script e n8n." />
              <SkillCard icon={<Code size={22} />} title="Visualização de Dados" items={["Dashboards", "Vibe Coding", "Tempo Real"]} description="Criação de dashboards dinâmicos do zero com Vibe Coding integrados a bases de dados em tempo real." />
              <SkillCard icon={<Star size={22} />} title="Gestão de Processos" items={["Mapeamento", "Melhorias Sistêmicas"]} description="Mapeamento de fluxos operacionais, identificação de gargalos e implementação de melhorias sistêmicas." />
              <SkillCard icon={<Shield size={22} />} title="Stack de IA (Generativa)" items={["Prompt Eng.", "APIs LLM", "Vibe Coding"]} description='Engenharia de Prompt, integração de APIs de LLMs em fluxos de trabalho e desenvolvimento com "Vibe Coding".' />
              <SkillCard icon={<Cloud size={22} />} title="Cloud & MLOps" items={["Deploy", "Nuvem", "Pipelines"]} description="Implantação contínua de aplicações baseadas em Inteligência Artificial em ambientes de nuvem." />
              <SkillCard icon={<Server size={22} />} title="Infraestrutura e Redes" items={["Proxmox", "Cloud", "VPNs"]} description="Virtualização, nuvem, segurança perimetral (pfSense) e Disaster Recovery avançado." />
            </div>
          </section>

          {/* Experiência */}
          <section className="animate-reveal stagger-4">
            <h2 className="text-fluid-h2 font-bold text-white mb-8 flex items-center gap-3">
              <span className="w-8 h-px bg-blue-500/50"></span>
              Experiência Profissional
            </h2>
            <div className="space-y-10">
              <ExperienceCard 
                company="NJR Tech" 
                role="Consultor de TI Sênior / Suporte N3" 
                period="Jan/2015 – Presente" 
                items={[
                  "Otimização de Processos: Implementação de soluções Open Source (Rocket.Chat, Novo SGA) resultando na padronização do atendimento ao cliente e redução de X% no tempo de resposta.",
                  "Integração de Sistemas: Desenvolvimento de conectores via API para unificar dados de infraestrutura e facilitar a tomada de decisão gerencial.",
                  "Case Cartório Koerner: Modernização tecnológica com foco em zero downtime, garantindo a continuidade de processos legais críticos e conformidade com Provimento 213 CNJ.",
                  "Gestão completa de redes, servidores e segurança 24/7.",
                  "Redundância Starlink + Fibra e VPNs seguras (WireGuard).",
                  "Vibe Coding: Automações web e ferramentas potencializadas por IA."
                ]} 
              />
              <ExperienceCard 
                company="DF Assistência Técnica LTDA" 
                role="Analista / Técnico de Informática" 
                period="Jan/2020 – Mai/2023" 
                items={[
                  "Suporte avançado N2/N3 em ambientes críticos.",
                  "Gestão de chamados com SLA e continuidade operacional.",
                  "Planejamento e controle de materiais técnicos de campo."
                ]} 
              />
              <ExperienceCard 
                company="Personnaliser Colchões" 
                role="Técnico de TI" 
                period="Set/2015 – Set/2019" 
                items={[
                  "Gestão integral da infraestrutura industrial por 4 anos.",
                  "Suporte administrativo/produtivo e manutenção de rede local.",
                  "Garantia de disponibilidade contínua dos sistemas de produção."
                ]} 
              />
            </div>
          </section>

          {/* Formação & Idiomas */}
          <section className="animate-reveal stagger-5 grid md:grid-cols-2 gap-8 text-white">
            <div className="glass rounded-2xl p-8">
              <h3 className="font-bold text-2xl mb-4">Formação Acadêmica</h3>
              <p className="font-bold text-lg">Inteligência Artificial (UNIFACISA)</p>
              <p className="text-blue-400 font-semibold mb-4">Graduação em curso</p>
              
              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest mb-1">Módulos Concluídos</p>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    Modelagem de Soluções com IA, Aplicações Baseadas em IA na Nuvem, Programação Estruturada e Ciência de Dados Básica.
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-blue-400/80 uppercase font-bold tracking-widest mb-1">Cursando Atualmente (2026.2)</p>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    Machine Learning (Aprendizado de Máquina), Construção e Rotulação de Datasets e Ciência de Dados Avançada.
                  </p>
                </div>
              </div>
              
              <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-xl relative overflow-hidden group">
                <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <p className="text-xs text-blue-300 font-bold uppercase tracking-wider mb-1 flex items-center gap-2 relative z-10">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                  </span>
                  Competência Adicional (2026.3)
                </p>
                <p className="text-sm text-gray-200 font-medium relative z-10">Criação e Modelagem de Banco de Dados Relacionais.</p>
              </div>
            </div>
            <div className="glass rounded-2xl p-8">
              <h3 className="font-bold text-2xl mb-4">Idiomas</h3>
              <div className="flex justify-between items-center mb-2"><span>Português</span><span className="text-blue-400 font-bold text-sm">Nativo</span></div>
              <div className="flex justify-between items-center"><span>Inglês</span><span className="text-blue-400 font-bold text-sm">Técnico (leitura)</span></div>
            </div>
          </section>

          {/* Diferenciais */}
          <section className="animate-reveal stagger-5">
            <h2 className="text-fluid-h2 font-bold text-white mb-8 flex items-center gap-3">
              <span className="w-8 h-px bg-blue-500/50"></span>
              Diferenciais
            </h2>
            <div className="grid md:grid-cols-5 gap-4">
              <DifferentialCard title="10+ anos" description="Experiência sólida" />
              <DifferentialCard title="24/7" description="Alta disponibilidade" />
              <DifferentialCard title="Open Source" description="Foco Estratégico" />
              <DifferentialCard title="Vibe Coding" description="Agilidade com IA" />
              <DifferentialCard title="Críticos" description="Ambientes" />
            </div>
          </section>
        </div>

        <footer className="text-center py-16 text-gray-600 text-sm border-t border-white/5 relative z-10">
          <div className="flex flex-col items-center gap-6">
            <div className="flex flex-col items-center group cursor-pointer">
              <div className="p-3 bg-white/5 rounded-2xl border border-white/10 group-hover:border-blue-500/30 transition-all mb-3 relative overflow-hidden">
                <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <img 
                  src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://www.nereujr.com.br&color=3b82f6&bgcolor=000" 
                  alt="QR Code Nereu Jr" 
                  className="w-20 h-20 opacity-80 group-hover:opacity-100 transition-opacity relative z-10"
                />
              </div>
              <p className="text-[10px] uppercase tracking-[0.2em] font-black text-blue-500/50 group-hover:text-blue-400 transition-colors">Visite meu Portfólio</p>
            </div>
            <p>© {new Date().getFullYear()} Nereu Vieira Jr</p>
          </div>
        </footer>
      </div>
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
    <div className="glass glass-hover rounded-2xl p-6 text-center border border-white/5 hover:border-blue-500/30 transition-all flex flex-col items-center group relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <h3 className="text-white font-bold text-lg mb-2 group-hover:text-blue-400 transition-colors uppercase tracking-tight">{title}</h3>
      <p className="text-gray-500 text-xs font-medium uppercase tracking-widest">{description}</p>
    </div>
  );
}

