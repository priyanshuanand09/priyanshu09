import { useEffect, useRef, useState } from "react";
import { Upload, X } from "lucide-react";

interface Props {
  storageKey: string;
  label: string;
  aspect?: string; // e.g. "aspect-square", "aspect-[4/3]"
  className?: string;
}

export function UploadSlot({ storageKey, label, aspect = "aspect-[4/3]", className = "" }: Props) {
  const [src, setSrc] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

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
          <button
            type="button"
            onClick={clear}
            aria-label="Remove image"
            className="absolute top-2 right-2 rounded-full bg-card/90 p-1.5 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
          >
            <X className="h-4 w-4" />
          </button>
        </>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="flex h-full w-full flex-col items-center justify-center gap-2 text-muted-foreground hover:bg-muted/60 transition-colors"
        >
          <Upload className="h-6 w-6 text-forest" />
          <span className="text-sm font-medium">{label}</span>
          <span className="text-xs">Click to upload</span>
        </button>
      )}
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
    </div>
  );
}