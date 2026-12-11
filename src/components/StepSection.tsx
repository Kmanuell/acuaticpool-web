import { motion } from "framer-motion";
import ScrollVideoSection from "./ScrollVideoSection";

interface Props { id: string; src: string; step: string; title: string; text: string; cta: string; primary?: boolean }

export default function StepSection({ id, src, step, title, text, cta, primary }: Props) {
  return (
    <ScrollVideoSection id={id} src={src}>
      <div className="kick">{step}</div>
      <motion.h2 className="st" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>{title}</motion.h2>
      <p>{text}</p>
      <motion.a href="#contacto" className={`btn ${primary ? "b1" : "b2"}`} whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }}>{cta}</motion.a>
    </ScrollVideoSection>
  );
}
