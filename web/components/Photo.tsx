import type { CSSProperties, ReactNode } from "react";

/** A photo slot. The image is a CSS layer above a warm placeholder, so a missing file just shows the placeholder
 *  (no JavaScript, no layout shift). Drop files into /public/images/... to fill it. */
export default function Photo({ src, label, className = "", children, tone = 0 }: { src: string; label: string; className?: string; children?: ReactNode; tone?: number }) {
  const style = { "--img": `url(${src})`, "--tone": tone } as CSSProperties;
  return (
    <div className={`ph t${tone % 4} ${className}`} style={style} role="img" aria-label={label}>
      <span className="ph-label">{label}<small>{src}</small></span>
      {children}
    </div>
  );
}
