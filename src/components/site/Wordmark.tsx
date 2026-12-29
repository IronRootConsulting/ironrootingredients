interface WordmarkProps {
  tone?: "light" | "dark";
  withTagline?: boolean;
}

export function Wordmark({ tone = "dark", withTagline = true }: WordmarkProps) {
  const primary = tone === "light" ? "text-white" : "text-navy";
  const secondary = tone === "light" ? "text-steel" : "text-steel";

  return (
    <div className="leading-none">
      <div className={`font-sans text-lg font-bold tracking-[0.18em] ${primary}`}>IRONROOT</div>
      <div className={`mt-1 font-sans text-[0.6rem] font-medium tracking-[0.42em] ${secondary}`}>
        INGREDIENTS
      </div>
      {withTagline ? (
        <div className="mt-2 mono-label text-[0.55rem] tracking-[0.2em] text-steel">
          Independent Manufacturer Representative
        </div>
      ) : null}
    </div>
  );
}
