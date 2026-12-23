// Landing promocional de openCuria. Sitio estático para GitHub Pages (https://4brewebs.github.io/opencuria-web/).
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://4brewebs.github.io',
  base: '/opencuria-web',
  trailingSlash: 'always',
  output: 'static',
  i18n: {
    locales: ['es', 'en'],
    defaultLocale: 'es',
    routing: { prefixDefaultLocale: false },
  },
  build: { inlineStylesheets: 'always' },
  // Sin data: URIs para fuentes pequeñas: así font-src 'self' basta.
  vite: { build: { assetsInlineLimit: 0 } },
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'none'",
        "object-src 'none'",
        "base-uri 'none'",
        "form-action 'none'",
      ],
    },
  },
});
