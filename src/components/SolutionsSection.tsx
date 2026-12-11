import { motion } from "framer-motion";
import commercial from "../assets/img/proyectos-comerciales.jpg";

const card = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.7 } };

export default function SolutionsSection() {
  return (
    <section id="soluciones"><div className="wrap">
      <div className="kick">Soluciones</div>
      <h2 className="st" style={{ marginBottom: 34 }}>PARA CADA CLIENTE.</h2>
      <div className="two">
        <motion.div className="sc2" style={{ background: "linear-gradient(135deg,#21d4c4,#0a5f7a)" }} {...card}>
          <h3>PROYECTOS PARTICULARES</h3><p>Un parque acuático pensado para tu terreno y tu idea.</p>
          <a href="#contacto" className="btn b1" style={{ alignSelf: "flex-start" }}>CONSULTAR PROYECTO</a>
        </motion.div>
        <motion.div className="sc2" style={{ background: `url(${commercial}) center/cover` }} {...card}>
          <h3>PROYECTOS COMERCIALES</h3><p>Parques acuáticos y recreativos para negocios.</p>
          <a href="#contacto" className="btn b2" style={{ alignSelf: "flex-start" }}>CONSULTAR SOLUCIONES</a>
        </motion.div>
      </div>
    </div></section>
  );
}
