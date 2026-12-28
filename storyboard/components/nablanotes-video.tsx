type Props = { kind: "full" | "matrix" };

export function NablaNotesVideo({ kind }: Props) {
  const full = kind === "full";
  const file = full ? "demo" : "matrix-demo";
  const label = full
    ? "NablaNotes — full product demo"
    : "From a handwritten matrix to its solution";
  // The 12-second clip is silent, so it loops inline like a GIF; the full demo
  // waits for a tap. Reduced-motion visitors get controls and no autoplay.
  const loop =
    !full && !matchMedia("(prefers-reduced-motion: reduce)").matches;

  return <figure className={`nablanotes-video ${full ? "demo-full" : "demo-matrix"}`}>
    <video
      // React omits the `muted` attribute, which makes browsers (iOS Safari
      // included) refuse autoplay; set it on the element before playing.
      ref={(el) => {
        if (el && loop) {
          el.muted = true;
          el.play().catch(() => {});
        }
      }}
      controls={!loop}
      playsInline
      preload={loop ? "auto" : "none"}
      autoPlay={loop}
      muted={loop}
      loop={loop}
      poster={`./media/nablanotes/${file}-poster.jpg`}
      aria-label={label}
    >
      {/* Phones get a 720p encode (about 40% of the 1080p file size). */}
      <source src={`./media/nablanotes/${file}-720.mp4`} type="video/mp4" media="(max-width: 767px)" />
      <source src={`./media/nablanotes/${file}.mp4`} type="video/mp4" />
      <a href={`./media/nablanotes/${file}.mp4`}>Watch {label}</a>
    </video>
    <figcaption><span>{label}</span><span>{full ? "2:04" : "0:12"}</span></figcaption>
  </figure>;
}
