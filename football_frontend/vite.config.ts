import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(() => {

  // const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [react()],

    // server: {
    //   proxy: {
    //     "/api": {
    //       target: env.VITE_API_PROXY_TARGET
    //     },
    //     "/logos": {
    //       target: env.VITE_API_PROXY_TARGET
    //     }
    //   }
    // }
  };
});
