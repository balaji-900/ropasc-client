# RoPaSc Client

Frontend for the RoPaSc multiplayer Rock Paper Scissors game.

## Setup

```bash
npm install
```

## Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_SOCKET_URL=http://localhost:5000
```

For production, set to your Render backend URL.

## Run

```bash
# Development
npm run dev

# Production build
npm run build
npm start
```

## Deployment (Netlify)

1. Push this directory to a GitHub repository
2. Connect to [Netlify](https://netlify.com)
3. Set:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `.next`
   - **Environment Variable**: `NEXT_PUBLIC_SOCKET_URL=https://your-render-backend.onrender.com`
4. Install the `@netlify/plugin-nextjs` plugin (configured in `netlify.toml`)

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage with hero, about, developer sections |
| `/create-room` | Create a new game room |
| `/join-room` | Join an existing room |
| `/game/[roomCode]` | Game arena |
