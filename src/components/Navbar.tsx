import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import maruMascot from "@/assets/maru-mascot.jpeg";
import { XIcon, TelegramIcon, DexScreenerIcon } from "@/components/SocialIcons";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-card/95 backdrop-blur-md border-b-[3px] border-foreground shadow-lg"
          : "bg-transparent"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, type: "spring" }}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <motion.img
              src={maruMascot}
              alt="MARU"
              className="w-10 h-10 md:w-12 md:h-12 rounded-full border-[2px] border-foreground object-cover"
              whileHover={{ rotate: 15, scale: 1.1 }}
            />
            <span className={`font-bangers text-2xl md:text-3xl transition-colors ${
              scrolled ? "text-foreground" : "text-primary-foreground"
            }`}>
              $MARU
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-5">
            <a
              href="#"
              className={`flex items-center gap-2 font-nunito font-extrabold text-sm transition-colors hover:text-maru-green ${
                scrolled ? "text-foreground" : "text-primary-foreground"
              }`}
            >
              <XIcon size={18} />
              <span>Twitter</span>
            </a>
            <a
              href="#"
              className={`flex items-center gap-2 font-nunito font-extrabold text-sm transition-colors hover:text-maru-green ${
                scrolled ? "text-foreground" : "text-primary-foreground"
              }`}
            >
              <TelegramIcon size={18} />
              <span>Telegram</span>
            </a>
            <a
              href="#"
              className={`flex items-center gap-2 font-nunito font-extrabold text-sm transition-colors hover:text-maru-green ${
                scrolled ? "text-foreground" : "text-primary-foreground"
              }`}
            >
              <DexScreenerIcon size={18} />
              <span>Chart</span>
            </a>
            <a href="#" className="maru-btn-primary text-sm !px-6 !py-2">
              🚀 Buy $MARU
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className={`md:hidden font-bangers text-2xl ${
              scrolled ? "text-foreground" : "text-primary-foreground"
            }`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              className="md:hidden bg-card border-[3px] border-foreground rounded-2xl mb-4 p-4 flex flex-col gap-3"
              style={{ boxShadow: "4px 4px 0px hsl(var(--maru-green))" }}
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <a href="#" className="flex items-center gap-3 font-nunito font-extrabold text-foreground py-2 px-4 rounded-xl hover:bg-muted">
                <XIcon size={20} />
                <span>Twitter</span>
              </a>
              <a href="#" className="flex items-center gap-3 font-nunito font-extrabold text-foreground py-2 px-4 rounded-xl hover:bg-muted">
                <TelegramIcon size={20} />
                <span>Telegram</span>
              </a>
              <a href="#" className="flex items-center gap-3 font-nunito font-extrabold text-foreground py-2 px-4 rounded-xl hover:bg-muted">
                <DexScreenerIcon size={20} />
                <span>Chart</span>
              </a>
              <a href="#" className="maru-btn-primary text-center justify-center !py-3">
                🚀 Buy $MARU
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;
