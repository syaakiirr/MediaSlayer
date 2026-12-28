/** Plays /media/<name>.mp4 with /media/<name>.webp as its poster. */
export function ReelVideo({ name, label }: { name: string; label: string }) {
  return (
    <video
      controls
      playsInline
      preload="none"
      poster={`/media/${name}.webp`}
      aria-label={label}
      className="h-full w-full object-cover"
    >
      <source src={`/media/${name}.mp4`} type="video/mp4" />
    </video>
  )
}
