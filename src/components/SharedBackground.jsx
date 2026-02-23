export default function SharedBackground() {
  return (
    <div
      aria-hidden
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        /* place the background well beneath page content and overlays */
        zIndex: -50,
        /* ensure it doesn't intercept pointer/gesture events */
        pointerEvents: 'none',
        /* Background color only - no image */
        backgroundColor: 'transparent'
      }}
    />
  );
}