export default defineNuxtConfig({
  $production: {
    routeRules: {
      '/**': {
        headers: {
          'Content-Security-Policy':
            "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
          'X-Frame-Options': 'DENY',
          'X-Content-Type-Options': 'nosniff',
          'Referrer-Policy': 'strict-origin-when-cross-origin',
          'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
        },
      },
    },
  },
  devtools: { enabled: true },
  app: {
    head: {
      htmlAttrs: { lang: 'pt-BR' },
      title: 'Tarot e matriz do destino | Leituras',
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/arte/lua.svg' }],
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'Leituras de tarot Rider-Waite, baralho cigano e matriz do destino. Veja o seu mapa e agende a sua leitura.',
        },
      ],
    },
  },
  css: [
    '@fontsource/cormorant-garamond/latin-500-italic.css',
    '@fontsource/cormorant-garamond/latin-600.css',
    '@fontsource/cormorant-garamond/latin-700.css',
    '~/assets/css/main.css',
  ],
  runtimeConfig: {
    banco: '.data/clientes.db',
    proxy: false,
    public: {
      whatsapp: '5521993326786',
    },
  },
  sourcemap: false,
  compatibilityDate: '2026-12-01',
})
