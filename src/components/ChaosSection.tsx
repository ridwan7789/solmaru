import { motion } from "framer-motion";
import maruFire from "@/assets/maru-fire.jpeg";
import maruMoney from "@/assets/maru-money.jpeg";

const ChaosSection = () => {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden" style={{ background: "linear-gradient(180deg, hsl(0 0% 10%), hsl(0 0% 5%))" }}>
      {/* Animated chart lines in background */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" viewBox="0 0 1200 600" preserveAspectRatio="none">
          <motion.path
            d="M0,400 Q150,350 300,380 T600,200 T900,300 T1200,100"
            stroke="hsl(120 100% 50%)"
            strokeWidth="3"
            fill="none"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 3 }}
          />
          <motion.path
            d="M0,500 Q200,400 400,450 T800,250 T1200,200"
            stroke="hsl(120 100% 50%)"
            strokeWidth="2"
            fill="none"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 3, delay: 0.5 }}
          />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.h2
          className="text-4xl md:text-6xl text-center maru-heading-white mb-16"
          style={{ color: "hsl(0 0% 100%)" }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Chaos Mode: Activated 🔥
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Fire section */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="rounded-3xl overflow-hidden border-[4px]" style={{ borderColor: "hsl(25 95% 55%)" }}>
              <img src={maruFire} alt="MARU sitting in fire, calm as always" className="w-full h-auto" />
            </div>
            <motion.div
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 speech-bubble"
              style={{ backgroundColor: "hsl(0 0% 100%)" }}
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="text-foreground">"Still calm." 😎</span>
            </motion.div>
          </motion.div>

          {/* Money section */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="rounded-3xl overflow-hidden border-[4px]" style={{ borderColor: "hsl(140 65% 36%)" }}>
              <img src={maruMoney} alt="MARU swimming in money" className="w-full h-auto" />
            </div>
            <motion.div
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 speech-bubble"
              style={{ backgroundColor: "hsl(0 0% 100%)" }}
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            >
              <span className="text-foreground">"Maru doesn't panic." 💰</span>
            </motion.div>
          </motion.div>
        </div>

        <motion.p
          className="text-center mt-16 text-2xl md:text-3xl font-extrabold font-nunito"
          style={{ color: "hsl(120 100% 50%)" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          Chart doing chart things. 📈
        </motion.p>
      </div>
    </section>
  );
};

export default ChaosSection;
