import { motion } from "motion/react";
import { Video, Eye, DollarSign, Globe, Gamepad2, CheckCircle } from "lucide-react";

interface BenefitsProps {
  onCtaClick: () => void;
}

export default function Benefits({ onCtaClick }: BenefitsProps) {
  const learningPoints = [
    {
      title: "Como criar vídeos virais sobre GTA 6",
      desc: "Domine os ganchos mentais de atenção extrema, roteiros dinâmicos e técnicas de edição rápida que forçam o algoritmo a recomendar seus vídeos.",
      icon: Video,
      color: "from-gta-neon-pink to-pink-500",
    },
    {
      title: "Como atrair milhares de visualizações",
      desc: "Entenda os melhores horários, hashtags estratégicas e SEO de vídeo para posicionar seu conteúdo no topo do TikTok, Instagram Reels e YouTube Shorts.",
      icon: Eye,
      color: "from-fuchsia-500 to-gta-purple",
    },
    {
      title: "Como monetizar seu conteúdo",
      desc: "Aprenda múltiplos funis de monetização além do ad revenue: marketing de afiliados, parcerias exclusivas e venda direta de infoprodutos.",
      icon: DollarSign,
      color: "from-emerald-400 to-teal-500",
    },
    {
      title: "Como receber em dólar",
      desc: "Configure sua conta internacional passo a passo para receber os pagamentos direto dos Estados Unidos e Europa e multiplique seus ganhos por 5.",
      icon: Globe,
      color: "from-blue-400 to-indigo-500",
    },
    {
      title: "Como aproveitar o maior lançamento dos games",
      desc: "Surfe na maior onda de hype do século. GTA 6 será o produto de entretenimento mais vendido da história; saiba como lucrar antes de todo mundo.",
      icon: Gamepad2,
      color: "from-amber-400 to-orange-500",
    },
  ];

  return (
    <section className="relative py-20 bg-gradient-to-b from-gta-dark-bg to-black/90 overflow-hidden" id="benefits-section">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full bg-gta-neon-pink/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 rounded-full bg-gta-purple/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold text-gta-neon-pink uppercase tracking-widest bg-gta-neon-pink/10 px-3 py-1.5 rounded-full"
          >
            Sua Grade de Sucesso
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
              Aprender
            </span>
          </motion.h2>
          <p className="text-white/60 font-sans max-w-xl mx-auto mt-4 text-sm md:text-base">
            O passo a passo estratégico desenhado detalhadamente para transformar o jogo mais aguardado do planeta em sua máquina de impressão de dólares.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {learningPoints.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="group relative flex flex-col justify-between h-full p-6 md:p-8 rounded-2xl border border-white/5 bg-gta-dark-card hover:border-gta-neon-pink/40 hover:bg-gta-dark-card/90 transition-all shadow-xl"
                id={`benefit-card-${index}`}
              >
                {/* Glow border on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gta-neon-pink/20 to-gta-purple/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                <div>
                  {/* Icon Box with Gradient Background */}
                  <div className={`inline-flex p-3.5 rounded-xl bg-gradient-to-br ${item.color} text-white shadow-lg mb-6`}>
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="font-display font-bold text-xl text-white mb-3 group-hover:text-gta-neon-pink transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-white/60 font-sans text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="flex items-center gap-2 mt-6 text-xs text-gta-neon-pink font-bold uppercase tracking-wider">
                  <CheckCircle className="h-4 w-4 shrink-0 text-gta-neon-pink" />
                  <span>Método Comprovado</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Dynamic call to action below grid */}
        <div className="text-center mt-16">
          <button
            onClick={onCtaClick}
            className="cursor-pointer font-display font-extrabold text-sm text-gta-neon-pink tracking-widest uppercase hover:text-white transition-colors duration-200 inline-flex items-center gap-2 group"
          >
            Quero ter acesso a tudo isso imediatamente
            <span className="group-hover:translate-x-1.5 transition-transform">➔</span>
          </button>
        </div>
      </div>
    </section>
  );
}
