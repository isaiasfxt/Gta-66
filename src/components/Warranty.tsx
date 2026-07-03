import { motion } from "motion/react";
import { ShieldCheck, Calendar, RefreshCw, BadgePercent } from "lucide-react";

export default function Warranty() {
  return (
    <section className="relative py-20 bg-gta-dark-bg overflow-hidden" id="warranty-section">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-gta-purple/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-4xl mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl border border-white/5 bg-gta-dark-card/40 p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 md:gap-12"
          id="warranty-box"
        >
          {/* Left Side: Warranty Badge */}
          <div className="shrink-0 relative flex items-center justify-center">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-tr from-gta-neon-pink to-gta-purple opacity-20 absolute blur-xl pointer-events-none" />
            <div className="w-28 h-28 md:w-36 md:h-36 rounded-full border-2 border-dashed border-gta-neon-pink/40 flex flex-col items-center justify-center bg-black/60 shadow-xl relative z-10">
              <ShieldCheck className="h-10 w-10 md:h-14 md:w-14 text-gta-neon-pink mb-1" />
              <span className="font-display font-black text-xs md:text-sm text-white uppercase tracking-wider">GARANTIA</span>
              <span className="font-display font-black text-lg md:text-xl text-gta-neon-pink -mt-1">7 DIAS</span>
            </div>
          </div>

          {/* Right Side: Guarantee copy */}
          <div className="flex-1 text-center md:text-left space-y-4">
            <span className="text-xs font-bold text-gta-neon-pink uppercase tracking-widest bg-gta-neon-pink/10 px-2.5 py-1 rounded-full">
              Risco Zero Absoluto
            </span>
            <h3 className="font-display font-black text-2xl md:text-3xl text-white uppercase tracking-tight leading-tight">
              Garantia de Satisfação Incondicional
            </h3>
            <p className="text-white/80 font-sans text-sm md:text-base leading-relaxed">
              Você não está fazendo uma compra comum. Está investindo em conhecimento para aproveitar uma das maiores oportunidades do GTA 6.
            </p>
            <p className="text-white/50 font-sans text-xs md:text-sm leading-relaxed">
              Se em até 7 dias você entender que o conteúdo não é para você, bastará nos enviar um único e-mail ou mensagem no WhatsApp e devolveremos 100% do seu dinheiro de forma imediata. Sem burocracia, sem perguntas, preto no branco.
            </p>

            {/* Micro badges */}
            <div className="flex flex-wrap gap-4 pt-4 justify-center md:justify-start text-xs text-white/60">
              <div className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-gta-neon-pink" />
                <span>7 Dias de Avaliação</span>
              </div>
              <div className="flex items-center gap-1.5">
                <RefreshCw className="h-4 w-4 text-gta-neon-pink" />
                <span>Reembolso Integral</span>
              </div>
              <div className="flex items-center gap-1.5">
                <BadgePercent className="h-4 w-4 text-gta-neon-pink" />
                <span>Sem Taxas de Cancelamento</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
