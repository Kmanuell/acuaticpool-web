import ContactForm from "./ContactForm";
import { waLink } from "../config";

export default function ContactSection() {
  const wa = waLink("Hola, me gustaría recibir información de ACUATICPOOL.");
  return (
    <section className="ct" id="contacto"><div className="wrap cg">
      <div>
        <div className="kick" style={{ color: "var(--turq)" }}>Contacto</div>
        <h2 className="st">¿BUSCAS EL EQUIPAMIENTO IDEAL PARA TU PARQUE ACUÁTICO?</h2>
        <p className="sd" style={{ opacity: 0.8 }}>Cuéntanos qué necesitas y nuestro equipo podrá orientarte.</p>
        <a className="btn b1" href={wa ?? "#contacto"} title={wa ? undefined : "Número de WhatsApp no configurado"} target={wa ? "_blank" : undefined} rel="noopener">ESCRIBIR POR WHATSAPP</a>
      </div>
      <ContactForm />
    </div></section>
  );
}
