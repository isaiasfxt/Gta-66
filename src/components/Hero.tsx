import { motion } from "motion/react";
import { Star, Flame, ArrowRight, ShieldCheck, PlayCircle } from "lucide-react";

interface HeroProps {
  onCtaClick: () => void;
}

export default function Hero({ onCtaClick }: HeroProps) {
  // Use the exact path returned by the image-generation tool
  const bannerPath = "/src/assets/images/gta6_hero_banner_1783115921749.jpg";

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-16 md:py-24" id="hero-section">
      {/* Background Image with Dark Vignette/Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={bannerPath}
          alt="GTA 6 Hero Background"
          className="w-full h-full object-cover scale-105 filter blur-[1px] md:blur-0"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gta-dark-bg via-gta-dark-bg/85 to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-gta-dark-bg/90 via-transparent to-gta-dark-bg/90" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 md:px-6 text-center">
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/70 border border-gta-neon-pink/40 text-gta-neon-pink text-xs font-bold uppercase tracking-widest mb-6 shadow-lg neon-glow-pink"
          id="hero-badge"
        >
          <Flame className="h-4 w-4 animate-bounce text-gta-neon-pink" />
          <span>🔥 MÉTODO ATUALIZADO PARA O LANÇAMENTO DO GTA 6</span>
        </motion.div>

        {/* Heading / Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight text-white leading-tight uppercase mb-6"
          id="hero-title"
        >
          Descubra Como{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gta-neon-pink via-fuchsia-500 to-gta-purple text-shadow-pink">
            Ganhar Dinheiro
          </span>{" "}
          Com GTA 6 Criando Vídeos Curtos e Recebendo em{" "}
          <span className="text-emerald-400 font-extrabold text-shadow-purple">Dólar</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="text-base sm:text-lg md:text-xl text-white/80 font-sans max-w-3xl mx-auto leading-relaxed mb-10"
          id="hero-subtitle"
        >
          Aprenda o método que está ajudando pessoas comuns a transformar o hype do GTA 6 em uma fonte de renda criando vídeos curtos que atraem milhares de visualizações.
        </motion.p>

        {/* CTA Area */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col items-center gap-4"
          id="hero-cta-area"
        >
          <button
            onClick={onCtaClick}
            className="group cursor-pointer relative inline-flex items-center justify-center gap-3 px-8 py-5 rounded-2xl bg-gradient-to-r from-gta-neon-pink via-purple-600 to-gta-purple font-display font-black text-lg md:text-xl uppercase tracking-wider text-white transition-all duration-300 transform hover:scale-[1.03] active:scale-[0.98] neon-glow-pink hover:neon-glow-purple"
            id="hero-cta-btn"
          >
            <span className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-r from-gta-neon-pink to-gta-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative z-10 flex items-center gap-3">
              QUERO GARANTIR MEU E-BOOK
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1.5 transition-transform" />
            </span>
          </button>

          {/* Social Proof Star Counter */}
          <div className="flex flex-col sm:flex-row items-center gap-2 mt-3" id="hero-social-proof">
            <div className="flex items-center gap-0.5 text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400 animate-pulse" style={{ animationDelay: `${i * 150}ms` }} />
              ))}
            </div>
            <p className="text-sm text-white/70 font-medium">
              ⭐⭐⭐⭐⭐ <span className="text-gta-neon-pink font-bold">Centenas de pessoas</span> interessadas nesse método.
            </p>
          </div>
        </motion.div>

        {/* Float Trust Badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-3xl mx-auto mt-16 pt-8 border-t border-white/5 text-white/50 text-xs text-left"
          id="hero-trust-badges"
        >
          <div className="flex items-center gap-2.5">
            <PlayCircle className="h-5 w-5 text-gta-neon-pink shrink-0" />
            <div>
              <p className="text-white/80 font-bold">Suporte Individual</p>
              <p>Tire dúvidas no WhatsApp</p>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-gta-neon-pink shrink-0" />
            <div>
              <p className="text-white/80 font-bold">Acesso Vitalício</p>
              <p>Assista e leia quando quiser</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2.5">
            <Flame className="h-5 w-5 text-gta-neon-pink shrink-0" />
            <div>
              <p className="text-white/80 font-bold">Vídeos Práticos</p>
              <p>Passo a passo detalhado</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
