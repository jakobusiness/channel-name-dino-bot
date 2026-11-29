# CHOOSE A DECENT NAME FOR THE CHANNEL — Telegram Bot & Dino Mini App

A Telegram Bot + Mini App game to decide your channel's name:
- Press `/start` in the bot -> replies only **`CHOOSE A NAME`** with the Mini App button.
- Inside the Mini App:
  - Header: **`CHOOSE A DECENT NAME FOR THE CHANNEL`**
  - **Top 40%**: Live ranking of the best channel names (strictly **only** the written channel names — no usernames or avatars).
  - **Bottom 60%**: Authentic Chrome Dinosaur game (pixel-art T-Rex, cacti, pterodactyls, day/night cycle, ducking, classic 8-bit sounds).
  - **Hit #1 Mode**: The instant you take #1, triggers an epic crown/particle/shockwave animation, Telegram haptic vibration, subtle screen shake, and loops **SEM DEMORA SLOWED** phonk until your run ends.

## Deploy to Render

1. Connect this GitHub repository in **Render** -> **New +** -> **Web Service** (or **Blueprint** using `render.yaml`).
2. Render automatically uses:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Health Check Path**: `/health`
3. Add Environment Variables in Render:
   - `BOT_TOKEN` = your Telegram Bot token from `@BotFather`
   - `WEBAPP_URL` = your Render service HTTPS URL (e.g. `https://your-service.onrender.com`) — Render also provides `RENDER_EXTERNAL_URL` automatically.
4. Once deployed, open your bot on Telegram and press `/start`.

## Local Development

```bash
cp .env.example .env
# Fill BOT_TOKEN in .env
npm install
npm start
```

Open `http://localhost:3000` in your browser to play and test the Mini App.
