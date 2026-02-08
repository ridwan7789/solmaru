import { motion } from "framer-motion";
import maruKing from "@/assets/maru-king.jpeg";

const KingSection = () => {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden" style={{ background: "linear-gradient(180deg, hsl(42 40% 15%), hsl(42 50% 10%))" }}>
      {/* Gold sparkles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full"
          style={{
            background: "hsl(42 90% 55%)",
            left: `${10 + Math.random() * 80}%`,
            top: `${10 + Math.random() * 80}%`,
          }}
          animate={{
            opacity: [0, 1, 0],
            scale: [0.5, 1.5, 0.5],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
        />
      ))}

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row items-center gap-12 max-w-5xl mx-auto">
          <motion.div
            className="flex-1"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="rounded-3xl overflow-hidden border-[4px]" style={{ borderColor: "hsl(42 90% 55%)", boxShadow: "0 0 40px hsl(42 90% 55% / 0.3), 0 0 80px hsl(42 90% 55% / 0.15)" }}>
              <img src={maruKing} alt="King MARU on the throne" className="w-full h-auto" />
            </div>
          </motion.div>

          <motion.div
            className="flex-1 text-center md:text-left"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-5xl md:text-7xl maru-heading-white leading-tight mb-6" style={{ color: "hsl(42 90% 55%)" }}>
              Not a king.
              <br />
              <span style={{ color: "hsl(0 0% 100%)" }}>Just early.</span> 👑
            </h2>
            <p className="text-xl font-extrabold font-nunito" style={{ color: "hsl(42 90% 55% / 0.7)" }}>
              The throne wasn't built for MARU.
              <br />
              MARU brought his own.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default KingSection;
