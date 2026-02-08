import { motion } from "framer-motion";

const tokenData = [
  { label: "Chain", value: "Solana ⚡" },
  { label: "Symbol", value: "$MARU 🐊" },
  { label: "Supply", value: "1.000.000.000" },
  { label: "Vibe", value: "Meme 😎" },
];

const TokenInfo = () => {
  return (
    <section className="section-white py-16 md:py-24 overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl md:text-6xl text-center maru-heading text-foreground mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Token Info 📋
        </motion.h2>

        <div className="max-w-2xl mx-auto">
          <motion.div
            className="rounded-3xl border-[4px] border-foreground overflow-hidden bg-card"
            style={{ boxShadow: "8px 8px 0px hsl(var(--maru-green))" }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {tokenData.map((item, i) => (
              <motion.div
                key={i}
                className={`flex justify-between items-center px-8 py-5 ${i !== tokenData.length - 1 ? "border-b-[3px] border-foreground" : ""}`}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <span className="font-bangers text-xl text-muted-foreground">{item.label}</span>
                <span className="font-extrabold font-nunito text-xl text-foreground">{item.value}</span>
              </motion.div>
            ))}
          </motion.div>

          <motion.p
            className="text-center mt-6 text-muted-foreground font-nunito font-bold text-sm"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            No whitepaper. Just vibes. 🐊✌️
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default TokenInfo;
