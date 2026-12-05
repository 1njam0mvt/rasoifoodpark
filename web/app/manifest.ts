import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Rasoi Food Park", short_name: "Rasoi", start_url: "/", display: "standalone",
    background_color: "#f6f1e7", theme_color: "#f6f1e7",
    icons: [192, 512].map(size => ({
      src: `/icons/rasoi-dark-${size}.png`, sizes: `${size}x${size}`, type: "image/png",
    })),
  };
}
