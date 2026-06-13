/* eslint-disable nuxt/nuxt-config-keys-order */
// https://nuxt.com/docs/api/configuration/nuxt-config

import { fileURLToPath } from "node:url";
import vuetify, { transformAssetUrls } from "vite-plugin-vuetify";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  ssr: false,
  srcDir: "app",

  app: {
    baseURL: "/",
  },

  imports: {
    dirs: ["repositories"],
  },

  css: [
    "@/assets/sass/font.sass",
    "@/assets/sass/main.sass",
  ],

  // 1. เพิ่ม runtimeConfig สำหรับ app metadata ตามข้อกำหนด
  runtimeConfig: {
    public: {
      appVersion: process.env.NUXT_APP_VERSION || "1.0.0",
      systemName: process.env.NUXT_APP_SYSTEM_NAME || "",
      programName: process.env.NUXT_APP_PROGRAM_NAME || "",
    },
  },

  build: {
    transpile: ["vuetify"],
  },

  modules: [
    "@nuxt/eslint",
  ],

  eslint: {
    config: {
      stylistic: true,
    },
  },

  hooks: {
    "vite:extendConfig": (config) => {
      // @ts-expect-error vite plugin type
      config.plugins.push(vuetify({ autoImport: true }));
    },
    "prepare:types": ({ references }) => {
      // Ensure root-level directories resolve via ~/* path alias
      references.push({
        path: fileURLToPath(new URL("./tsconfig.root.json", import.meta.url)),
      });
    },
  },

  vite: {
    resolve: {
      alias: {
        "~/types": fileURLToPath(new URL("./app/types", import.meta.url)),
        "~/repositories": fileURLToPath(new URL("./app/repositories", import.meta.url)),
        "~/utils": fileURLToPath(new URL("./app/utils", import.meta.url)),
        "~/composables": fileURLToPath(new URL("./app/composables", import.meta.url)),
        "~/layouts": fileURLToPath(new URL("./app/layouts", import.meta.url)),
        "~/pages": fileURLToPath(new URL("./app/pages", import.meta.url)),
      },
    },

    vue: {
      template: {
        transformAssetUrls,
      },
    },

    server: {
      watch: {
        usePolling: true,
      },
    },
  },

  // nitro devProxy ปิดไว้ — ใช้ gateway nginx proxy แทน
  // ถ้าจะ dev โดยไม่ใช้ docker: เปิด devProxy ด้านล่าง
  // nitro: {
  //   devProxy: {
  //     "/api": {
  //       target: "http://localhost:3000",
  //       changeOrigin: true,
  //     },
  //   },
  // },
});
