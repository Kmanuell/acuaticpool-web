import { motion } from "framer-motion";

export default function VisualBanner() {
  return (
    <div className="vis">
      <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>
        EL EQUILIBRIO PERFECTO ENTRE AGUA, TECNOLOGÍA Y CALIDAD.
      </motion.h2>
    </div>
  );
}
