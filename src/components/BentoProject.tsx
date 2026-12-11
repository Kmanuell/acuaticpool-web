import { motion } from "framer-motion";
import { Globe2, Waves, Settings2, Zap } from "lucide-react";
import { BENTO } from "../data/content";

const icons = [Waves, Zap, Settings2, Globe2];

export default function BentoProject() {
  return (
    <section id="proyecto"><div className="wrap">
      <div className="kick">El proyecto</div>
      <h2 className="st">TU PARQUE ACUÁTICO, COMPLETO.</h2>
      <p className="sd">Nos encargamos del proyecto completo y traemos todo lo indispensable desde nuestros socios comerciales en China.</p>
      <div className="bento">
        {BENTO.map((b, i) => {
          const Icon = icons[i];
          return (
            <motion.a key={b.title} href={b.href} className={`bc ${b.cls}`} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, delay: i * 0.08 }} whileHover={{ y: -4 }}>
              <div className={`bg ${b.g}`} style={{ background: `url(${b.img}) ${b.pos}/cover` }} />
              <Icon className="ic" strokeWidth={1.5} />
              <h3>{b.title}</h3><p>{b.text}</p><span className="go">{b.cta}</span>
            </motion.a>
          );
        })}
      </div>
    </div></section>
  );
}
