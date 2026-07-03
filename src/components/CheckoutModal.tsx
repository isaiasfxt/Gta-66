import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, CreditCard, QrCode, CheckCircle2, ShieldAlert, Loader2, Copy, Check } from "lucide-react";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  productPrice: number;
}

export default function CheckoutModal({ isOpen, onClose, productPrice }: CheckoutModalProps) {
  const [step, setStep] = useState<"details" | "payment" | "processing" | "success">("details");
  const [paymentMethod, setPaymentMethod] = useState<"pix" | "card">("pix");
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvv: "",
    cardHolder: "",
  });

  if (!isOpen) return null;

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.phone) {
      setStep("payment");
    }
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep("processing");
    setTimeout(() => {
      setStep("success");
    }, 2000);
  };

  const copyPixKey = () => {
    navigator.clipboard.writeText("00020126580014BR.GOV.BCB.PIX0136gta6moneybook-prod-999-777-88852040000530398654047.995802BR5925GTA6_MONETIZAR_CURTOS6009SAO_PAULO62070503***6304D1A2");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      return parts.join(" ");
    } else {
      return v;
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
          id="checkout-backdrop"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-white/10 bg-gta-dark-bg text-white shadow-2xl neon-glow-pink"
          id="checkout-modal"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/5 bg-gta-dark-card p-4">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-gta-neon-pink animate-pulse" />
              <h3 className="font-display font-bold tracking-tight text-lg text-white">
                Ambiente de Pagamento Seguro
              </h3>
            </div>
            <button
              onClick={onClose}
              className="rounded-full p-1.5 text-white/60 hover:bg-white/10 hover:text-white transition-colors"
              id="close-checkout-btn"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="p-6">
            {step === "details" && (
              <form onSubmit={handleDetailsSubmit} className="space-y-4">
                <div className="text-center mb-4">
                  <span className="text-xs font-bold text-gta-neon-pink uppercase tracking-widest bg-gta-neon-pink/10 px-2.5 py-1 rounded-full">
                    Passo 1 de 2: Seus Dados
                  </span>
                  <h4 className="font-display font-semibold text-lg mt-2 text-white">
                    Preencha os dados de entrega do seu e-book
                  </h4>
                  <p className="text-xs text-white/50 mt-1">
                    Você receberá o acesso imediato em seu e-mail cadastrado.
                  </p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-white/70 mb-1">
                      Nome Completo
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: João Silva"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 focus:border-gta-neon-pink focus:outline-none focus:ring-1 focus:ring-gta-neon-pink transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-white/70 mb-1">
                      E-mail (Acesso ao e-book)
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="Ex: joao@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 focus:border-gta-neon-pink focus:outline-none focus:ring-1 focus:ring-gta-neon-pink transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-white/70 mb-1">
                      WhatsApp com DDD
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="Ex: (11) 99999-9999"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white placeholder-white/30 focus:border-gta-neon-pink focus:outline-none focus:ring-1 focus:ring-gta-neon-pink transition-all"
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full cursor-pointer rounded-xl bg-gradient-to-r from-gta-neon-pink to-gta-purple py-3 font-display font-bold text-sm uppercase tracking-wide text-white hover:opacity-90 transition-all neon-glow-pink flex items-center justify-center gap-2"
                  >
                    Prosseguir para o Pagamento
                  </button>
                </div>
              </form>
            )}

            {step === "payment" && (
              <form onSubmit={handlePaymentSubmit} className="space-y-4">
                <div className="text-center mb-4">
                  <span className="text-xs font-bold text-gta-neon-pink uppercase tracking-widest bg-gta-neon-pink/10 px-2.5 py-1 rounded-full">
                    Passo 2 de 2: Pagamento
                  </span>
                  <div className="flex items-center justify-between mt-3 bg-white/5 p-3 rounded-lg border border-white/5">
                    <span className="text-sm text-white/70">Produto: E-book GTA 6 Monetização</span>
                    <span className="font-display font-extrabold text-gta-neon-pink">R$ {productPrice.toFixed(2)}</span>
                  </div>
                </div>

                {/* Tab selector */}
                <div className="grid grid-cols-2 gap-2 p-1 rounded-lg bg-white/5 border border-white/5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("pix")}
                    className={`flex items-center justify-center gap-2 py-2 rounded-md font-medium text-xs transition-all ${
                      paymentMethod === "pix"
                        ? "bg-gta-neon-pink text-white font-bold"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    <QrCode className="h-4 w-4" />
                    PIX (Acesso Imediato)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod("card")}
                    className={`flex items-center justify-center gap-2 py-2 rounded-md font-medium text-xs transition-all ${
                      paymentMethod === "card"
                        ? "bg-gta-neon-pink text-white font-bold"
                        : "text-white/60 hover:text-white"
                    }`}
                  >
                    <CreditCard className="h-4 w-4" />
                    Cartão de Crédito
                  </button>
                </div>

                {paymentMethod === "pix" ? (
                  <div className="space-y-4 text-center py-2">
                    <p className="text-xs text-white/70">
                      Pague via Pix para liberação instantânea no seu e-mail.
                    </p>
                    <div className="mx-auto bg-white p-3 rounded-xl w-36 h-36 flex items-center justify-center shadow-lg">
                      {/* Simulated QR Code */}
                      <svg className="w-full h-full text-black" viewBox="0 0 100 100">
                        <rect x="10" y="10" width="20" height="20" fill="currentColor" />
                        <rect x="15" y="15" width="10" height="10" fill="white" />
                        <rect x="70" y="10" width="20" height="20" fill="currentColor" />
                        <rect x="75" y="15" width="10" height="10" fill="white" />
                        <rect x="10" y="70" width="20" height="20" fill="currentColor" />
                        <rect x="15" y="75" width="10" height="10" fill="white" />
                        <rect x="40" y="40" width="20" height="20" fill="currentColor" />
                        {/* Random dots to look like QR */}
                        <rect x="40" y="10" width="10" height="10" fill="currentColor" />
                        <rect x="40" y="25" width="15" height="5" fill="currentColor" />
                        <rect x="10" y="40" width="10" height="15" fill="currentColor" />
                        <rect x="25" y="40" width="5" height="10" fill="currentColor" />
                        <rect x="70" y="40" width="10" height="25" fill="currentColor" />
                        <rect x="85" y="45" width="5" height="15" fill="currentColor" />
                        <rect x="40" y="70" width="15" height="10" fill="currentColor" />
                        <rect x="50" y="85" width="20" height="5" fill="currentColor" />
                        <rect x="75" y="75" width="15" height="15" fill="currentColor" />
                      </svg>
                    </div>

                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={copyPixKey}
                        className="w-full py-2.5 px-4 bg-white/5 border border-white/10 hover:bg-white/10 rounded-lg text-xs font-semibold flex items-center justify-center gap-2 transition-all text-white/90"
                      >
                        {copied ? (
                          <>
                            <Check className="h-4 w-4 text-green-400" />
                            Código Copiado!
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" />
                            Copiar Código Copia e Cola Pix
                          </>
                        )}
                      </button>
                    </div>

                    <button
                      type="submit"
                      className="w-full mt-4 cursor-pointer rounded-xl bg-emerald-500 hover:bg-emerald-600 py-3 font-display font-bold text-sm uppercase tracking-wide text-white transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      Já Fiz o Pagamento (Simular)
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-medium text-white/70 mb-1">
                        Número do Cartão
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="0000 0000 0000 0000"
                        maxLength={19}
                        value={formData.cardNumber}
                        onChange={(e) => setFormData({ ...formData, cardNumber: formatCardNumber(e.target.value) })}
                        className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-white placeholder-white/30 focus:border-gta-neon-pink focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-white/70 mb-1">
                        Nome no Cartão
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: JOAO SILVA"
                        value={formData.cardHolder}
                        onChange={(e) => setFormData({ ...formData, cardHolder: e.target.value.toUpperCase() })}
                        className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-white placeholder-white/30 focus:border-gta-neon-pink focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-white/70 mb-1">
                          Vencimento (MM/AA)
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="MM/AA"
                          maxLength={5}
                          value={formData.cardExpiry}
                          onChange={(e) => {
                            let val = e.target.value.replace(/[^0-9]/g, "");
                            if (val.length > 2) val = val.substring(0, 2) + "/" + val.substring(2, 4);
                            setFormData({ ...formData, cardExpiry: val });
                          }}
                          className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-white placeholder-white/30 focus:border-gta-neon-pink focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-white/70 mb-1">
                          CVV
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="123"
                          maxLength={4}
                          value={formData.cardCvv}
                          onChange={(e) => setFormData({ ...formData, cardCvv: e.target.value.replace(/[^0-9]/g, "") })}
                          className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-2 text-sm text-white placeholder-white/30 focus:border-gta-neon-pink focus:outline-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full mt-4 cursor-pointer rounded-xl bg-gradient-to-r from-gta-neon-pink to-gta-purple py-3 font-display font-bold text-sm uppercase tracking-wide text-white hover:opacity-90 transition-all neon-glow-pink flex items-center justify-center gap-2"
                    >
                      Finalizar Compra Segura
                    </button>
                  </div>
                )}
              </form>
            )}

            {step === "processing" && (
              <div className="flex flex-col items-center justify-center py-12 space-y-4">
                <Loader2 className="h-12 w-12 text-gta-neon-pink animate-spin" />
                <h4 className="font-display font-bold text-lg text-white">Processando Pagamento...</h4>
                <p className="text-xs text-white/60 text-center max-w-xs">
                  Por favor, não feche esta janela. Estamos confirmando a sua transação criptografada.
                </p>
              </div>
            )}

            {step === "success" && (
              <div className="flex flex-col items-center justify-center py-8 space-y-4 text-center">
                <div className="rounded-full bg-emerald-500/10 p-4 text-emerald-500">
                  <CheckCircle2 className="h-16 w-16" />
                </div>
                <h4 className="font-display font-black text-2xl text-white tracking-tight">
                  Parabéns, {formData.name.split(" ")[0]}!
                </h4>
                <p className="text-xs font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-3 py-1 rounded-full">
                  Compra Confirmada com Sucesso
                </p>
                <div className="bg-white/5 p-4 rounded-xl border border-white/5 w-full max-w-sm text-sm text-white/80 space-y-2 mt-2 text-left">
                  <p>✨ <strong>Acesso Enviado para:</strong> <span className="text-gta-neon-pink">{formData.email}</span></p>
                  <p>📱 <strong>WhatsApp de Suporte:</strong> {formData.phone}</p>
                  <p className="text-xs text-white/50 pt-1 text-center">
                    Verifique sua caixa de entrada e pasta de Spam. Seu aprendizado começa agora!
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-4 px-6 py-2.5 bg-white text-gta-dark-bg font-display font-extrabold text-sm rounded-lg hover:bg-white/90 transition-colors"
                >
                  Ir Para o Meu E-book
                </button>
              </div>
            )}
          </div>

          {/* Footer Security Badge */}
          <div className="flex items-center justify-center gap-1.5 border-t border-white/5 bg-gta-dark-card/50 p-3 text-white/50 text-[11px]">
            <ShieldAlert className="h-3.5 w-3.5 text-emerald-500" />
            <span>Pagamento Seguro SSL de 256 bits • Tecnologia Anti-Fraude Ativa</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
