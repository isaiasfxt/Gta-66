import { motion } from "motion/react";
import { BookOpen, TrendingUp, Film, DollarSign, Rocket, ShieldCheck } from "lucide-react";

interface WhatYouGetProps {
  onCtaClick: () => void;
}

export default function WhatYouGet({ onCtaClick }: WhatYouGetProps) {
  const materials = [
    {
      title: "📘 E-book Completo (Guia Definitivo)",
      desc: "Um material didático denso, ricamente ilustrado, com explicações práticas de fácil digestão, projetado para guiá-lo no universo do GTA 6 de forma cirúrgica.",
      icon: BookOpen,
      color: "border-blue-500/20 shadow-blue-500/5",
    },
    {
      title: "📈 Método Passo a Passo (Do Zero ao Avançado)",
      desc: "Nosso framework testado e aprovado. Da criação segura da sua conta à otimização de perfil, pesquisa inteligente de conteúdo e publicação diária.",
      icon: TrendingUp,
      color: "border-emerald-500/20 shadow-emerald-500/5",
    },
    {
      title: "🎥 Estratégias Para Vídeos Curtos Virais",
      desc: "Roteiros pré-prontos que prendem a retenção por mais de 50 segundos. Truques visuais de edição acelerada no celular para bombar no TikTok e Instagram.",
      icon: Film,
      color: "border-pink-500/20 shadow-pink-500/5",
    },
    {
      title: "💰 Técnicas de Monetização de Elite",
      desc: "Como plugar múltiplos canais de ganhos em dólar e em real no mesmo vídeo, multiplicando seus recebimentos e protegendo sua renda.",
      icon: DollarSign,
      color: "border-amber-500/20 shadow-amber-500/5",
    },
    {
      title: "🚀 Atualizações Sobre Oportunidades",
      desc: "Acesso a novas estratégias à medida que a Rockstar Games lança novos trailers, novidades e o lançamento oficial do game do século.",
      icon: Rocket,
      color: "border-purple-500/20 shadow-purple-500/5",
    },
  ];

  return (
    <section className="relative py-20 bg-gradient-to-t from-black via-gta-dark-bg/60 to-gta-dark-bg overflow-hidden" id="what-you-get-section">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-gta-neon-pink/30 to-transparent" />
      
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold text-gta-neon-pink uppercase tracking-widest bg-gta-neon-pink/10 px-3 py-1.5 rounded-full"
          >
            Conteúdo Exclusivo
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-black text-3xl md:text-5xl uppercase tracking-tight text-white mt-4"
          >
            O Que Você Vai{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gta-neon-pink to-gta-purple">
              Receber?
            </span>
          </motion.h2>
          <p className="text-white/60 font-sans max-w-xl mx-auto mt-4 text-sm md:text-base">
            O material digital mais completo do mercado sobre o ecossistema de conteúdo de GTA 6, estruturado de forma cirúrgica para gerar receita rápida.
          </p>
        </div>

        {/* Deliverables Cards Stack */}
        <div className="space-y-6">
          {materials.map((material, index) => {
            const Icon = material.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className={`relative overflow-hidden rounded-2xl border bg-gta-dark-card/40 p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center gap-6 shadow-xl hover:bg-gta-dark-card/70 hover:border-gta-neon-pink/30 transition-all duration-300 ${material.color}`}
                id={`get-card-${index}`}
              >
                {/* Visual ID bar */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-gta-neon-pink to-gta-purple" />

                {/* Left Side Icon */}
                <div className="p-4 rounded-xl bg-white/5 text-gta-neon-pink shrink-0">
                  <Icon className="h-7 w-7" />
                </div>

                {/* Center Content */}
                <div className="flex-1 space-y-2">
                  <h3 className="font-display font-black text-lg md:text-xl text-white tracking-wide uppercase">
                    {material.title}
                  </h3>
                  <p className="text-white/70 font-sans text-sm md:text-base leading-relaxed">
                    {material.desc}
                  </p>
                </div>

                {/* Right Side Status */}
                <div className="shrink-0 flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Incluso</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Banner inside Deliverables */}
        <div className="mt-16 bg-gradient-to-r from-gta-dark-card to-black rounded-3xl border border-white/5 p-8 md:p-12 text-center relative overflow-hidden shadow-2xl neon-glow-pink">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gta-neon-pink/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-gta-purple/10 rounded-full blur-3xl pointer-events-none" />

          <span className="text-[10px] font-bold text-gta-neon-pink uppercase tracking-widest bg-gta-neon-pink/10 px-2.5 py-1 rounded-full mb-4 inline-block">
            Acesso Instantâneo e Vitalício
          </span>
          <h3 className="font-display font-black text-2xl md:text-3xl text-white uppercase tracking-tight mb-4">
            Transforme o Hype do Século em Sua Própria Fonte de Renda!
          </h3>
          <p className="text-white/60 font-sans text-sm max-w-xl mx-auto mb-8">
            Adquira o e-book hoje e receba todas as atualizações futuras gratuitamente em sua área de membros de forma vitalícia.
          </p>

          <button
            onClick={onCtaClick}
            className="cursor-pointer inline-flex items-center gap-3 px-8 py-4.5 rounded-xl bg-gradient-to-r from-gta-neon-pink via-purple-600 to-gta-purple font-display font-black text-sm uppercase tracking-wider text-white shadow-lg neon-glow-pink hover:opacity-95 transition-all"
            id="deliverable-cta-btn"
          >
            QUERO MEU ACESSO AGORA
          </button>
        </div>
      </div>
    </section>
  );
}
