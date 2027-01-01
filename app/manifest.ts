import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
  "name": "Budget by Koqen",
  "short_name": "Budget",
  "description": "Personal finance dashboard by Koqen",
  "id": "/",
  "start_url": "/dashboard",
  "scope": "/",
  "display": "standalone",
  "background_color": "#f7f8fa",
  "theme_color": "#0f766e",
  "orientation": "portrait-primary",
  "lang": "en",
  "categories": [
    "finance",
    "productivity"
  ],
  "icons": [
    {
      "src": "/icons/icon-192.png",
      "sizes": "192x192",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "/icons/icon-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "any"
    },
    {
      "src": "/icons/icon-512.png",
      "sizes": "512x512",
      "type": "image/png",
      "purpose": "maskable"
    },
    {
      "src": "/icons/icon-192.svg",
      "sizes": "192x192",
      "type": "image/svg+xml",
      "purpose": "any"
    },
    {
      "src": "/icons/icon-512.svg",
      "sizes": "512x512",
      "type": "image/svg+xml",
      "purpose": "any"
    }
  ],
  "shortcuts": [
    {
      "name": "Dashboard",
      "url": "/dashboard",
      "description": "Open dashboard"
    },
    {
      "name": "Transactions",
      "url": "/transactions",
      "description": "View transactions"
    },
    {
      "name": "Add transaction",
      "url": "/transactions/new",
      "description": "Add a transaction"
    }
  ]
} as MetadataRoute.Manifest;
}
