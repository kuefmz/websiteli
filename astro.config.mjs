import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://websiteli.ch",
  integrations: [
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname;
        const isRootRedirect = pathname === "/";
        const isTopLevelRedirect = /^\/(?:about|blog|portfolio|partners)\/?$/.test(pathname);
        const isTopLevelWebsiteRedirect = /^\/websites\/[^/]+\/?$/.test(pathname);
        const isLegacyLocalizedServices = /^\/[a-z]{2}\/services\/?$/.test(pathname);
        const isLegacyPackages = /^\/(?:[a-z]{2}\/)?packages\/?$/.test(pathname);
        const isRedirectNamespace = /^\/(?:[a-z]{2}\/)?(?:demos|example-projects)(?:\/|$)/.test(pathname);

        // English-only pages: other languages canonicalise to /en/, so only /en/ is listed.
        const translatedServices = /\/services\/(?:business-websites|business-accounts-marketing|it-partner|internal-ai-assistants)\/?$/.test(pathname);
        const isEnglishCopy = !pathname.startsWith("/en/") && /^\/[a-z]{2}\/(?:services|industries|websites)\/[^/]+\/?$/.test(pathname) && !translatedServices;

        return !isEnglishCopy && !isRootRedirect && !isTopLevelRedirect && !isTopLevelWebsiteRedirect && !isLegacyLocalizedServices && !isLegacyPackages && !isRedirectNamespace;
      },
    }),
  ],
  vite: {
    server: {
      watch: {
        usePolling: true,
        interval: 300,
        ignored: ["**/.vercel/**", "**/dist/**", "**/.astro/**", "**/node_modules/**", "**/.git/**"],
      },
    },
  },
});
