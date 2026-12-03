import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "SMASHDOWN - Voxel Demolition" }] }),
  component: Index,
});

// The game ships as a self-contained page (public/smashdown.html, unchanged), embedded full-screen.
function Index() {
  return (
    <iframe
      title="SMASHDOWN - Voxel Demolition"
      src="/smashdown.html"
      className="fixed inset-0 h-full w-full border-0"
      allow="fullscreen; pointer-lock; autoplay; keyboard-lock; xr-spatial-tracking"
    />
  );
}
