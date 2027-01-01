import trMonogram from "../../assets/tr-monogram.svg";

export function BrandLogo({ size = 32, showText = true, subtitle = null }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <img
        src={trMonogram}
        alt="Turf Rivalry"
        width={size}
        height={size}
        className="shrink-0 rounded-lg"
      />
      {showText && (
        <span className="flex flex-col leading-none">
          <span className="font-display font-bold tracking-tight text-ink text-sm sm:text-base">
            TURF <span className="text-team-a-light">RIVALRY</span>
          </span>
          {subtitle && (
            <span className="mt-0.5 text-[10px] uppercase tracking-wider text-ink-dim">
              {subtitle}
            </span>
          )}
        </span>
      )}
    </span>
  );
}
