import { ReactNode, useEffect, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useScrollVideo } from "../hooks/useScrollVideo";

function Portal() {
  const x = useMotionValue(0), y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 60, damping: 20 }), sy = useSpring(y, { stiffness: 60, damping: 20 });
  useEffect(() => {
    if (!matchMedia("(pointer:fine)").matches) return;
    const move = (e: MouseEvent) => { x.set((e.clientX / innerWidth - 0.5) * 30); y.set((e.clientY / innerHeight - 0.5) * 20); };
    addEventListener("mousemove", move);
    return () => removeEventListener("mousemove", move);
  }, []);
  return (
    <div className="portal" aria-hidden="true">
      <motion.div style={{ x: sx, y: sy, position: "absolute", inset: 0 }}>
        <div className="ring" /><div className="ring" /><div className="ring" /><div className="core" />
      </motion.div>
    </div>
  );
}

const Waves = () => (
  <div className="wvs" aria-hidden="true">
    <div className="wv w2"><svg viewBox="0 0 2400 84" preserveAspectRatio="none"><path d="M0 40Q200 0 400 40T800 40T1200 40T1600 40T2000 40T2400 40V84H0Z" /></svg></div>
    <div className="wv"><svg viewBox="0 0 2400 74" preserveAspectRatio="none"><path d="M0 38Q150 6 300 38T600 38T900 38T1200 38T1500 38T1800 38T2100 38T2400 38V74H0Z" /></svg></div>
  </div>
);

interface Props { id: string; src: string; hero?: boolean; children: ReactNode }

/** Sección alta con video "pegajoso" cuyo avance depende del scroll. */
export default function ScrollVideoSection({ id, src, hero, children }: Props) {
  const section = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduce = !!useReducedMotion();
  useScrollVideo(section, video, reduce);
  return (
    <section ref={section} id={id} className={`hero ${hero ? "" : "vsec"}`}>
      <div className="hin">
        <video ref={video} className="hv" src={src} muted playsInline preload="auto" aria-hidden="true" />
        <div className="rays" aria-hidden="true" /><div className="rays r2" aria-hidden="true" />
        {hero && <Portal />}
        <div className="wrap">{children}</div>
        {hero && <><div className="scroll" aria-hidden="true" /><Waves /></>}
      </div>
    </section>
  );
}
