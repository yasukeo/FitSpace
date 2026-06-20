import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    // Niveaux de qualité utilisés par les textures décoratives (Next 16 exige
    // de déclarer toute valeur de `quality` autre que la valeur par défaut 75).
    qualities: [55, 60, 65, 75],
  },
};

export default nextConfig;
