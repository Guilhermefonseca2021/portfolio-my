import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Fonsecae.dev — Guilherme Fonseca",
    short_name: "Fonsecae.dev",
    description:
      "Portfólio de Guilherme Fonseca — engenharia de software, sistemas web e automações.",
    start_url: "/",
    display: "standalone",
    background_color: "#050615",
    theme_color: "#050615",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
