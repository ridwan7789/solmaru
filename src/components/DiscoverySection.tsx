import { motion } from "framer-motion";
import maruDiscovery from "@/assets/maru-discovery.jpeg";

const bubbles = [
  { text: "WAIT… WHAT IS THIS? 😱", x: "5%", y: "10%", delay: 0 },
  { text: "BRO THIS IS MARU 🐊", x: "60%", y: "5%", delay: 1.5 },
  { text: "I'M NOT MISSING THIS 🚀", x: "25%", y: "75%", delay: 3 },
];

const DiscoverySection = () => {
  return (
    <section className="section-white py-16 md:py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.h2
          className="text-4xl md:text-6xl text-center maru-heading text-foreground mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          People discovering $MARU 👀
        </motion.h2>

        <div className="relative max-w-4xl mx-auto">
          {/* Speech bubbles */}
          {bubbles.map((bubble, i) => (
            <motion.div
              key={i}
              className="speech-bubble absolute z-10 text-sm md:text-base"
              style={{ left: bubble.x, top: bubble.y }}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: bubble.delay * 0.3 + 0.5, type: "spring" }}
              animate={{
                y: [0, -8, 0],
              }}
              //@ts-ignore
              transition2={{
                y: { duration: 3, repeat: Infinity, delay: bubble.delay * 0.5, ease: "easeInOut" },
              }}
            >
              {bubble.text}
            </motion.div>
          ))}

          <motion.div
            className="rounded-3xl overflow-hidden border-[4px] border-foreground"
            style={{ boxShadow: "8px 8px 0px hsl(var(--maru-green))" }}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img
              src={maruDiscovery}
              alt="People discovering MARU"
              className="w-full h-auto"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DiscoverySection;
