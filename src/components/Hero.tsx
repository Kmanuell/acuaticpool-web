import { motion } from "framer-motion";
import ScrollVideoSection from "./ScrollVideoSection";
import video from "../assets/video/video-hero.mp4";

const up = (d: number) => ({ initial: { opacity: 0, y: 30 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: d } });

export default function Hero() {
  return (
    <ScrollVideoSection id="inicio" src={video} hero>
      <motion.h1 {...up(0.1)}>EL AGUA<br /><span>MERECE LO MEJOR.</span></motion.h1>
      <motion.p {...up(0.3)}>Creamos tu parque acuático completo: el proyecto y todo lo indispensable, con socios comerciales en China.</motion.p>
      <motion.div className="cta" {...up(0.5)}>
        <motion.a href="#proyecto" className="btn b1" whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }}>CONOCER EL PROYECTO</motion.a>
        <motion.a href="#contacto" className="btn b2" whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }}>SOLICITAR COTIZACIÓN</motion.a>
      </motion.div>
      <div className="chips">
        <span className="chip">Proyecto completo</span><span className="chip">Socios comerciales en China</span><span className="chip">Particulares y empresas</span>
      </div>
    </ScrollVideoSection>
  );
}
