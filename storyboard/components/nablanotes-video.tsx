type Props = { kind: "full" | "matrix" };

export function NablaNotesVideo({ kind }: Props) {
  const full = kind === "full";
  const file = full ? "demo" : "matrix-demo";
  const label = full
    ? "NablaNotes — full product demo"
    : "From a handwritten matrix to its solution";

  return <figure className={`nablanotes-video ${full ? "demo-full" : "demo-matrix"}`}>
    <video controls playsInline preload="none" poster={`./media/nablanotes/${file}-poster.jpg`} aria-label={label}>
      <source src={`./media/nablanotes/${file}.mp4`} type="video/mp4" />
      <a href={`./media/nablanotes/${file}.mp4`}>Watch {label}</a>
    </video>
    <figcaption><span>{label}</span><span>{full ? "2:04" : "0:12"}</span></figcaption>
  </figure>;
}
