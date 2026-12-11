import { motion } from "framer-motion";
import { Globe2, MessageCircle, Users, Waves } from "lucide-react";
import { WHY } from "../data/content";

const map = { waves: Waves, globe: Globe2, chat: MessageCircle, users: Users };

export default function AboutSection() {
  return (
    <section className="dark" id="nosotros"><div className="wrap">
      <div className="kick">Por qué ACUATICPOOL</div>
      <h2 className="st">TODO LO QUE NECESITA TU PARQUE ACUÁTICO.</h2>
      <div className="four">
        {WHY.map((w, i) => {
          const Icon = map[w.icon];
          return (
            <motion.div key={w.title} className="w" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}>
              <Icon strokeWidth={1.5} /><h3>{w.title}</h3><p>{w.text}</p>
            </motion.div>
          );
        })}
      </div>
    </div></section>
  );
}
