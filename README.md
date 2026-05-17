# layout-agent

A layout transformation application with a React + Vite client and an Express server. The client displays a portrait 9:16 design preview and posts layout change instructions to the server, which routes them to OpenAI.

## Project structure

- `client/` - React app built with Vite
- `server/` - Node/Express API server

## Prerequisites

- Node.js 18+
- npm
- OpenAI API key

## Setup

1. Install server dependencies

```bash
cd layout-agent/server
npm install
```

2. Install client dependencies

```bash
cd ../client
npm install
```

3. Create the server `.env`

In `layout-agent/server/.env`:

```bash
OPENAI_API_KEY=your_openai_api_key_here
PORT=3001
```

## Run the project

### Start the server

```bash
cd layout-agent/server
npm run dev
```

### Start the client

```bash
cd layout-agent/client
npm run dev
```

The client should open in the browser and connect to the server at `http://localhost:3001`.

## Notes

- The server uses the official OpenAI client and requires a valid `OPENAI_API_KEY`.
- The client renders a 9:16 portrait layout preview and shows the layout JSON below it.
- If the server is started from the wrong folder, npm will fail because `package.json` is not present in the current directory.

## Troubleshooting

- `npm ERR! enoent Could not read package.json` — run commands from the correct folder, such as `layout-agent/server` or `layout-agent/client`.
- `Missing credentials` — set `OPENAI_API_KEY` in `layout-agent/server/.env`.

## File locations

- `layout-agent/client/src/App.jsx` — main client UI
- `layout-agent/server/index.js` — server entry point
- `layout-agent/server/routes/chat.js` — chat route and OpenAI integration
- `layout-agent/client/src/data/initialLayout.json` — default 9:16 layout data
