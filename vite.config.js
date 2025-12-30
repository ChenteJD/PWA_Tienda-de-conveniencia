import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      devOptions: {
        enabled: true
      },
      manifest: {
        name: 'Aplicación de productos',
        short_name: 'PWA',
        description: 'Aplicación de productos',
        theme_color: '#000000ff',
        icons: [
          {
            src: 'grocery.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: 'Icon_App_512x512.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: 'grocery.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ],
        screenshots: [
          {
            src: 'grocery.png',
            sizes: '512x512',
            type: 'image/png',
            form_factor: 'wide',
            label: 'Escritorio'
          },
          {
            src: 'grocery.png',
            sizes: '512x512',
            type: 'image/png',
            label: 'Móvil'
          }
        ]
      }
    })
  ],
  server: {
    port: 5175,
  },
})
