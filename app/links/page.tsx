import { FileText, MessageCircle, MapPin, Download, ShoppingBag } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { profile } from "../data";

export const metadata: Metadata = {
  title: "Links | Nereu Vieira Jr.",
  description: "Todos os links e redes sociais de Nereu Vieira Jr.",
  alternates: { canonical: "/links" },
  openGraph: { url: "/links", title: "Links | Nereu Vieira Jr.", description: "Contato, currículo e projetos de Nereu Vieira Jr." },
};

export default function LinksPage() {
  const links = [
    {
      title: "Salvar Contato",
      url: "/nereu-vieira-jr.vcf",
      icon: <Download size={24} />,
      description: "Baixe meus dados de contato (vCard)",
      primary: true,
      download: true,
    },
    {
      title: "Currículo",
      url: "/",
      icon: <FileText size={24} />,
      description: "Acesse o currículo profissional completo",
      primary: false,
    },
    {
      title: "Projeto LinkVitrini",
      url: "/projetos/linkvitrini",
      icon: <ShoppingBag size={24} />,
      description: "Arquitetura e desenvolvimento da plataforma SaaS",
      primary: true,
    },
    {
      title: "WhatsApp",
      url: profile.whatsapp,
      icon: <MessageCircle size={24} />,
      description: "Fale comigo direto pelo WhatsApp",
      primary: false,
    },
    {
      title: "LinkedIn",
      url: profile.linkedin,
      icon: <svg viewBox="0 0 24 24" width={24} height={24} fill="currentColor"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>,
      description: "Conecte-se comigo profissionalmente",
      primary: false,
    },
    {
      title: "GitHub",
      url: profile.github,
      icon: <svg viewBox="0 0 24 24" width={24} height={24} fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>,
      description: "Explore meus códigos e contribuições",
      primary: false,
    },
  ];

  return (
    <main className="min-h-screen relative flex flex-col items-center justify-center p-6 selection:bg-blue-500/30">
      {/* Background Layer */}
      <div className="mesh-bg" aria-hidden="true" />

      <div className="w-full max-w-md mx-auto z-10 animate-reveal flex flex-col items-center">
        {/* Profile Section */}
        <div className="mb-10 text-center flex flex-col items-center">
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-blue-500 to-cyan-400 p-1 mb-4 relative">
            <div className="w-full h-full rounded-full bg-black flex items-center justify-center overflow-hidden">
              <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">NJ</span>
            </div>
          </div>
          
          <h1 className="text-2xl font-black text-white mb-1 uppercase tracking-tight">Nereu Vieira Jr.</h1>
          <p className="text-blue-400 font-medium text-sm mb-4">Suporte N3 & Desenvolvedor de Soluções</p>

          <div className="flex flex-col items-center gap-0.5 text-gray-400 text-sm">
            <p className="flex items-center gap-1.5"><MapPin size={14} className="text-blue-500" /> Campina Grande, PB</p>
            <a href="mailto:contato@nereujr.com.br" className="flex items-center gap-1.5 hover:text-white transition-colors"><FileText size={14} className="text-blue-500" /> contato@nereujr.com.br</a>
            <a href="tel:+5583986583508" className="flex items-center gap-1.5 hover:text-white transition-colors"><MessageCircle size={14} className="text-blue-500" /> (83) 98658-3508</a>
          </div>
        </div>

        {/* Links List */}
        <div className="w-full space-y-4">
          {links.map((link, index) => (
            <Link 
              key={index}
              href={link.url}
              target={link.url.startsWith("http") ? "_blank" : "_self"}
              rel={link.url.startsWith("http") ? "noopener noreferrer" : ""}
              download={link.download}
              className={`
                group flex items-center p-4 rounded-2xl transition-all duration-300
                ${link.primary 
                  ? 'bg-blue-500/10 border-blue-500/30 hover:bg-blue-500/20 hover:border-blue-500/50 border-2' 
                  : 'glass glass-hover border-white/5 hover:border-blue-500/30 border'}
              `}
              style={{ animationDelay: `${(index + 1) * 100}ms` }}
            >
              <div className={`
                flex items-center justify-center w-12 h-12 rounded-xl mr-4
                ${link.primary ? 'bg-blue-500 text-black' : 'bg-white/5 text-gray-400 group-hover:text-blue-400 group-hover:bg-blue-500/10'}
                transition-all duration-300
              `}>
                {link.icon}
              </div>
              
              <div className="flex-1">
                <h2 className={`font-bold text-lg mb-0.5 ${link.primary ? 'text-white' : 'text-gray-200 group-hover:text-white'} transition-colors`}>
                  {link.title}
                </h2>
                <p className="text-xs text-gray-500 line-clamp-1">{link.description}</p>
              </div>

              <div className="text-gray-600 group-hover:text-blue-500 group-hover:translate-x-1 transition-all">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Image
            src="/qr-links-blue.png"
            width={150}
            height={150}
            alt="QR Code" 
            className="w-16 h-16 mx-auto opacity-50 hover:opacity-100 transition-opacity rounded-xl border border-white/10"
          />
        </div>
      </div>
    </main>
  );
}
