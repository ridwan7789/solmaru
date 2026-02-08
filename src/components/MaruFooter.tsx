import { motion } from "framer-motion";
import maruOk from "@/assets/maru-ok.jpeg";
import maruMascot from "@/assets/maru-mascot.jpeg";

const MaruFooter = () => {
  return (
    <footer className="bg-maru-green py-12 relative overflow-hidden">
      {/* Scattered mini stickers */}
      {[...Array(6)].map((_, i) => (
        <motion.img
          key={i}
          src={maruMascot}
          alt=""
          className="absolute w-10 h-10 rounded-full opacity-20 pointer-events-none"
          style={{
            left: `${10 + i * 15}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
          animate={{
            rotate: [0, 360],
            y: [0, -10, 0],
          }}
          transition={{
            rotate: { duration: 20, repeat: Infinity },
            y: { duration: 3 + i, repeat: Infinity },
          }}
        />
      ))}

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <motion.img
              src={maruOk}
              alt="MARU waving goodbye"
              className="w-20 h-20 rounded-full border-[3px] border-primary-foreground object-cover"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            <div>
              <h3 className="text-2xl font-bangers text-primary-foreground">$MARU</h3>
              <p className="text-primary-foreground/80 font-nunito font-bold text-sm">
                Built by people who missed before. 🥲
              </p>
            </div>
          </div>

          <div className="text-center md:text-right">
            <p className="text-primary-foreground/60 font-nunito font-bold text-xs">
              Not financial advice. DYOR. Meme responsibly. 🐊
            </p>
            <p className="text-primary-foreground/40 font-nunito text-xs mt-1">
              © 2026 $MARU — All memes reserved
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default MaruFooter;
