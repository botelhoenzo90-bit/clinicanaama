import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

type WoundImageProps = {
  src: string | undefined;
  alt: string;
  className?: string;
  loading?: "eager" | "lazy";
};

export function WoundImage({ src, alt, className = "", loading = "lazy" }: WoundImageProps) {
  const [revealed, setRevealed] = useState(false);

  return (
    <>
      <img src={src} alt={alt} loading={loading} className={`${className} wound-image${revealed ? "" : " is-concealed"}`} />
      <button
        type="button"
        className={`wound-image-toggle${revealed ? " is-revealed" : ""}`}
        aria-label={`${revealed ? "Ocultar" : "Mostrar"} imagem: ${alt}`}
        aria-pressed={revealed}
        onClick={() => setRevealed((current) => !current)}
      >
        <span className="wound-image-prompt">
          {revealed ? <EyeOff size={20} aria-hidden="true" /> : <Eye size={24} aria-hidden="true" />}
          <strong>{revealed ? "Ocultar imagem" : "Imagem de ferida"}</strong>
          {!revealed && <span>Clique para mostrar</span>}
        </span>
      </button>
    </>
  );
}