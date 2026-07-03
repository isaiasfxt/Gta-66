import { motion } from "motion/react";
import { Sparkles, Gamepad2, TrendingUp, CheckCircle } from "lucide-react";

interface CallToActionProps {
  onCtaClick: () => void;
}

export default function CallToAction({ onCtaClick }: CallToActionProps) {
  return (
    <section className="relative py-24 bg-gradient-to-t from-black to-gta-dark-bg overflow-hidden text-center" id="final-cta-section">
      {/* Visual background lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gta-purple/30 to-transparent" />
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 rounded-full bg-gta-neon-pink/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-80 h-80 rounded-full bg-gta-purple/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 md:px-6">
        <div className="space-y-8">
          {/* Gaming Icon Badge */}
          <div className="inline-flex p-3 rounded-2xl bg-white/5 border border-white/10 text-gta-neon-pink shadow-lg">
            <Gamepad2 className="h-8 w-8 animate-pulse" />
          </div>

          {/* Heading */}
          <h2 className="font-display font-black text-4xl md:text-6xl uppercase tracking-tight text-white leading-tight">
            O GTA 6 Vai Movimentar{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gta-neon-pink to-gta-purple text-shadow-pink">
              Milhões de Pessoas
            </span>
          </h2>

          {/* Subheading */}
          <p className="text-base sm:text-lg md:text-xl text-white/80 font-sans max-w-2xl mx-auto leading-relaxed">
            Enquanto muitos apenas jogam, você pode aprender a transformar esse interesse em renda.
          </p>

          <p className="text-sm text-white/50 max-w-lg mx-auto">
            Não seja apenas mais um consumidor no lançamento histórico do século. Esteja no grupo dos pioneiros que vão gerar faturamento.
          </p>

          {/* Giant Interactive Button */}
          <div className="pt-6">
            <button
              onClick={onCtaClick}
              className="group cursor-pointer relative inline-flex items-center justify-center gap-4 px-10 py-6 rounded-2xl bg-gradient-to-r from-gta-neon-pink via-purple-600 to-gta-purple font-display font-black text-xl md:text-2xl uppercase tracking-wider text-white transition-all duration-300 transform hover:scale-[1.04] active:scale-[0.98] neon-glow-pink hover:neon-glow-purple"
              id="final-giant-cta-btn"
            >
              <span className="absolute inset-0 w-full h-full rounded-2xl bg-gradient-to-r from-gta-neon-pink to-gta-purple opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <span className="relative z-10 flex items-center gap-3">
                <Sparkles className="h-6 w-6 text-white" />
                SIM! QUERO COMEÇAR AGORA
              </span>
            </button>
          </div>

          {/* Additional small micro-trust features */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-white/40 pt-4">
            <div className="flex items-center gap-1">
              <CheckCircle className="h-4 w-4 text-gta-neon-pink" />
              <span>Acesso imediato no e-mail</span>
            </div>
            <div className="flex items-center gap-1">
              <CheckCircle className="h-4 w-4 text-gta-neon-pink" />
              <span>Atualizações inclusas</span>
            </div>
            <div className="flex items-center gap-1">
              <CheckCircle className="h-4 w-4 text-gta-neon-pink" />
              <span>Garantia risco zero</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
