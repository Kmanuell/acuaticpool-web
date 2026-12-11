import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { waLink } from "../config";

export default function WhatsAppButton() {
  const wa = waLink("Hola, me gustaría recibir información de ACUATICPOOL.");
  return (
    <motion.a className="wf" href={wa ?? "#contacto"} target={wa ? "_blank" : undefined} rel="noopener" aria-label="Escribir por WhatsApp"
      title={wa ? undefined : "Número de WhatsApp no configurado"}
      initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1, type: "spring" }} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
      <MessageCircle color="#fff" size={28} />
    </motion.a>
  );
}
