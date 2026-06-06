import { useEffect, useRef, useState } from "react";
import { Upload, X, ImageIcon } from "lucide-react";

interface Props {
  storageKey: string;
  label: string;
  placeholderLabel?: string;
  aspect?: string;
  className?: string;
}

function useOwnerMode() {
  const [owner, setOwner] = useState(false);
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get("owner") === "1") localStorage.setItem("owner-mode", "1");
      if (params.get("owner") === "0") localStorage.removeItem("owner-mode");
      setOwner(localStorage.getItem("owner-mode") === "1");
    } catch {}
  }, []);
  return owner;
}

export function UploadSlot({
  storageKey,
  label,
  placeholderLabel = "Project Image",
  aspect = "aspect-[4/3]",
  className = "",
}: Props) {
  const [src, setSrc] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const owner = useOwnerMode();

  useEffect(() => {
    try {
      const v = localStorage.getItem(storageKey);
      if (v) setSrc(v);
    } catch {}
  }, [storageKey]);

  const onFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      setSrc(dataUrl);
      try { localStorage.setItem(storageKey, dataUrl); } catch {}
    };
    reader.readAsDataURL(file);
  };

  const clear = () => {
    setSrc(null);
    try { localStorage.removeItem(storageKey); } catch {}
  };

  return (
    <div className={`relative group ${aspect} w-full overflow-hidden rounded-2xl border border-border bg-beige ${className}`}>
      {src ? (
        <>
          <img src={src} alt={label} className="h-full w-full object-cover" loading="lazy" />
          {owner && (
            <button
              type="button"
              onClick={clear}
              aria-label="Remove image"
              className="absolute top-2 right-2 rounded-full bg-card/90 p-1.5 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </>
      ) : owner ? (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground hover:bg-muted/60 transition-colors"
        >
          <Upload className="h-6 w-6 text-forest" />
          <span className="text-sm font-medium">{label}</span>
          <span className="text-xs">Click to upload</span>
        </button>
      ) : (
        <div
          role="img"
          aria-label={placeholderLabel}
          className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-beige to-background text-muted-foreground/70 select-none"
        >
          <div className="h-12 w-12 rounded-2xl bg-card/70 border border-border grid place-items-center text-forest/60">
            <ImageIcon className="h-5 w-5" />
          </div>
          <span className="text-xs uppercase tracking-[0.18em] font-medium">{placeholderLabel}</span>
        </div>
      )}
      {owner && (
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) onFile(f);
          }}
        />
      )}
    </div>
  );
}