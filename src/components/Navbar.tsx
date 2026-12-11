import { useEffect, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV } from "../data/content";
import logo from "../assets/img/logo-acuaticpool.svg";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("inicio");
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40));

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    NAV.forEach((n) => { const el = document.getElementById(n.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  return (
    <motion.nav className={scrolled ? "s" : ""} initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, ease: "easeOut" }}>
      <div className="wrap nv">
        <a href="#inicio" className="logo" aria-label="ACUATICPOOL inicio"><img src={logo} alt="Logotipo ACUATICPOOL" /></a>
        <button className="burger" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <div className={`links ${open ? "o" : ""}`} onClick={() => setOpen(false)}>
          {NAV.map((n) => <a key={n.id} href={`#${n.id}`} className={active === n.id ? "on" : ""}>{n.label}</a>)}
          <motion.a href="#contacto" className="btn b1" whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }}>COTIZAR AHORA</motion.a>
        </div>
      </div>
    </motion.nav>
  );
}
