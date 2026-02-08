import { motion } from "framer-motion";
import maruCandle1 from "@/assets/maru-candle-1.jpeg";
import maruCandle2 from "@/assets/maru-candle-2.jpeg";

const CandleSection = () => {
  return (
    <section className="bg-maru-green py-16 md:py-24 relative overflow-hidden">
      {/* Flame particles */}
      <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-maru-yellow via-maru-orange to-maru-yellow animate-shimmer" style={{ backgroundSize: "200% 100%" }} />

      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl maru-heading-white text-primary-foreground mb-4">
            The Green Candle Story 🕯️
          </h2>
          <p className="text-xl md:text-2xl text-primary-foreground/80 font-extrabold font-nunito">
            They doubted. They laughed.
            <br />
            <span className="text-maru-yellow text-2xl md:text-3xl">MARU held the candle. 🐊</span>
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <motion.div
            className="rounded-3xl overflow-hidden border-[4px] border-primary-foreground"
            style={{ boxShadow: "8px 8px 0px hsl(0 0% 0% / 0.3)" }}
            initial={{ opacity: 0, x: -50, rotate: -3 }}
            whileInView={{ opacity: 1, x: 0, rotate: -2 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img src={maruCandle1} alt="MARU holding the green candle" className="w-full h-auto" />
          </motion.div>

          <motion.div
            className="rounded-3xl overflow-hidden border-[4px] border-primary-foreground"
            style={{ boxShadow: "8px 8px 0px hsl(0 0% 0% / 0.3)" }}
            initial={{ opacity: 0, x: 50, rotate: 3 }}
            whileInView={{ opacity: 1, x: 0, rotate: 2 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <img src={maruCandle2} alt="MARU with friends and the green candle" className="w-full h-auto" />
          </motion.div>
        </div>

        {/* Animated flame at bottom */}
        <motion.div
          className="flex justify-center mt-8"
          animate={{ scale: [1, 1.1, 1], opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <span className="text-6xl">🔥</span>
        </motion.div>
      </div>
    </section>
  );
};

export default CandleSection;
