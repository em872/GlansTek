import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, "index.html"),
        tjanster: resolve(__dirname, "tjanster.html"),
        prislista: resolve(__dirname, "prislista.html"),
        om: resolve(__dirname, "om.html"),
        kontakt: resolve(__dirname, "kontakt.html"),
        omOssAlias: resolve(__dirname, "om-oss.html"),
      },
    },
  },
});
