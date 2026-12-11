import { CONFIG, waLink } from "../config";
import logo from "../assets/img/logo-acuaticpool.svg";

export default function Footer() {
  return (
    <footer><div className="wrap">
      <div className="fg">
        <div><div className="logo" style={{ display: "inline-flex", marginBottom: 14 }}><img src={logo} alt="ACUATICPOOL" /></div><p>Proyectos de parques acuáticos completos.</p></div>
        <div><h4>Navegación</h4><a href="#inicio">Inicio</a><a href="#proyecto">El proyecto</a><a href="#soluciones">Soluciones</a><a href="#contacto">Contacto</a></div>
        <div><h4>Proyecto</h4><a href="#proyecto">Parques acuáticos</a><a href="#nosotros">Socios en China</a></div>
        <div><h4>Contacto</h4>
          <a href={waLink("Hola, me gustaría recibir información de ACUATICPOOL.") ?? "#contacto"}>WhatsApp</a>
          <a href={CONFIG.email ? `mailto:${CONFIG.email}` : "#contacto"}>Correo</a>
          <a href={CONFIG.instagram || "#"}>Redes sociales</a>
        </div>
      </div>
      <div className="cp">© {CONFIG.year} ACUATICPOOL. Todos los derechos reservados. {CONFIG.legal}</div>
    </div></footer>
  );
}
