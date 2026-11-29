require('dotenv').config();

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const express = require('express');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const BOT_TOKEN = (process.env.BOT_TOKEN || '').trim();
const RAW_WEBAPP_URL = (process.env.WEBAPP_URL || process.env.RENDER_EXTERNAL_URL || '').trim();
const WEBAPP_URL = RAW_WEBAPP_URL.replace(/\/+$/, '');
const DATA_FILE = path.resolve(process.env.DATA_FILE || path.join(__dirname, 'data', 'leaderboard.json'));
const MAX_LEADERBOARD_ENTRIES = 200;

app.use(express.json({ limit: '64kb' }));
app.use(express.static(path.join(__dirname, 'public'), {
  setHeaders(res, filePath) {
    if (filePath.endsWith('.mp3')) {
      res.setHeader('Cache-Control', 'public, max-age=604800');
    } else if (filePath.endsWith('.html')) {
      res.setHeader('Cache-Control', 'no-cache');
    }
  }
}));

// ---------------------------------------------------------------------------
// Leaderboard persistence (JSON file, atomic writes)
// ---------------------------------------------------------------------------
function ensureDataDir() {
  const dir = path.dirname(DATA_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function loadLeaderboard() {
  try {
    ensureDataDir();
    if (!fs.existsSync(DATA_FILE)) {
      return [];
    }
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => item && typeof item.name === 'string' && typeof item.score === 'number')
      .map((item) => ({
        key: String(item.key || item.name.trim().toLowerCase()),
        name: String(item.name).trim().slice(0, 28),
        score: Math.max(0, Math.floor(item.score)),
        updatedAt: Number(item.updatedAt) || Date.now()
      }));
  } catch (err) {
    console.error('[leaderboard] failed to read file:', err.message);
    return [];
  }
}

let leaderboard = loadLeaderboard();

function sortLeaderboard() {
  leaderboard.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.updatedAt - b.updatedAt;
  });
  if (leaderboard.length > MAX_LEADERBOARD_ENTRIES) {
    leaderboard = leaderboard.slice(0, MAX_LEADERBOARD_ENTRIES);
  }
}

sortLeaderboard();

function saveLeaderboard() {
  try {
    ensureDataDir();
    const tmpFile = `${DATA_FILE}.tmp`;
    fs.writeFileSync(tmpFile, JSON.stringify(leaderboard, null, 2), 'utf8');
    fs.renameSync(tmpFile, DATA_FILE);
  } catch (err) {
    console.error('[leaderboard] failed to save file:', err.message);
  }
}

function serializeLeaderboard() {
  // Strictly expose ONLY rank, written channel name, and score (zero user info).
  const entries = leaderboard.map((item, idx) => ({
    rank: idx + 1,
    name: item.name,
    score: item.score
  }));
  const topScore = entries.length > 0 ? entries[0].score : 0;
  return { entries, topScore };
}

function sanitizeChannelName(raw) {
  if (typeof raw !== 'string') return '';
  return raw
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 28);
}

// ---------------------------------------------------------------------------
// API Endpoints
// ---------------------------------------------------------------------------
app.get('/health', (_req, res) => {
  res.json({ ok: true, entries: leaderboard.length });
});

app.get('/api/leaderboard', (_req, res) => {
  res.json(serializeLeaderboard());
});

app.post('/api/score', (req, res) => {
  const cleanName = sanitizeChannelName(req.body?.name);
  const rawScore = Number(req.body?.score);

  if (!cleanName) {
    return res.status(400).json({ ok: false, error: 'Channel name is required.' });
  }
  if (!Number.isFinite(rawScore) || rawScore < 0 || rawScore > 999999) {
    return res.status(400).json({ ok: false, error: 'Invalid score.' });
  }

  const score = Math.floor(rawScore);
  const key = cleanName.toLowerCase();
  const prevTopScore = leaderboard.length > 0 ? leaderboard[0].score : 0;

  const existing = leaderboard.find((item) => item.key === key);
  if (existing) {
    if (score > existing.score) {
      existing.score = score;
      existing.name = cleanName;
      existing.updatedAt = Date.now();
    }
  } else {
    leaderboard.push({
      key,
      name: cleanName,
      score,
      updatedAt: Date.now()
    });
  }

  sortLeaderboard();
  saveLeaderboard();

  const payload = serializeLeaderboard();
  const rankIndex = leaderboard.findIndex((item) => item.key === key);
  const rank = rankIndex >= 0 ? rankIndex + 1 : null;
  const isFirst = rank === 1 && score > 0 && (score > prevTopScore || prevTopScore === 0);

  return res.json({
    ok: true,
    rank,
    isFirst,
    ...payload
  });
});

// ---------------------------------------------------------------------------
// Telegram Bot Integration (Webhook on HTTPS / Polling locally)
// ---------------------------------------------------------------------------
const webhookPathSecret = BOT_TOKEN
  ? crypto.createHash('sha256').update(BOT_TOKEN).digest('hex').slice(0, 24)
  : 'disabled';
const WEBHOOK_ROUTE = `/telegram/webhook/${webhookPathSecret}`;

async function telegramApi(method, body) {
  if (!BOT_TOKEN) return null;
  const url = `https://api.telegram.org/bot${BOT_TOKEN}/${method}`;
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  const data = await response.json();
  if (!data.ok) {
    console.error(`[telegram] ${method} error:`, data.description || data);
  }
  return data;
}

async function handleTelegramUpdate(update) {
  try {
    const message = update?.message;
    if (!message || !message.chat || typeof message.text !== 'string') return;

    const text = message.text.trim();
    if (!text.startsWith('/start')) return;

    const payload = {
      chat_id: message.chat.id,
      text: 'CHOOSE A NAME'
    };

    if (WEBAPP_URL.startsWith('https://')) {
      payload.reply_markup = {
        inline_keyboard: [
          [
            {
              text: 'CHOOSE A NAME',
              web_app: { url: WEBAPP_URL }
            }
          ]
        ]
      };
    }

    await telegramApi('sendMessage', payload);
  } catch (err) {
    console.error('[telegram] update handler error:', err.message);
  }
}

app.post(WEBHOOK_ROUTE, (req, res) => {
  res.sendStatus(200);
  handleTelegramUpdate(req.body);
});

let pollingActive = false;
let lastUpdateId = 0;

async function startPolling() {
  if (pollingActive || !BOT_TOKEN) return;
  pollingActive = true;
  await telegramApi('deleteWebhook', { drop_pending_updates: false });
  console.log('[telegram] long polling started (no HTTPS WEBAPP_URL detected)');

  while (pollingActive) {
    try {
      const res = await fetch(
        `https://api.telegram.org/bot${BOT_TOKEN}/getUpdates?timeout=25&offset=${lastUpdateId + 1}`
      );
      const data = await res.json();
      if (data.ok && Array.isArray(data.result)) {
        for (const update of data.result) {
          lastUpdateId = Math.max(lastUpdateId, update.update_id);
          await handleTelegramUpdate(update);
        }
      }
    } catch (err) {
      console.error('[telegram] polling error:', err.message);
      await new Promise((r) => setTimeout(r, 3000));
    }
  }
}

async function initTelegramBot() {
  if (!BOT_TOKEN) {
    console.warn('[telegram] BOT_TOKEN not set; running Mini App server only.');
    return;
  }

  if (WEBAPP_URL.startsWith('https://')) {
    const webhookUrl = `${WEBAPP_URL}${WEBHOOK_ROUTE}`;
    await telegramApi('setWebhook', { url: webhookUrl });
    await telegramApi('setChatMenuButton', {
      menu_button: {
        type: 'web_app',
        text: 'CHOOSE A NAME',
        web_app: { url: WEBAPP_URL }
      }
    });
    console.log(`[telegram] webhook active: ${WEBAPP_URL}/telegram/webhook/***`);
  } else {
    console.warn('[telegram] WEBAPP_URL is not HTTPS. Set WEBAPP_URL on Render for WebApp button & webhook.');
    startPolling();
  }
}

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`[server] listening on port ${PORT}`);
  initTelegramBot();
});
