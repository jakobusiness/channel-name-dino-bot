(() => {
  'use strict';

  // =========================================================================
  // TELEGRAM WEBAPP INIT
  // =========================================================================
  const tg = window.Telegram?.WebApp || null;
  if (tg) {
    try {
      tg.ready();
      tg.expand();
      if (typeof tg.disableVerticalSwipes === 'function') {
        tg.disableVerticalSwipes();
      }
    } catch (_) {}
  }

  // =========================================================================
  // DOM ELEMENTS
  // =========================================================================
  const appEl = document.getElementById('app');
  const channelNameInput = document.getElementById('channelNameInput');
  const lockNameBtn = document.getElementById('lockNameBtn');
  const rankingListEl = document.getElementById('rankingList');
  const targetBeatLabel = document.getElementById('targetBeatLabel');
  const gameSection = document.getElementById('gameSection');
  const dinoCanvas = document.getElementById('dinoCanvas');
  const fxCanvas = document.getElementById('fxCanvas');
  const firstBanner = document.getElementById('firstBanner');
  const firstNameBanner = document.getElementById('firstNameBanner');
  const duckBtn = document.getElementById('duckBtn');
  const startHint = document.getElementById('startHint');
  const phonkAudio = document.getElementById('phonkAudio');

  // =========================================================================
  // STATE
  // =========================================================================
  let leaderboardEntries = [];
  let serverTopScore = 0;
  let currentChannelName = (localStorage.getItem('channel_name_choice') || '').trim();
  let hasHitFirstThisRun = false;
  let audioUnlocked = false;
  let hapticInterval = null;
  let lastLiveRenderScore = -1;

  if (currentChannelName) {
    channelNameInput.value = currentChannelName;
  }

  // =========================================================================
  // AUDIO & HAPTICS (PHONK: SEM DEMORA SLOWED + LOOP + VIBRATION)
  // =========================================================================
  phonkAudio.loop = true;

  // Extra guarantee: if track ends because player goes too far, play it again immediately
  phonkAudio.addEventListener('ended', () => {
    if (hasHitFirstThisRun && game.state === 'PLAYING') {
      phonkAudio.currentTime = 0;
      phonkAudio.play().catch(() => {});
    }
  });

  function unlockPhonkAudio() {
    if (audioUnlocked) return;
    audioUnlocked = true;
    const prevVol = phonkAudio.volume;
    phonkAudio.volume = 0;
    const playPromise = phonkAudio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          phonkAudio.pause();
          phonkAudio.currentTime = 0;
          phonkAudio.volume = prevVol || 1;
        })
        .catch(() => {
          audioUnlocked = false;
          phonkAudio.volume = prevVol || 1;
        });
    }
  }

  function triggerHapticImpact(style = 'heavy') {
    try {
      if (tg?.HapticFeedback) {
        if (style === 'success') {
          tg.HapticFeedback.notificationOccurred('success');
        } else {
          tg.HapticFeedback.impactOccurred(style);
        }
      }
    } catch (_) {}

    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        if (style === 'success') {
          navigator.vibrate([90, 40, 140, 40, 220]);
        } else if (style === 'heavy') {
          navigator.vibrate(55);
        } else {
          navigator.vibrate(25);
        }
      } catch (_) {}
    }
  }

  function startFirstPlaceMode() {
    if (hasHitFirstThisRun) return;
    hasHitFirstThisRun = true;

    // 1. Visual celebration + A LIL BIT SHAKING
    appEl.classList.add('phonk-mode', 'phonk-shake', 'phonk-flash');
    setTimeout(() => appEl.classList.remove('phonk-flash'), 600);

    firstNameBanner.textContent = currentChannelName;
    firstBanner.classList.remove('show');
    void firstBanner.offsetWidth; // restart CSS animation
    firstBanner.classList.add('show');

    // 2. Canvas FX (shockwave, confetti explosion, dino neon aura & trail)
    game.setPhonkMode(true);

    // 3. Vibration burst + subtle rhythmic pulse
    triggerHapticImpact('success');
    clearInterval(hapticInterval);
    hapticInterval = setInterval(() => {
      if (!hasHitFirstThisRun || game.state !== 'PLAYING') {
        clearInterval(hapticInterval);
        hapticInterval = null;
        return;
      }
      triggerHapticImpact('medium');
    }, 680);

    // 4. Play SEM DEMORA SLOWED on infinite loop
    phonkAudio.loop = true;
    phonkAudio.volume = 1;
    phonkAudio.currentTime = 0;
    phonkAudio.play().catch(() => {});
  }

  function stopFirstPlaceMode() {
    hasHitFirstThisRun = false;
    appEl.classList.remove('phonk-mode', 'phonk-shake', 'phonk-flash');
    firstBanner.classList.remove('show');
    game.setPhonkMode(false);

    if (hapticInterval) {
      clearInterval(hapticInterval);
      hapticInterval = null;
    }

    try {
      phonkAudio.pause();
      phonkAudio.currentTime = 0;
    } catch (_) {}
  }

  // =========================================================================
  // LEADERBOARD API & RENDERING (ONLY WRITTEN CHANNEL NAMES)
  // =========================================================================
  function getThresholdToBeatFirst() {
    // If leaderboard has entries, beat the #1 score; if empty, hit 100 to claim #1 with style
    return serverTopScore > 0 ? serverTopScore : 100;
  }

  function renderRanking(liveScore = 0, isPlaying = false) {
    // Build display list combining server entries with current live run
    const merged = leaderboardEntries.map((e) => ({
      name: e.name,
      score: e.score,
      isMe: currentChannelName && e.name.toLowerCase() === currentChannelName.toLowerCase()
    }));

    if (isPlaying && currentChannelName && liveScore > 0) {
      const idx = merged.findIndex((e) => e.name.toLowerCase() === currentChannelName.toLowerCase());
      if (idx >= 0) {
        if (liveScore > merged[idx].score) {
          merged[idx].score = liveScore;
        }
        merged[idx].isMe = true;
      } else {
        merged.push({ name: currentChannelName, score: liveScore, isMe: true });
      }
      merged.sort((a, b) => b.score - a.score);
    }

    const beatTarget = getThresholdToBeatFirst();
    targetBeatLabel.textContent =
      hasHitFirstThisRun && isPlaying
        ? '👑 YOU ARE #1'
        : `BEAT ${String(beatTarget).padStart(4, '0')}`;

    if (merged.length === 0) {
      rankingListEl.innerHTML = '<li class="ranking-empty">NO NAMES YET — RUN TO CLAIM #1</li>';
      return;
    }

    const fragment = document.createDocumentFragment();
    merged.slice(0, 50).forEach((entry, index) => {
      const rank = index + 1;
      const li = document.createElement('li');
      li.className = 'ranking-item';
      if (rank === 1) li.classList.add('rank-1');
      if (entry.isMe) li.classList.add('is-me');

      const badge = document.createElement('span');
      badge.className = 'rank-badge';
      badge.textContent = rank === 1 ? '👑#1' : `#${rank}`;

      const nameSpan = document.createElement('span');
      nameSpan.className = 'rank-name';
      nameSpan.textContent = entry.name;

      // ONLY rank and the written channel name (no usernames, no user IDs, no clutter)
      li.appendChild(badge);
      li.appendChild(nameSpan);
      fragment.appendChild(li);
    });

    rankingListEl.innerHTML = '';
    rankingListEl.appendChild(fragment);
  }

  async function fetchLeaderboard() {
    try {
      const res = await fetch('/api/leaderboard', { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.entries)) {
        leaderboardEntries = data.entries;
        serverTopScore = Number(data.topScore) || 0;
        renderRanking(game ? game.score : 0, game ? game.state === 'PLAYING' : false);
      }
    } catch (_) {}
  }

  async function submitScore(name, score) {
    if (!name || score <= 0) return;
    try {
      const res = await fetch('/api/score', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, score })
      });
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.entries)) {
        leaderboardEntries = data.entries;
        serverTopScore = Number(data.topScore) || 0;
        renderRanking(game ? game.score : 0, game ? game.state === 'PLAYING' : false);
      }
    } catch (_) {}
  }

  // =========================================================================
  // CHANNEL NAME INPUT
  // =========================================================================
  function commitChannelName() {
    const cleaned = channelNameInput.value.replace(/\s+/g, ' ').trim().slice(0, 28);
    channelNameInput.value = cleaned;
    currentChannelName = cleaned;
    if (cleaned) {
      localStorage.setItem('channel_name_choice', cleaned);
      channelNameInput.classList.remove('input-error');
      channelNameInput.blur();
      triggerHapticImpact('light');
    } else {
      channelNameInput.classList.add('input-error');
      channelNameInput.focus();
      setTimeout(() => channelNameInput.classList.remove('input-error'), 400);
    }
    renderRanking(game ? game.score : 0, game ? game.state === 'PLAYING' : false);
    return Boolean(cleaned);
  }

  lockNameBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    commitChannelName();
  });

  channelNameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      commitChannelName();
    }
  });

  channelNameInput.addEventListener('input', () => {
    currentChannelName = channelNameInput.value.replace(/\s+/g, ' ').trim().slice(0, 28);
    if (currentChannelName) {
      localStorage.setItem('channel_name_choice', currentChannelName);
    }
  });

  // =========================================================================
  // INITIALIZE DINO GAME
  // =========================================================================
  const game = new window.ChromeDinoGame(dinoCanvas, fxCanvas, {
    canStart() {
      const valid = commitChannelName();
      if (!valid) {
        startHint.textContent = 'TYPE A CHANNEL NAME FIRST!';
        startHint.classList.remove('hidden');
      }
      return valid;
    },
    onRunStart() {
      stopFirstPlaceMode();
      startHint.classList.add('hidden');
      lastLiveRenderScore = 0;
      renderRanking(0, true);
    },
    onScore(score) {
      const target = getThresholdToBeatFirst();
      const beatFirst = serverTopScore > 0 ? score > target : score >= target;
      if (beatFirst && !hasHitFirstThisRun) {
        startFirstPlaceMode();
        renderRanking(score, true);
        // Immediately persist #1 claim so it shows up even if they keep running far
        submitScore(currentChannelName, score);
      } else if (score - lastLiveRenderScore >= 10) {
        lastLiveRenderScore = score;
        renderRanking(score, true);
      }
    },
    onGameOver(finalScore) {
      stopFirstPlaceMode();
      triggerHapticImpact('heavy');
      startHint.textContent = 'TAP OR PRESS SPACE TO RETRY';
      startHint.classList.remove('hidden');
      submitScore(currentChannelName, finalScore);
    }
  });

  // =========================================================================
  // CONTROLS: TOUCH, SWIPE, DUCK BUTTON, KEYBOARD
  // =========================================================================
  let touchStartY = 0;

  gameSection.addEventListener(
    'touchstart',
    (e) => {
      if (e.target === duckBtn) return;
      e.preventDefault();
      unlockPhonkAudio();
      touchStartY = e.touches[0]?.clientY || 0;
      game.pressJump();
    },
    { passive: false }
  );

  gameSection.addEventListener(
    'touchmove',
    (e) => {
      if (e.target === duckBtn) return;
      const y = e.touches[0]?.clientY || 0;
      if (y - touchStartY > 28) {
        game.setDuck(true);
      }
    },
    { passive: true }
  );

  gameSection.addEventListener('touchend', (e) => {
    if (e.target === duckBtn) return;
    game.releaseJump();
    game.setDuck(false);
  });

  gameSection.addEventListener('mousedown', (e) => {
    if (e.target === duckBtn) return;
    unlockPhonkAudio();
    game.pressJump();
  });

  window.addEventListener('mouseup', () => {
    game.releaseJump();
  });

  // Dedicated mobile Duck hold button
  const duckStart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    unlockPhonkAudio();
    duckBtn.classList.add('active');
    game.setDuck(true);
  };
  const duckEnd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    duckBtn.classList.remove('active');
    game.setDuck(false);
  };
  duckBtn.addEventListener('touchstart', duckStart, { passive: false });
  duckBtn.addEventListener('touchend', duckEnd, { passive: false });
  duckBtn.addEventListener('touchcancel', duckEnd, { passive: false });
  duckBtn.addEventListener('mousedown', duckStart);
  duckBtn.addEventListener('mouseup', duckEnd);
  duckBtn.addEventListener('mouseleave', duckEnd);

  // Keyboard controls (Space / ArrowUp / W to jump, ArrowDown / S to duck)
  window.addEventListener('keydown', (e) => {
    if (document.activeElement === channelNameInput) return;

    if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
      e.preventDefault();
      unlockPhonkAudio();
      if (!e.repeat) {
        game.pressJump();
      }
    } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
      e.preventDefault();
      game.setDuck(true);
    }
  });

  window.addEventListener('keyup', (e) => {
    if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
      game.releaseJump();
    } else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
      game.setDuck(false);
    }
  });

  window.addEventListener('resize', () => {
    game.resize();
  });

  // Initial load & periodic live refresh
  fetchLeaderboard();
  setInterval(() => {
    if (game.state !== 'PLAYING') {
      fetchLeaderboard();
    }
  }, 5000);
})();
