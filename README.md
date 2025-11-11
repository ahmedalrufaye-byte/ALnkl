# shahinty-next-frontend

Next.js frontend for Shahinty MVP with Tailwind, Leaflet maps, Socket.io client, and Auth.

To run locally:

1. cd frontend-next
2. npm install
3. npm run dev

Set NEXT_PUBLIC_API_URL to your backend base (e.g. http://localhost:4000/api)

Notes:
- This is a scaffold. The backend must implement the matching endpoints (/api/auth, /api/orders, /api/offers, /api/trips) and a socket.io server emitting 'new_offer' to clients.
- Leaflet uses CDN images; internet connection needed for tiles.
