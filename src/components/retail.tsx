"use client";
import { useEffect, useState } from "react";
import { useStore } from "./store";
import { api } from "@/lib/api";
const themes = [
  "citron",
  "marron",
  "violet",
  "olive",
  "bordeaux",
  "nuit",
  "terracotta",
  "petrole",
];
const themeNames: Record<string, string> = {
  nuit: "Bleu nuit",
  petrole: "Bleu pétrole",
};
export function ThemeSwitcher() {
  const { user } = useStore();
  const [theme, setTheme] = useState("citron");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    let active=true;
    const load=()=>{ void api<{theme:string}>("/appearance").then(({theme})=>{
      if(active && themes.includes(theme)) {setTheme(theme);document.documentElement.dataset.theme=theme;}
    }).catch(()=>{}); };
    load();
    const focus=()=>load();
    window.addEventListener("focus",focus);
    return ()=>{active=false;window.removeEventListener("focus",focus);};
  }, []);
  if (user?.role !== "admin") return null;
  return (
    <div className="theme-picker" aria-label="Couleur de la boutique">
      <span>Couleur de la boutique</span>
      {themes.map((t) => (
        <button
          key={t}
          aria-label={"Thème " + (themeNames[t] || t)}
          aria-pressed={theme === t}
          title={themeNames[t] || t}
          className={"theme-dot " + t}
          disabled={busy}
          onClick={async () => {
            setBusy(true);setError("");
            try {
              const saved=await api<{theme:string}>("/admin/appearance",{method:"PUT",body:JSON.stringify({theme:t})});
              setTheme(saved.theme);document.documentElement.dataset.theme=saved.theme;
            } catch(e) {setError((e as Error).message);}
            finally {setBusy(false);}
          }}
        >
          <i />
          {themeNames[t] || t}
        </button>
      ))}
      {error && <span role="alert">{error}</span>}
    </div>
  );
}
export function FashionImage({
  src,
  alt,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const match = src.match(/^\/pieces\/(robe|ensemble|haut|jupe)-[^/]+\.svg$/);
  if (!match)
    return (
      <img
        className={className}
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
      />
    );
  const pos: Record<string, string> = {
    robe: "0% 0%",
    ensemble: "100% 0%",
    haut: "0% 100%",
    jupe: "100% 100%",
  };
  return (
    <span role="img" aria-label={alt} className={"fashion-image " + className}>
      <span
        className="fashion-sprite"
        style={{
          backgroundImage:
            "url(/editorial/collection-" +
            (src.includes("-noir") ? "noir-" : "") +
            "pletosie.png)",
          backgroundPosition: pos[match[1]],
        }}
      />
    </span>
  );
}
