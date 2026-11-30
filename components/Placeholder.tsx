import type { CSSProperties } from "react";
import type { Work } from "@/data/site";

// Local, theme-aware placeholder art. No network, no device mockups:
// just abstract interface compositions to be swapped for real work.
export function Placeholder({
  work,
  className = "",
}: {
  work: Pick<Work, "hue" | "variant" | "name">;
  className?: string;
}) {
  const style = { "--h": work.hue } as CSSProperties;
  return (
    <div
      className={`ph ${className}`}
      style={style}
      role="img"
      aria-label={`${work.name} placeholder artwork`}
    >
      {work.variant === "dashboard" && (
        <div className="ph-inner grid grid-cols-[1fr_2fr] gap-4 p-[6%]">
          <div className="ph-card flex flex-col gap-3 p-4">
            <i className="ph-bar w-1/2" />
            {Array.from({ length: 6 }).map((_, i) => (
              <i key={i} className="ph-row" style={{ width: `${88 - i * 7}%` }} />
            ))}
          </div>
          <div className="flex flex-col gap-4">
            <div className="ph-card grid flex-1 grid-cols-3 gap-3 p-4">
              {[0, 1, 2].map((i) => (
                <div key={i} className="ph-tile">
                  <i className="ph-bar w-2/3" />
                  <i className="ph-big" />
                </div>
              ))}
            </div>
            <div className="ph-card flex flex-[1.4] items-end gap-2 p-4">
              {[40, 62, 48, 80, 56, 90, 70, 100].map((h, i) => (
                <i key={i} className="ph-col" style={{ height: `${h}%` }} />
              ))}
            </div>
          </div>
        </div>
      )}
      {work.variant === "mobile" && (
        <div className="ph-inner flex items-center justify-center gap-[5%] p-[6%]">
          {[0, 1, 2].map((i) => (
            <div key={i} className="ph-card flex h-[88%] w-[24%] flex-col gap-3 p-3" style={{ transform: `translateY(${(i - 1) * 6}%)` }}>
              <i className="ph-bar w-1/2" />
              <i className="ph-big" />
              {Array.from({ length: 4 }).map((_, k) => (
                <i key={k} className="ph-row" style={{ width: `${90 - k * 12}%` }} />
              ))}
              <i className="ph-pill mt-auto" />
            </div>
          ))}
        </div>
      )}
      {work.variant === "flow" && (
        <div className="ph-inner flex items-center justify-center gap-[3%] p-[6%]">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex w-[21%] items-center gap-[10%]">
              <div className="ph-card flex aspect-[3/4] w-full flex-col gap-2 p-3">
                <i className="ph-bar w-1/3" />
                <i className="ph-row w-4/5" />
                <i className="ph-row w-3/5" />
                <i className="ph-pill mt-auto" style={{ opacity: 0.5 + i * 0.16 }} />
              </div>
            </div>
          ))}
        </div>
      )}
      {work.variant === "system" && (
        <div className="ph-inner grid grid-cols-4 grid-rows-3 gap-3 p-[6%]">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="ph-card flex items-center justify-center p-2">
              {i % 3 === 0 ? <i className="ph-pill w-3/4" /> : i % 3 === 1 ? <i className="ph-circle" /> : <i className="ph-row w-4/5" />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
