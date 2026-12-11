import parques from "../assets/img/parques-acuaticos.jpg";
import atracciones from "../assets/img/atracciones.jpg";
import equipamiento from "../assets/img/equipamiento.jpg";
import socios from "../assets/img/socios-china.jpg";

export const NAV = [
  { id: "inicio", label: "Inicio" },
  { id: "proyecto", label: "El proyecto" },
  { id: "soluciones", label: "Soluciones" },
  { id: "nosotros", label: "Nosotros" },
  { id: "contacto", label: "Contacto" },
];

// Imágenes de ejemplo: reemplazar por fotos propias en src/assets/img
export const BENTO = [
  { cls: "c1", g: "g1", img: parques, href: "#contacto", title: "PARQUES ACUÁTICOS", text: "Un proyecto completo, de la idea al parque terminado.", cta: "CONSULTAR PROYECTO →", pos: "center" },
  { cls: "c2", g: "g2", img: atracciones, href: "#contacto", title: "ATRACCIONES", text: "Equipamiento para las atracciones del parque.", cta: "CONSULTAR →", pos: "center" },
  { cls: "c3", g: "g3", img: equipamiento, href: "#contacto", title: "EQUIPAMIENTO INDISPENSABLE", text: "Todo lo necesario para que el parque funcione.", cta: "CONSULTAR →", pos: "60% center" },
  { cls: "c4", g: "g4", img: socios, href: "#nosotros", title: "SOCIOS COMERCIALES EN CHINA", text: "Traemos desde allá lo que tu proyecto necesita.", cta: "DESCUBRIR MÁS →", pos: "center 45%" },
];

export const ZONES = [
  { title: "Toboganes", text: "Atracciones de velocidad y emoción." },
  { title: "Piscina con Olas", text: "Oleaje para disfrutar en familia." },
  { title: "Ríos Acuáticos", text: "Recorridos relajantes sobre el agua." },
  { title: "Zonas Infantiles", text: "Espacios pensados para los más pequeños." },
  { title: "Water Play", text: "Juegos de agua interactivos." },
];

export const WHY = [
  { icon: "waves", title: "Proyecto completo", text: "Reunimos todo lo necesario para crear tu parque acuático." },
  { icon: "globe", title: "Socios comerciales en China", text: "Traemos desde allá lo indispensable para tu proyecto." },
  { icon: "chat", title: "Asesoría comercial", text: "Te orientamos para elegir el equipamiento adecuado." },
  { icon: "users", title: "Particulares y empresas", text: "Atención para clientes residenciales y comerciales." },
] as const;
