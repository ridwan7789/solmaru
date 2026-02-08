import { motion } from "framer-motion";
import { XIcon, TelegramIcon, GlobeIcon } from "@/components/SocialIcons";

const socials = [
  { label: "Twitter", href: "#", icon: XIcon },
  { label: "Telegram", href: "#", icon: TelegramIcon },
  { label: "Website", href: "#", icon: GlobeIcon },
];

const CommunityCTA = () => {
  return (
    <section className="gradient-solana py-16 md:py-24 overflow-hidden relative">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          className="text-center max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-6xl maru-heading-white text-primary-foreground mb-6 leading-tight">
            This is not financial advice. 📢
            <br />
            <span className="text-maru-yellow">This is Maru life.</span> 🐊
          </h2>

          <p className="text-xl text-primary-foreground/80 font-extrabold font-nunito mb-10">
            Join the community. Be early. Be Maru.
          </p>

          <div className="flex flex-wrap gap-6 justify-center">
            {socials.map((social, i) => (
              <motion.a
                key={i}
                href={social.href}
                className="maru-btn bg-card text-foreground text-xl min-w-[160px] justify-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ y: -5, scale: 1.08 }}
              >
                <social.icon size={24} />
                <span>{social.label}</span>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CommunityCTA;
