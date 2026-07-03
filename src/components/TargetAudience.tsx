import { motion } from "motion/react";
import { Coins, Heart, Clapperboard, Compass, Laptop, CheckCircle2 } from "lucide-react";

interface TargetAudienceProps {
  onCtaClick: () => void;
}

export default function TargetAudience({ onCtaClick }: TargetAudienceProps) {
  const audiences = [
    {
      title: "Quem quer Renda Extra",
      desc: "Perfeito para quem deseja conciliar o trabalho ou estudos atuais com uma atividade lucrativa nas horas vagas, exigindo apenas de 1 a 2 horas por dia.",
      icon: Coins,
      badge: "Ganhos em Dólar",
    },
    {
      title: "Quem ama GTA 6",
      desc: "Transforme o seu entusiasmo e horas jogando/assistindo notícias em dinheiro vivo. Junte a paixão pela franquia Rockstar Games com uma estratégia lucrativa.",
      icon: Heart,
      badge: "Hype Máximo",
    },
    {
      title: "Criadores de Conteúdo",
      desc: "Aumente de forma avassaladora o engajamento e a audiência dos seus canais atuais com um conteúdo que já nasce viral no algoritmo.",
      icon: Clapperboard,
      badge: "Crescimento Rápido",
    },
    {
      title: "Iniciantes Absolutos",
      desc: "Você não precisa ter nenhuma experiência prévia em edição de vídeos ou marketing digital. O guia ensina absolutamente tudo do zero ao profissional.",
      icon: Compass,
      badge: "100% Didático",
    },
    {
      title: "Quem quer Ganhar Online",
      desc: "Conquiste sua liberdade geográfica e financeira trabalhando de qualquer lugar do mundo, precisando apenas de um celular e conexão com a internet.",
      icon: Laptop,
      badge: "Liberdade Total",
    },
  ];

  return (
    <section className="relative py-20 bg-gta-dark-bg overflow-hidden" id="target-audience-section">
      {/* Decorative Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-gta-purple/5 blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold text-gta-neon-pink uppercase tracking-widest bg-gta-neon-pink/10 px-3 py-1.5 rounded-full"
          >
            Público Ideal
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-black text-3xl md:text-5xl uppercase tracking-tight text-white mt-4"
          >
            Para Quem É Este{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gta-neon-pink to-gta-purple">
              Método?
            </span>
          </motion.h2>
          <p className="text-white/60 font-sans max-w-xl mx-auto mt-4 text-sm md:text-base">
            Se você se encaixa em qualquer uma das categorias abaixo, este é o bilhete de entrada para a sua nova fonte de receita.
          </p>
        </div>

        {/* Audience Bento Grid/Flex */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {audiences.map((audience, index) => {
            const Icon = audience.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="group relative overflow-hidden rounded-2xl border border-white/5 bg-gta-dark-card/60 p-6 md:p-8 flex flex-col justify-between h-full hover:border-gta-purple/30 hover:bg-gta-dark-card/90 transition-all duration-300"
                id={`target-card-${index}`}
              >
                {/* Visual Accent */}
                <div className="absolute top-0 right-0 h-24 w-24 bg-gradient-to-bl from-gta-purple/10 to-transparent rounded-bl-full pointer-events-none group-hover:from-gta-neon-pink/15 transition-all" />

                <div>
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-3 rounded-xl bg-white/5 text-gta-neon-pink group-hover:bg-gta-neon-pink/10 group-hover:text-white transition-all">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-[10px] font-bold text-gta-purple uppercase tracking-widest bg-gta-purple/10 px-2 py-1 rounded-md group-hover:bg-gta-neon-pink/15 group-hover:text-gta-neon-pink transition-colors">
                      {audience.badge}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-lg text-white mb-3">
                    {audience.title}
                  </h3>

                  <p className="text-white/70 font-sans text-sm leading-relaxed">
                    {audience.desc}
                  </p>
                </div>

                <div className="flex items-center gap-2 mt-6 text-emerald-400 text-xs font-semibold">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>Encaixe Perfeito</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Button below */}
        <div className="mt-16 text-center">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            onClick={onCtaClick}
            className="cursor-pointer inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-gta-neon-pink to-gta-purple font-display font-extrabold text-sm uppercase tracking-wider text-white shadow-lg neon-glow-pink hover:neon-glow-purple transition-all"
            id="target-cta-btn"
          >
            QUERO GARANTIR MINHA VAGA AGORA
          </motion.button>
        </div>
      </div>
    </section>
  );
}
