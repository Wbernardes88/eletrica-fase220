import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { openWhatsapp } from "@/lib/site";

export const FloatingWhatsapp = () => (
  <motion.button
    type="button"
    data-testid="floating-whatsapp-btn"
    aria-label="Pedir orçamento no WhatsApp"
    onClick={() => openWhatsapp()}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 1.8, duration: 0.6 }}
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="fixed bottom-5 right-5 z-50 btn-wa h-14 w-14 sm:w-auto justify-center sm:pl-4 sm:pr-5 rounded-full inline-flex items-center gap-2 font-semibold shadow-[0_10px_40px_-10px_rgba(16,185,129,0.6)]"
  >
    <span className="relative flex">
      <span className="absolute inset-0 rounded-full bg-white/40 animate-ping" />
      <MessageCircle className="relative w-5 h-5" />
    </span>
    <span className="text-sm hidden sm:inline">WhatsApp</span>
  </motion.button>
);
