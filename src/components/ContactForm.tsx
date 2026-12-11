import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { waLink } from "../config";

type Errors = Partial<Record<"nombre" | "email" | "tel" | "msg", string>>;

export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState("");

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const err: Errors = {};
    if (!d.nombre?.trim()) err.nombre = "Campo obligatorio";
    if (!d.email?.trim()) err.email = "Campo obligatorio";
    else if (!/^\S+@\S+\.\S+$/.test(d.email)) err.email = "Correo no válido";
    if (!d.tel?.trim()) err.tel = "Campo obligatorio";
    else if (!/^[+\d][\d\s()-]{6,}$/.test(d.tel)) err.tel = "Teléfono no válido";
    if (!d.msg?.trim()) err.msg = "Campo obligatorio";
    setErrors(err);
    if (Object.keys(err).length) return setStatus("Revisa los campos marcados.");
    const text = `Hola, soy ${d.nombre}${d.empresa ? ` (${d.empresa})` : ""}. Consulta: ${d.tipo}. Proyecto: ${d.prod || "-"}. ${d.msg}. Correo: ${d.email}. Tel: ${d.tel}.`;
    const link = waLink(text);
    if (link) { window.open(link, "_blank", "noopener"); setStatus("Abrimos WhatsApp con tu consulta lista para enviar."); }
    else setStatus("Los datos son válidos, pero aún no hay canal de envío configurado (WhatsApp o backend).");
  };

  const Err = ({ k }: { k: keyof Errors }) => <span className="err">{errors[k]}</span>;
  return (
    <motion.form noValidate onSubmit={submit} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
      <label className="fl">Nombre<input name="nombre" autoComplete="name" /><Err k="nombre" /></label>
      <label className="fl">Empresa (opcional)<input name="empresa" autoComplete="organization" /></label>
      <label className="fl">Correo electrónico<input name="email" type="email" autoComplete="email" /><Err k="email" /></label>
      <label className="fl">Teléfono<input name="tel" type="tel" autoComplete="tel" /><Err k="tel" /></label>
      <label className="fl">Tipo de consulta
        <select name="tipo"><option>Cotización de proyecto</option><option>Asesoría</option><option>Parque comercial</option><option>Otro</option></select>
      </label>
      <label className="fl">Tipo de proyecto<input name="prod" /></label>
      <label className="fl full">Mensaje<textarea name="msg" rows={4} /><Err k="msg" /></label>
      <motion.button className="btn b1" type="submit" whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }}>SOLICITAR COTIZACIÓN</motion.button>
      <div id="msg" role="status">{status}</div>
    </motion.form>
  );
}
