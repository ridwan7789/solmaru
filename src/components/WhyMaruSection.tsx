import { motion } from "framer-motion";

const cards = [
  {
    emoji: "⚡",
    title: "Fast on Solana",
    description: "While others are loading, MARU already took the trade.",
    rotate: -3,
  },
  {
    emoji: "🐊",
    title: "Meme with Personality",
    description: "Not just a coin. A vibe. A lifestyle. A sombrero.",
    rotate: 2,
  },
  {
    emoji: "🧠",
    title: "Calm > Panic",
    description: "Others sell in fear. MARU sips coffee and holds.",
    rotate: -2,
  },
  {
    emoji: "🚆",
    title: "The Next Train",
    description: "You missed the last 5 trains. This one has a crocodile conductor.",
    rotate: 3,
  },
];

const WhyMaruSection = () => {
  return (
    <section className="section-white py-16 md:py-24 overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl md:text-6xl text-center maru-heading text-foreground mb-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Why $MARU? 🤔
        </motion.h2>
        <motion.p
          className="text-center text-lg text-muted-foreground font-extrabold mb-12 font-nunito"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          (not financial advice, just meme facts)
        </motion.p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              className="sticker-card text-center"
              style={{ transform: `rotate(${card.rotate}deg)` }}
              initial={{ opacity: 0, y: 50, rotate: card.rotate * 2 }}
              whileInView={{ opacity: 1, y: 0, rotate: card.rotate }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, type: "spring", stiffness: 100 }}
              whileHover={{ rotate: 0, scale: 1.08 }}
            >
              <span className="text-5xl mb-4 block">{card.emoji}</span>
              <h3 className="text-2xl font-bangers text-foreground mb-2">{card.title}</h3>
              <p className="text-muted-foreground font-nunito font-bold text-sm">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyMaruSection;
