import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Mail, ShieldAlert, PhoneCall, Globe, CheckCircle } from "lucide-react";

export default function Footer() {
  const [activeModal, setActiveModal] = useState<"privacy" | "terms" | "contact" | null>(null);

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-black text-white/50 text-xs py-12 border-t border-white/5" id="footer-section">
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          {/* Copyright block */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="h-2 w-2 rounded-full bg-gta-neon-pink" />
              <span className="font-display font-black text-white text-sm uppercase tracking-wider">
                GTA 6 <span className="text-gta-neon-pink">Monetização</span>
              </span>
            </div>
            <p className="text-white/40">
              © {currentYear} Todos os direitos reservados.
            </p>
            <p className="text-[10px] text-white/30 max-w-md">
              Aviso Legal: Este site e o produto digital oferecido não possuem qualquer afiliação, autorização, patrocínio ou associação direta com a Rockstar Games, Take-Two Interactive ou os desenvolvedores da franquia Grand Theft Auto. Todas as marcas registradas são propriedade de seus respectivos donos.
            </p>
          </div>

          {/* Links block */}
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-6 font-medium text-white/70">
            <button
              onClick={() => setActiveModal("privacy")}
              className="hover:text-gta-neon-pink hover:underline transition-colors cursor-pointer"
              id="privacy-policy-link"
            >
              Política de Privacidade
            </button>
            <span className="text-white/20">•</span>
            <button
              onClick={() => setActiveModal("terms")}
              className="hover:text-gta-neon-pink hover:underline transition-colors cursor-pointer"
              id="terms-of-use-link"
            >
              Termos de Uso
            </button>
            <span className="text-white/20">•</span>
            <button
              onClick={() => setActiveModal("contact")}
              className="hover:text-gta-neon-pink hover:underline transition-colors cursor-pointer"
              id="contact-link"
            >
              Contato / Suporte
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Modal System for legal compliance */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModal(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
              id="legal-backdrop"
            />

            {/* Modal */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative w-full max-w-2xl max-h-[80vh] overflow-y-auto rounded-2xl border border-white/10 bg-gta-dark-bg p-6 text-white text-sm shadow-2xl neon-glow-purple"
              id="legal-modal"
            >
              <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
                <h3 className="font-display font-bold text-lg text-white">
                  {activeModal === "privacy" && "Política de Privacidade"}
                  {activeModal === "terms" && "Termos de Uso"}
                  {activeModal === "contact" && "Contato e Suporte"}
                </h3>
                <button
                  onClick={() => setActiveModal(null)}
                  className="rounded-full p-1.5 text-white/60 hover:bg-white/10 hover:text-white transition-colors"
                  id="close-legal-btn"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Privacy content */}
              {activeModal === "privacy" && (
                <div className="space-y-4 text-white/80 overflow-y-auto pr-2 text-xs md:text-sm">
                  <p><strong>Última atualização: Julho de 2026</strong></p>
                  <p>Nós valorizamos imensamente a sua privacidade. Esta política de privacidade descreve como coletamos, usamos e protegemos as suas informações ao adquirir o e-book do método GTA 6.</p>
                  
                  <h4 className="font-bold text-white mt-4 text-sm">1. Coleta de Informações</h4>
                  <p>Coletamos dados estritamente necessários para processar o seu pedido e entregar o material digital com segurança. Isso inclui seu nome completo, e-mail para acesso e número de WhatsApp para suporte.</p>
                  
                  <h4 className="font-bold text-white mt-4 text-sm">2. Uso dos Dados</h4>
                  <p>Os seus dados são utilizados exclusivamente para:</p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Entregar o acesso ao e-book e atualizações na sua caixa de entrada;</li>
                    <li>Oferecer suporte individual via WhatsApp;</li>
                    <li>Garantir a integridade financeira e fiscal das transações.</li>
                  </ul>

                  <h4 className="font-bold text-white mt-4 text-sm">3. Segurança dos Dados</h4>
                  <p>Suas informações são processadas usando conexões SSL seguras de 256 bits criptografadas. Nós nunca vendemos, transferimos ou compartilhamos os seus dados pessoais com terceiros comerciais externos.</p>
                  
                  <h4 className="font-bold text-white mt-4 text-sm">4. Direitos de Reembolso</h4>
                  <p>Em conformidade com o Código de Defesa do Consumidor, você possui o direito de arrependimento e reembolso integral em até 7 dias a partir da data de confirmação do pedido.</p>
                </div>
              )}

              {/* Terms content */}
              {activeModal === "terms" && (
                <div className="space-y-4 text-white/80 overflow-y-auto pr-2 text-xs md:text-sm">
                  <p><strong>Última atualização: Julho de 2026</strong></p>
                  <p>Ao adquirir o e-book ou utilizar nosso site, você concorda com os seguintes termos e condições:</p>
                  
                  <h4 className="font-bold text-white mt-4 text-sm">1. Propriedade Intelectual</h4>
                  <p>Todo o conteúdo deste e-book e deste site são de propriedade intelectual exclusiva de nossos autores. A cópia, pirataria, compartilhamento não autorizado em grupos de mensagens (como Telegram ou WhatsApp) ou distribuição comercial não autorizada resultará nas medidas cíveis e criminais cabíveis de acordo com as leis de direito autoral.</p>
                  
                  <h4 className="font-bold text-white mt-4 text-sm">2. Isenção de Ganhos Prometidos</h4>
                  <p>Os resultados apresentados em nossos depoimentos representam o desempenho de alunos dedicados que aplicaram consistentemente os ensinamentos descritos. Os seus resultados podem variar dependendo do seu esforço pessoal, disciplina de publicação, algoritmo de entrega das redes sociais e consistência. Não garantimos faturamento automático sem esforço.</p>
                  
                  <h4 className="font-bold text-white mt-4 text-sm">3. Uso de Marcas Registradas</h4>
                  <p>GTA 6, Rockstar Games, Grand Theft Auto e marcas associadas são marcas registradas de propriedade da Take-Two Interactive. Nosso guia é de caráter exclusivamente informativo e jornalístico independente, não constituindo um produto oficial destas marcas.</p>
                </div>
              )}

              {/* Contact content */}
              {activeModal === "contact" && (
                <div className="space-y-6 text-white/90">
                  <p className="text-sm text-white/80">
                    Precisa de ajuda com o seu acesso, quer tirar dúvidas ou solicitar suporte? Nossa equipe está à sua inteira disposição!
                  </p>
                  
                  <div className="space-y-4 pt-2">
                    <div className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/5">
                      <Mail className="h-6 w-6 text-gta-neon-pink" />
                      <div>
                        <p className="text-xs text-white/50">Suporte por E-mail</p>
                        <p className="text-sm font-bold text-white">suporte@gta6moneybook.online</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/5">
                      <PhoneCall className="h-6 w-6 text-emerald-400" />
                      <div>
                        <p className="text-xs text-white/50">WhatsApp Oficial de Atendimento</p>
                        <p className="text-sm font-bold text-white">+55 (11) 98765-4321</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/5">
                      <Globe className="h-6 w-6 text-gta-purple" />
                      <div>
                        <p className="text-xs text-white/50">Horário de Atendimento</p>
                        <p className="text-sm font-bold text-white">Segunda a Sexta, das 09:00 às 18:00</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gta-neon-pink/10 p-3.5 rounded-xl border border-gta-neon-pink/20 text-xs text-gta-neon-pink flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 shrink-0" />
                    <span>Dica: Clientes que entram em contato pelo WhatsApp têm suas dúvidas resolvidas em média em menos de 15 minutos.</span>
                  </div>
                </div>
              )}

              <div className="flex justify-end border-t border-white/5 pt-4 mt-6">
                <button
                  type="button"
                  onClick={() => setActiveModal(null)}
                  className="px-5 py-2 rounded-lg bg-white/10 hover:bg-white/15 text-xs text-white font-semibold transition-colors"
                >
                  Fechar Janela
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  );
}
