import { motion } from "motion/react";
import { Star, ShieldCheck } from "lucide-react";

export default function Testimonials() {
  const reviews = [
    {
      name: "Felipe Souza",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150",
      role: "Criou canal do zero",
      rating: 5,
      comment: "Eu estava cético no começo, mas o hype do GTA 6 é absurdo. Segui as instruções do e-book para criar um perfil de cortes e curiosidades sobre o jogo. Em apenas 2 semanas, um dos meus vídeos bateu 450 mil visualizações e já comecei a faturar em dólar através do programa de criadores. O método de roteiro funciona de verdade!",
      date: "Há 3 dias",
    },
    {
      name: "Amanda Linhares",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150",
      role: "Estudante universitária",
      rating: 5,
      comment: "O melhor do método é que não precisa aparecer. Eu edito tudo pelo celular usando os roteiros prontos que o livro disponibiliza. Na primeira semana fazendo de forma consistente, consegui monetizar meu TikTok. Já caiu meu primeiro pagamento em dólar na conta digital! Pagou o investimento em um único dia.",
      date: "Há 1 semana",
    },
    {
      name: "Guilherme Martins",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150",
      role: "Designer & Gamer",
      rating: 5,
      comment: "Excelente material. A organização e o passo a passo são perfeitos para quem não sabe nada de marketing. A parte que ensina a configurar a conta para receber os pagamentos internacionais é extremamente detalhada e fácil. Já fiz outros cursos caros de internet, mas esse e-book de R$ 7,99 entregou 10 vezes mais valor de forma objetiva.",
      date: "Há 5 dias",
    },
    {
      name: "Beatriz Mendes",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150",
      role: "Criadora de Conteúdo",
      rating: 5,
      comment: "Eu já criava vídeos de games, mas minhas visualizações eram baixas. Quando apliquei as técnicas de retenção e gancho para GTA 6 mostradas no e-book, meu canal explodiu. Consegui parcerias com marcas locais e o engajamento está altíssimo. Recomendo para todo criador de conteúdo que queira surfar essa onda.",
      date: "Há 2 dias",
    },
    {
      name: "Thiago Rocha",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150&h=150",
      role: "Autônomo",
      rating: 5,
      comment: "Comprei pelo preço baixo apenas para ver, e me surpreendi com a qualidade. A estratégia de postagens é muito simples e prática. Postei 4 vídeos seguindo o passo a passo e o terceiro viralizou com 120k views. O suporte deles pelo WhatsApp também é fantástico e responde super rápido. Vale cada centavo!",
      date: "Há 4 dias",
    },
  ];

  return (
    <section className="relative py-20 bg-gta-dark-bg overflow-hidden" id="testimonials-section">
      {/* Decorative BG element */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-80 h-80 rounded-full bg-gta-neon-pink/5 blur-[100px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-bold text-gta-neon-pink uppercase tracking-widest bg-gta-neon-pink/10 px-3 py-1.5 rounded-full"
          >
            Prova Social Ativa
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-black text-3xl md:text-5xl uppercase tracking-tight text-white mt-4"
          >
            Quem Aplica,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gta-neon-pink to-gta-purple">
              Recomenda
            </span>
          </motion.h2>
          <p className="text-white/60 font-sans max-w-xl mx-auto mt-4 text-sm md:text-base">
            Veja o depoimento real e voluntário de pessoas comuns que acreditaram na oportunidade e estão faturando diariamente.
          </p>
        </div>

        {/* Testimonials Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className={`p-6 rounded-2xl border border-white/5 bg-gta-dark-card/50 flex flex-col justify-between h-full hover:border-gta-neon-pink/20 hover:bg-gta-dark-card transition-all duration-300 ${
                index === 0 ? "md:col-span-2 lg:col-span-1 border-gta-neon-pink/10" : ""
              }`}
              id={`testimonial-card-${index}`}
            >
              <div>
                {/* Rating and Verification */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-2 py-0.5 rounded-full">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    Verificado
                  </span>
                </div>

                {/* Testimonial Text */}
                <p className="text-white/80 font-sans text-sm leading-relaxed italic">
                  "{review.comment}"
                </p>
              </div>

              {/* User Bio Footer */}
              <div className="flex items-center gap-3 mt-6 pt-6 border-t border-white/5">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-10 h-10 rounded-full object-cover border border-gta-neon-pink/30"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="font-display font-bold text-sm text-white truncate">
                    {review.name}
                  </h4>
                  <p className="text-xs text-white/50 truncate">
                    {review.role}
                  </p>
                </div>
                <span className="text-[10px] text-white/30 shrink-0">
                  {review.date}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
