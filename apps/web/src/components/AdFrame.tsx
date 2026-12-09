export function AdFrame({ src, height = 56 }: { src: string; height?: number }) {
  return (
    <iframe
      title="Advertisement"
      src={src}
      loading="lazy"
      referrerPolicy="no-referrer"
      sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
      style={{ border: 0, width: "100%", maxWidth: 420, height }}
    />
  );
}