import { motion } from "framer-motion";
import maruComparison from "@/assets/maru-comparison.jpeg";

const ComparisonSection = () => {
  return (
    <section className="section-white py-16 md:py-24 overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl md:text-6xl text-center maru-heading text-foreground mb-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          The Choice is Clear 🐊
        </motion.h2>
        <motion.p
          className="text-center text-lg text-muted-foreground font-extrabold mb-12 font-nunito"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          This is a meme, not a feature comparison. NFA.
        </motion.p>

        <motion.div
          className="max-w-3xl mx-auto"
          initial={{ opacity: 0, scale: 0.8, rotate: -2 }}
          whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 80 }}
        >
          <div className="rounded-3xl overflow-hidden border-[5px] border-foreground" style={{ boxShadow: "10px 10px 0px hsl(var(--maru-purple))" }}>
            <img
              src={maruComparison}
              alt="WHITEWHALE vs MARU - The Drake meme but with MARU"
              className="w-full h-auto"
            />
          </div>

          {/* Labels */}
          <div className="flex justify-between mt-6">
            <motion.div
              className="text-center flex-1"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              <p className="text-2xl md:text-3xl font-bangers text-muted-foreground">Missed. 😢</p>
            </motion.div>
            <motion.div
              className="text-center flex-1"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
            >
              <p className="text-2xl md:text-3xl font-bangers text-maru-green">You're here. 👉🐊</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ComparisonSection;
