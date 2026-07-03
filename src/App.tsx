/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Flame, Star, Volume2, VolumeX, ArrowUp } from "lucide-react";

// Sections Components
import Hero from "./components/Hero";
import Benefits from "./components/Benefits";
import TargetAudience from "./components/TargetAudience";
import WhatYouGet from "./components/WhatYouGet";
import Testimonials from "./components/Testimonials";
import Offer from "./components/Offer";
import Warranty from "./components/Warranty";
import CallToAction from "./components/CallToAction";
import Footer from "./components/Footer";
import CheckoutModal from "./components/CheckoutModal";

export default function App() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  
  // Recent simulated purchaser notification system
  const [purchaser, setPurchaser] = useState<{ name: string; city: string; time: string } | null>(null);

  const productPrice = 7.99;

  const mockPurchasers = [
    { name: "Carlos Henrique", city: "São Paulo - SP", time: "há 2 minutos" },
    { name: "Mariana Souza", city: "Belo Horizonte - MG", time: "há 45 segundos" },
    { name: "Renato Alencar", city: "Rio de Janeiro - RJ", time: "há 3 minutos" },
    { name: "Beatriz Nogueira", city: "Salvador - BA", time: "há 1 minuto" },
    { name: "Eduardo Silveira", city: "Porto Alegre - RS", time: "há 5 minutos" },
    { name: "Lucas Ferreira", city: "Brasília - DF", time: "há 12 segundos" },
    { name: "Juliana Santos", city: "Curitiba - PR", time: "há 2 minutos" },
    { name: "Matheus Oliveira", city: "Recife - PE", time: "há 1 minuto" },
  ];

  // Rotate simulated notifications
  useEffect(() => {
    const triggerNotification = () => {
      const randomIndex = Math.floor(Math.random() * mockPurchasers.length);
      setPurchaser(mockPurchasers[randomIndex]);

      // Dismiss after 5 seconds
      setTimeout(() => {
        setPurchaser(null);
      }, 5000);
    };

    // Trigger first notification after 6 seconds
    const firstTimer = setTimeout(triggerNotification, 6000);

    // Keep triggering every 22 seconds
    const interval = setInterval(triggerNotification, 22000);

    return () => {
      clearTimeout(firstTimer);
      clearInterval(interval);
    };
  }, []);

  // Monitor scroll height for scroll-to-top button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 800) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openCheckout = () => {
    try {
      const win = window.open("https://pay.cakto.com.br/3cgjqsm_954347", "_blank");
      if (!win) {
        window.location.href = "https://pay.cakto.com.br/3cgjqsm_954347";
      }
    } catch (e) {
      window.location.href = "https://pay.cakto.com.br/3cgjqsm_954347";
    }
  };

  const closeCheckout = () => {
    setIsCheckoutOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gta-dark-bg text-white font-sans antialiased overflow-x-hidden relative" id="app-wrapper">
      {/* Top Scarcity Bar */}
      <div className="bg-gradient-to-r from-gta-neon-pink via-purple-600 to-gta-purple py-2 px-4 text-center relative z-20" id="top-scarcity-bar">
        <p className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-white flex items-center justify-center gap-2">
          <Flame className="h-4 w-4 animate-bounce text-white" />
          <span>Atenção: Oferta Especial de Pré-Lançamento! Economize mais de 95% garantindo agora.</span>
        </p>
      </div>

      {/* Main Sections Assembly */}
      <main className="relative">
        <Hero onCtaClick={openCheckout} />
        
        <Benefits onCtaClick={openCheckout} />
        
        <TargetAudience onCtaClick={openCheckout} />
        
        <WhatYouGet onCtaClick={openCheckout} />
        
        <Testimonials />
        
        <Offer onCtaClick={openCheckout} productPrice={productPrice} />
        
        <Warranty />
        
        <CallToAction onCtaClick={openCheckout} />
      </main>

      {/* Footer containing legal declarations */}
      <Footer />

      {/* Secure Checkout Interactive Simulator Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={closeCheckout}
        productPrice={productPrice}
      />

      {/* Floating Scroll to Top button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-6 right-6 z-40 bg-gta-neon-pink hover:bg-gta-neon-pink/90 p-3.5 rounded-full text-white shadow-xl neon-glow-pink cursor-pointer transition-colors"
            id="scroll-to-top-btn"
            title="Voltar ao topo"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Dynamic Social Proof Purchase Notification Toast */}
      <AnimatePresence>
        {purchaser && (
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="fixed bottom-6 left-6 z-40 max-w-sm w-[90vw] md:w-auto bg-black/90 border border-gta-neon-pink/20 rounded-xl p-4 shadow-2xl backdrop-blur-md flex items-center gap-3.5 neon-glow-pink"
            id="social-proof-toast"
          >
            <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-gta-neon-pink to-gta-purple flex items-center justify-center shrink-0">
              <Star className="h-5 w-5 text-white fill-white animate-pulse" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[11px] text-gta-neon-pink font-bold uppercase tracking-wider">Novo Acesso Liberado</p>
              <p className="text-xs text-white font-semibold truncate">{purchaser.name}</p>
              <p className="text-[10px] text-white/50">{purchaser.city} • {purchaser.time}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
