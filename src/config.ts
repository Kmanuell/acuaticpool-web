// Datos comerciales configurables (no inventar: completar con los reales)
export const CONFIG = { whatsapp: "", email: "", instagram: "", legal: "", year: 2026 };

export const waLink = (text: string) =>
  CONFIG.whatsapp ? `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}` : null;
