import { CSSProperties } from "react";
import { ZONES } from "../data/content";
import example from "../assets/img/parques-acuaticos.jpg"; // imagen de ejemplo: una por categoría cuando haya fotos

export default function GlassMarquee() {
  const cards = [...ZONES, ...ZONES]; // duplicado para el bucle continuo
  return (
    <section className="mq" aria-label="Qué podemos crear" style={{ "--ex": `url(${example})` } as CSSProperties}>
      <div className="wrap"><div className="kick">Qué creamos</div><h2 className="st">ATRACCIONES Y ZONAS PARA TU PARQUE.</h2></div>
      <div className="mqw"><div className="mqt">
        {cards.map((z, i) => {
          const clone = i >= ZONES.length;
          return (
            <article key={i} className="gc" aria-hidden={clone || undefined}>
              <div className="im" role="img" aria-label={`Imagen de ejemplo: ${z.title}`} />
              <h3>{z.title}</h3><p>{z.text}</p>
              <a className="nm" href="#contacto" tabIndex={clone ? -1 : undefined}>CONSULTAR</a>
            </article>
          );
        })}
      </div></div>
    </section>
  );
}
