import { RefObject, useEffect } from "react";
import { useScroll } from "framer-motion";

/** Avanza/retrocede un <video> según el progreso de scroll de su sección (con suavizado). */
export function useScrollVideo(section: RefObject<HTMLElement>, video: RefObject<HTMLVideoElement>, disabled: boolean) {
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  useEffect(() => {
    const v = video.current;
    if (!v || disabled) return;
    let ready = false, cur = 0, raf = 0;
    const onMeta = () => { ready = true; v.pause(); };
    v.addEventListener("loadedmetadata", onMeta);
    if (v.readyState > 0) onMeta();
    const tick = () => {
      const r = section.current?.getBoundingClientRect();
      if (ready && r && r.bottom > 0 && r.top < innerHeight) {
        cur += (scrollYProgress.get() * v.duration - cur) * 0.15;
        if (Math.abs(v.currentTime - cur) > 0.01) v.currentTime = cur;
      }
      raf = requestAnimationFrame(tick);
    };
    tick();
    return () => { cancelAnimationFrame(raf); v.removeEventListener("loadedmetadata", onMeta); };
  }, [disabled]);
}
