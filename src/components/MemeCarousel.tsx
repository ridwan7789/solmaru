import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import maruMascot from "@/assets/maru-mascot.jpeg";
import maruFire from "@/assets/maru-fire.jpeg";
import maruMoney from "@/assets/maru-money.jpeg";
import maruKing from "@/assets/maru-king.jpeg";
import maruOk from "@/assets/maru-ok.jpeg";
import maruCandle1 from "@/assets/maru-candle-1.jpeg";
import maruCandle2 from "@/assets/maru-candle-2.jpeg";
import maruCoins from "@/assets/maru-coins.jpeg";

const memes = [
  { image: maruMascot, caption: "When you finally find the right coin 📸🐊" },
  { image: maruFire, caption: '"This is fine." — MARU, every dip 🔥😎' },
  { image: maruMoney, caption: "POV: You bought $MARU early 💰💰💰" },
  { image: maruKing, caption: "Not a king. Just early. 👑🐊" },
  { image: maruOk, caption: "Chef's kiss. Green candles only. 🤌🕯️" },
  { image: maruCandle1, caption: "They doubted. MARU held the candle. 🕯️💪" },
  { image: maruCandle2, caption: "The squad knows what's up 🐊🐸🐧" },
  { image: maruCoins, caption: "MARU COIN pile keeps growing 🪙🐊" },
];

// Double the array for seamless infinite scroll
const doubledMemes = [...memes, ...memes];

const MemeCarousel = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let animationId: number;
    let scrollPos = 0;
    const speed = 0.8;

    const animate = () => {
      scrollPos += speed;
      // Reset when we've scrolled through the first set
      const halfWidth = container.scrollWidth / 2;
      if (scrollPos >= halfWidth) {
        scrollPos = 0;
      }
      container.scrollLeft = scrollPos;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    // Pause on hover
    const handleMouseEnter = () => cancelAnimationFrame(animationId);
    const handleMouseLeave = () => {
      scrollPos = container.scrollLeft;
      animationId = requestAnimationFrame(animate);
    };

    container.addEventListener("mouseenter", handleMouseEnter);
    container.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      cancelAnimationFrame(animationId);
      container.removeEventListener("mouseenter", handleMouseEnter);
      container.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section className="py-16 md:py-24 overflow-hidden" style={{ background: "hsl(var(--maru-yellow))" }}>
      <div className="container mx-auto px-4 mb-8">
        <motion.h2
          className="text-4xl md:text-6xl text-center maru-heading text-foreground mb-2"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Meme Gallery 🎪
        </motion.h2>
        <motion.p
          className="text-center text-lg text-foreground/70 font-extrabold font-nunito"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          Hover to pause. Enjoy the vibes. 🐊
        </motion.p>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-hidden cursor-grab px-4"
        style={{ scrollBehavior: "auto" }}
      >
        {doubledMemes.map((meme, i) => (
          <motion.div
            key={i}
            className="flex-shrink-0 w-72 md:w-80"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: (i % memes.length) * 0.05 }}
          >
            <div
              className="rounded-2xl overflow-hidden border-[4px] border-foreground bg-card"
              style={{ boxShadow: "6px 6px 0px hsl(var(--maru-green))" }}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={meme.image}
                  alt={meme.caption}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-4 bg-card">
                <p className="font-nunito font-extrabold text-sm text-foreground text-center">
                  {meme.caption}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default MemeCarousel;
