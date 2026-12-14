import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "payload-frontend",
    compatibilityDate: "2026-12-13",
    workersDev: false,
    domains: ["payload.tf", { hostname: "previews.payload.tf", previews: true, production: false }],
    observability: {
      enabled: false,
    },
  },
});
