import { motion } from "framer-motion";
import maruMascot from "@/assets/maru-mascot.jpeg";
import { TelegramIcon, DexScreenerIcon } from "@/components/SocialIcons";

const FloatingCoin = ({ className, delay = 0 }: { className?: string; delay?: number }) => (
  <motion.div
    className={`absolute pointer-events-none ${className}`}
    animate={{
      y: [0, -20, 0],
      rotate: [0, 10, -5, 0],
    }}
    transition={{
      duration: 5,
      repeat: Infinity,
      delay,
      ease: "easeInOut",
    }}
  >
    <img
      src={maruMascot}
      alt="MARU coin"
      className="w-12 h-12 md:w-16 md:h-16 rounded-full border-[3px] border-foreground opacity-60"
    />
  </motion.div>
);

const HeroSection = () => {
  return (
    <section className="relative min-h-screen gradient-hero overflow-hidden flex items-center justify-center">
      {/* Floating coins */}
      <FloatingCoin className="top-[10%] left-[5%]" delay={0} />
      <FloatingCoin className="top-[20%] right-[8%]" delay={1.5} />
      <FloatingCoin className="bottom-[25%] left-[12%]" delay={0.8} />
      <FloatingCoin className="top-[60%] right-[15%]" delay={2.2} />
      <FloatingCoin className="top-[15%] left-[40%]" delay={3} />
      <FloatingCoin className="bottom-[15%] right-[30%]" delay={1} />

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          {/* Text content */}
          <motion.div
            className="flex-1 text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.p
              className="text-lg md:text-xl font-extrabold text-maru-yellow mb-4 font-nunito"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Missed WHITEWHALE, PENGUIN, BUTTCOIN? 😭
            </motion.p>

            <motion.h1
              className="text-5xl md:text-7xl lg:text-8xl maru-heading-white text-primary-foreground leading-none mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
            >
              Don't miss
              <br />
              <span className="text-maru-yellow text-6xl md:text-8xl lg:text-9xl">$MARU</span>
            </motion.h1>

            <motion.div
              className="mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <p className="text-xl md:text-2xl font-extrabold text-primary-foreground font-nunito leading-relaxed">
                Maru gains. 💰
                <br />
                Maru life. 🐊
                <br />
                Maru freedom. 🚀
              </p>
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
            >
              <a href="#" className="maru-btn bg-maru-yellow text-foreground text-xl">
                🚀 Buy $MARU
              </a>
              <a href="#" className="maru-btn-outline text-xl flex items-center gap-2">
                <DexScreenerIcon size={22} /> Chart
              </a>
              <a href="#" className="maru-btn bg-maru-cyan text-foreground text-xl flex items-center gap-2">
                <TelegramIcon size={22} /> Telegram
              </a>
            </motion.div>
          </motion.div>

          {/* Mascot */}
          <motion.div
            className="flex-1 flex justify-center"
            initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.5, type: "spring", stiffness: 80 }}
          >
            <motion.img
              src={maruMascot}
              alt="MARU - The sombrero crocodile"
              className="w-72 h-72 md:w-96 md:h-96 lg:w-[500px] lg:h-[500px] rounded-full border-[5px] border-primary-foreground object-cover"
              style={{ boxShadow: "0 0 60px hsl(120 100% 50% / 0.3), 0 0 120px hsl(270 80% 60% / 0.2)" }}
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0,60 C360,120 720,0 1080,60 C1260,90 1380,80 1440,60 L1440,120 L0,120 Z" fill="hsl(0 0% 100%)" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
