import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Flame, Timer, Sparkles, ShieldCheck, Lock, CreditCard } from "lucide-react";

interface OfferProps {
  onCtaClick: () => void;
  productPrice: number;
}

export default function Offer({ onCtaClick, productPrice }: OfferProps) {
  // Real-time ticking countdown state (e.g., 14 minutes, 59 seconds)
  const [timeLeft, setTimeLeft] = useState(14 * 60 + 59);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          return 14 * 60 + 59; // Loop back for urgency simulation
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return {
      minutes: mins < 10 ? `0${mins}` : `${mins}`,
      seconds: secs < 10 ? `0${secs}` : `${secs}`,
    };
  };

  const { minutes, seconds } = formatTime(timeLeft);

  return (
    <section className="relative py-24 bg-gradient-to-b from-black to-gta-dark-bg overflow-hidden" id="offer-section">
      {/* Dynamic Background Glowing Circles */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-gta-neon-pink/15 to-gta-purple/15 blur-[120px] pointer-events-none animate-pulse" />

      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gta-neon-pink/10 border border-gta-neon-pink/30 text-gta-neon-pink text-xs font-bold uppercase tracking-widest mb-6"
          >
            <Flame className="h-4 w-4 text-gta-neon-pink" />
            <span>🔥 DESCONTO POR TEMPO LIMITADO</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display font-black text-4xl md:text-6xl uppercase tracking-tight text-white"
          >
            Oferta Especial de{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gta-neon-pink to-gta-purple text-shadow-pink">
              Lançamento
            </span>
          </motion.h2>

          <p className="text-white/60 font-sans max-w-lg mx-auto mt-4 text-sm md:text-base">
            O preço original será restabelecido assim que o cronômetro abaixo zerar. Garanta sua cópia com o desconto promocional agora mesmo!
          </p>
        </div>

        {/* Big Premium Box containing prices & countdown */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl border border-white/10 bg-gradient-to-b from-gta-dark-card to-gta-dark-card/60 p-8 md:p-12 text-center shadow-2xl neon-glow-pink"
          id="pricing-box"
        >
          {/* Header Ribbon / Urgency Banner */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-gta-neon-pink to-gta-purple text-white text-xs font-black px-6 py-2.5 rounded-full shadow-lg flex items-center gap-2 uppercase tracking-wider">
            <Timer className="h-4 w-4 animate-spin-slow" />
            <span>Seu Desconto Expira Em: {minutes}:{seconds}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mt-4">
            {/* Left side: Price & Value Presentation */}
            <div className="space-y-4 md:text-left md:border-r md:border-white/5 md:pr-8">
              <span className="text-xs font-bold text-white/40 uppercase tracking-widest block">
                Valor do Conhecimento
              </span>
              <h3 className="font-display font-black text-2xl text-white uppercase leading-tight">
                Aprenda Hoje Pelo Menor Preço Possível
              </h3>
              <p className="text-sm text-white/70">
                O acesso definitivo ao método viral com atualizações vitalícias garantidas sobre o lançamento do GTA 6.
              </p>

              <div className="flex flex-wrap gap-2.5 pt-2 justify-center md:justify-start">
                <span className="text-[11px] font-semibold text-white/75 bg-white/5 px-2.5 py-1 rounded-md">Pix Seguro</span>
                <span className="text-[11px] font-semibold text-white/75 bg-white/5 px-2.5 py-1 rounded-md">Cartão de Crédito</span>
                <span className="text-[11px] font-semibold text-white/75 bg-white/5 px-2.5 py-1 rounded-md">Acesso Imediato</span>
              </div>
            </div>

            {/* Right side: Prices and checkout CTA */}
            <div className="flex flex-col items-center justify-center space-y-6">
              <div className="space-y-1">
                <span className="text-sm text-red-500 font-bold uppercase tracking-widest line-through block">
                  De: R$ 450,00
                </span>
                <span className="text-xs text-white/50 uppercase tracking-wider block">
                  Por apenas:
                </span>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-2xl font-black text-amber-400">R$</span>
                  <span className="text-6xl sm:text-7xl font-display font-black text-amber-400 tracking-tighter text-shadow-purple">
                    {productPrice.toFixed(2).replace(".", ",")}
                  </span>
                </div>
                <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest block bg-emerald-500/10 px-3 py-1 rounded-full mt-1.5 animate-pulse">
                  Economize R$ 442,01 Hoje!
                </span>
              </div>

              <button
                onClick={onCtaClick}
                className="w-full cursor-pointer group relative inline-flex items-center justify-center gap-3 px-8 py-4.5 rounded-2xl bg-gradient-to-r from-gta-neon-pink to-gta-purple font-display font-black text-base uppercase tracking-wider text-white transition-all transform hover:scale-[1.02] active:scale-[0.98] neon-glow-pink"
                id="offer-cta-btn"
              >
                <Sparkles className="h-5 w-5 text-white animate-bounce" />
                <span>QUERO APROVEITAR ESTA OFERTA</span>
              </button>

              <div className="flex items-center justify-center gap-4 text-xs text-white/40 pt-1">
                <div className="flex items-center gap-1">
                  <ShieldCheck className="h-4 w-4 text-emerald-500" />
                  <span>Compra 100% Segura</span>
                </div>
                <div className="flex items-center gap-1">
                  <Lock className="h-4 w-4 text-emerald-500" />
                  <span>Criptografia SSL</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Urgency Real-time Counter Ticker */}
        <div className="grid grid-cols-4 gap-3 max-w-sm mx-auto mt-8 text-center" id="countdown-ticker">
          <div className="bg-gta-dark-card/60 rounded-xl p-2.5 border border-white/5">
            <span className="block font-display font-black text-xl text-white">00</span>
            <span className="text-[9px] text-white/40 uppercase font-bold tracking-wider">Dias</span>
          </div>
          <div className="bg-gta-dark-card/60 rounded-xl p-2.5 border border-white/5">
            <span className="block font-display font-black text-xl text-white">00</span>
            <span className="text-[9px] text-white/40 uppercase font-bold tracking-wider">Horas</span>
          </div>
          <div className="bg-gta-dark-card/60 rounded-xl p-2.5 border border-white/5">
            <span className="block font-display font-black text-xl text-gta-neon-pink">{minutes}</span>
            <span className="text-[9px] text-white/40 uppercase font-bold tracking-wider">Minutos</span>
          </div>
          <div className="bg-gta-dark-card/60 rounded-xl p-2.5 border border-white/5">
            <span className="block font-display font-black text-xl text-gta-neon-pink animate-pulse">{seconds}</span>
            <span className="text-[9px] text-white/40 uppercase font-bold tracking-wider">Segundos</span>
          </div>
        </div>
      </div>
    </section>
  );
}
