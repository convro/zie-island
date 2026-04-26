/**
 * ============================================================
 *  BLACKHOST.PL — INJECTOR CHAOS SCRIPT
 *  Wklej całość do konsoli (F12) na blackhost.pl
 *  Wszystko cofasz przez F5. Zero trwałych zmian.
 * ============================================================
 *
 *  Co robi:
 *  1. Zmienia tytuł strony w kółko (miganie)
 *  2. Przekierowuje wszystkie linki na rickroll / memy
 *  3. Dodaje latające GIFy / emoji na stronie
 *  4. Podmienia teksty na stronie (losowe śmieszne rzeczy)
 *  5. CSS chaos — obraca elementy, zmienia kolory
 *  6. Konsolowy spam z "HACKED BY..." w ASCII art
 *  7. Fake "virus detected" popupy (modal)
 *  8. Keylogger żart (loguje do konsoli, nie wysyła nigdzie)
 *
 *  Uruchomienie:
 *    copy → paste → Enter
 *
 *  Zatrzymanie:
 *    F5 (refresh) — wszystko znika.
 * ============================================================
 */

(function () {
  'use strict';

  // ─── KONFIGURACJA ─────────────────────────────────────────
  const CONFIG = {
    titleInterval: 800,       // ms między zmianami tytułu
    spawnInterval: 400,       // ms między spawnem nowych elementów
    maxFloatingItems: 40,     // max latających elementów
    fakePopupChance: 0.15,    // szansa na popupa przy kliknięciu
    rickrollLinks: true,      // przekierowuje linki na rickroll?
    chaosCSS: true,           // rotuje / wykrzywia elementy?
    consoleSpam: true,        // ASCII art w konsoli?
    textReplace: true,        // podmienia teksty?
  };

  // ─── LISTA ŚMIESZNYCH TYTUŁÓW ────────────────────────────
  const TITLES = [
    '🔥 BLACKHOST.PL — ZHACKOWANO 🔥',
    '💀 Twój komp to teraz mój komp 💀',
    '🖕 FUCK THE SYSTEM 🖕',
    '🚨 POLICJA JUŻ JEDZIE 🚨',
    '😂 NIE BYK NIE BYK 😂',
    '🔴🔵🔴🔵🔴🔵🔴🔵🔴🔵',
    '🇵🇱 POLSKA GUROM 🇵🇱',
    '💰 WSZYSTKO ZAINWESTOWAŁEM W MEMY 💰',
    '🤡 witamy w matrixie 🤡',
    '⚡ ELON MUSK TO NIE BÓG ⚡',
    '🍆 chłopie ale jaja 🍆',
    '🔐 TWOJE DANE SĄ BEZPIECZNE (nie) 🔐',
    '🎵 🎵 🎵 SZTYWNY GÓRALSKA 🎵 🎵 🎵',
    '🥷 NINJA APPROVED 🥷',
    '👀 widzę cię',
  ];

  // ─── LOSOWE TEKSTY DO PODMIANY ───────────────────────────
  const REPLACEMENTS = [
    { find: /strona/i, replace: 'MEM' },
    { find: /blackhost/i, replace: 'BYCHOST' },
    { find: /hosting/i, replace: 'TOSTING' },
    { find: /serwer/i, replace: 'SERWETKA' },
    { find: /domen/i, replace: 'DZIEWCZYN' },
    { find: /cena/i, replace: 'CENZURA' },
    { find: /panel/i, replace: 'PĄCZEL' },
    { find: /klient/i, replace: 'KLIENTURA Z BARU' },
    { find: /pomoc/i, replace: 'POMÓR' },
    { find: /kontakt/i, replace: 'KONTAKT Z UFO' },
    { find: /zaloguj/i, replace: 'ZAPOMNIJ' },
    { find: /rejestracja/i, replace: 'REJESTRACJA U BENZA' },
    { find: /polityka/i, replace: 'POLITYKA ( ͡° ͜ʖ ͡°)' },
    { find: /cookies/i, replace: 'CIasteczka z czekoladą' },
  ];

  // ─── ASCII ART DO KONSOLI ────────────────────────────────
  const ASCII_ARTS = [
    `
  ██╗  ██╗ █████╗  ██████╗██╗  ██╗███████╗██████╗
  ██║  ██║██╔══██╗██╔════╝██║ ██╔╝██╔════╝██╔══██╗
  ███████║███████║██║     █████╔╝ █████╗  ██║  ██║
  ██╔══██║██╔══██║██║     ██╔═██╗ ██╔══╝  ██║  ██║
  ██║  ██║██║  ██║╚██████╗██║  ██╗███████╗██████╔╝
  ╚═╝  ╚═╝╚═╝  ╚═╝ ╚═════╝╚═╝  ╚═╝╚══════╝╚═════╝
  `,
    `
  ███████╗██╗   ██╗ ██████╗██╗  ██╗
  ██╔════╝╚██╗ ██╔╝██╔════╝██║  ██║
  █████╗   ╚████╔╝ ██║     ███████║
  ██╔══╝    ╚██╔╝  ██║     ██╔══██║
  ██║        ██║   ╚██████╗██║  ██║
  ╚═╝        ╚═╝    ╚═════╝╚═╝  ╚═╝
  `,
    `
  ██████╗ ██╗   ██╗██╗  ██╗
  ██╔══██╗╚██╗ ██╔╝██║ ██╔╝
  ██████╔╝ ╚████╔╝ █████╔╝
  ██╔══██╗  ╚██╔╝  ██╔═██╗
  ██████╔╝   ██║   ██║  ██╗
  ╚═════╝    ╚═╝   ╚═╝  ╚═╝
  `,
  ];

  // ─── LOSOWE EMOJI DO LATANIA ─────────────────────────────
  const FLOATING_EMOJIS = [
    '💀', '🔥', '👻', '🎃', '🤡', '👽', '💩',
    '🍆', '🍑', '💦', '🖕', '😈', '👾', '🤖',
    '🦄', '🚀', '💣', '🔫', '🪓', '🧨', '💸',
    '🇵🇱', '🏴‍☠️', '⚡', '🌀', '🌪️',
  ];

  // ─── LOSOWE FAKE KOMUNIKATY ──────────────────────────────
  const FAKE_POPUPS = [
    { title: '⚠️ WYKRYTO WIRUSA!', msg: 'Twój komputer został zainfekowany przez 🅱️YKA MALINOWEGO. Zapłać 0.05 BTC na adres 1BYK... albo nie, po prostu zamknij to okno.' },
    { title: '🛑 POLICJA W DRODZE', msg: 'Twoje IP zostało zgłoszone do Centralnego Biura Śledczego. Wyłącz komputer i udawaj martwego.' },
    { title: '🎉 GRATULACJE!', msg: 'Jesteś 1 000 000 odwiedzającym! Nagroda: darmowy hosting na Marsie. Odbierz w ciągu 24h.' },
    { title: '🔒 TWOJE HASŁO WYCIEKŁO', msg: 'Twoje hasło "********" (nie, nie napiszę go) zostało znalezione w dark webie. Zmień je na "BYK2024!"' },
    { title: '💰 KRYPTO PREZENT', msg: 'Otrzymałeś 69.420 DOGE! Aby odebrać, wyślij najpierw 100 DOGE na adres... a nie, to scam. Zamknij to.' },
    { title: '📡 NASŁUCH NSA', msg: 'National Security Agency wykryło twoją aktywność. Zalecamy założenie foliowej czapki.' },
    { title: '🍆 NIESPODZIANKA', msg: 'Ktoś właśnie wysłał ci zdjęcie... no wiesz. Otwórz przeglądarkę incognito.' },
    { title: '🚨 BYK DETECTED', msg: '🅱️YK MALINOWY infiltrował tę stronę. Wszystkie twoje dane są teraz bezpieczne... w moich rękach.' },
  ];

  // ─── STAN ─────────────────────────────────────────────────
  let state = {
    titleIntervalId: null,
    spawnIntervalId: null,
    chaosIntervalId: null,
    floatingCount: 0,
    originalTitle: document.title,
    originalLinks: [],
    originalTexts: new Map(),
    isRunning: true,
  };

  // ─── 1. TITLE FLASHER ────────────────────────────────────
  function startTitleFlashing() {
    let i = 0;
    state.titleIntervalId = setInterval(() => {
      document.title = TITLES[i % TITLES.length];
      i++;
    }, CONFIG.titleInterval);
  }

  // ─── 2. LINK RIPPER ──────────────────────────────────────
  function hijackLinks() {
    const links = document.querySelectorAll('a[href]');
    links.forEach((link, idx) => {
      state.originalLinks.push({ el: link, href: link.href });
      link.addEventListener('click', function (e) {
        if (!state.isRunning) return;
        e.preventDefault();
        const pranks = [
          'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
          'https://www.youtube.com/watch?v=xvFZjo5PgG0',
          'https://www.youtube.com/watch?v=DLzxrzFCyOs',
          'https://www.youtube.com/watch?v=6n3pFFPSlW4',
          'https://www.youtube.com/watch?v=j5a0jTc9S10',
          'https://www.youtube.com/watch?v=ub82Xb1C8ro',
          'https://www.youtube.com/watch?v=ZZ5LpwO-An4',
          'https://www.youtube.com/watch?v=kJQP7kiw5Fk',
          'https://www.youtube.com/watch?v=9bZkp7q19f0',
          'https://www.youtube.com/watch?v=QH2-TGUlwu4',
        ];
        window.open(pranks[Math.floor(Math.random() * pranks.length)], '_blank');
      }, true);
    });
  }

  // ─── 3. FLOATING EMOJI SPAWNER ───────────────────────────
  function spawnFloatingEmoji() {
    if (state.floatingCount >= CONFIG.maxFloatingItems) return;

    const el = document.createElement('div');
    el.textContent = FLOATING_EMOJIS[Math.floor(Math.random() * FLOATING_EMOJIS.length)];
    el.style.cssText = `
      position: fixed;
      left: ${Math.random() * 100}vw;
      top: -50px;
      font-size: ${24 + Math.random() * 40}px;
      z-index: 999999;
      pointer-events: none;
      user-select: none;
      transform: rotate(${Math.random() * 360}deg);
      transition: none;
      opacity: 0.9;
    `;
    document.body.appendChild(el);
    state.floatingCount++;

    const duration = 3000 + Math.random() * 4000;
    const xDrift = (Math.random() - 0.5) * 200;
    const rotation = 360 + Math.random() * 720;
    const direction = Math.random() > 0.5 ? 1 : -1;

    el.animate(
      [
        { transform: `translate(0, 0) rotate(0deg)`, opacity: 0.9 },
        { transform: `translate(${xDrift}px, ${window.innerHeight + 100}px) rotate(${rotation * direction}deg)`, opacity: 0.2 },
      ],
      { duration, easing: 'ease-in', fill: 'forwards' }
    ).onfinish = () => {
      el.remove();
      state.floatingCount--;
    };
  }

  function startEmojiRain() {
    state.spawnIntervalId = setInterval(() => {
      if (!state.isRunning) return;
      const count = 1 + Math.floor(Math.random() * 3);
      for (let i = 0; i < count; i++) {
        setTimeout(() => spawnFloatingEmoji(), i * 100);
      }
    }, CONFIG.spawnInterval);
  }

  // ─── 4. TEXT REPLACER ────────────────────────────────────
  function replaceTexts() {
    if (!CONFIG.textReplace) return;

    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode: function (node) {
          if (!node.textContent.trim()) return NodeFilter.FILTER_REJECT;
          const parent = node.parentElement;
          if (!parent || parent.tagName === 'SCRIPT' || parent.tagName === 'STYLE' ||
              parent.tagName === 'TEXTAREA' || parent.tagName === 'INPUT') {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      }
    );

    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach(node => {
      if (!state.originalTexts.has(node)) {
        state.originalTexts.set(node, node.textContent);
      }
      let text = node.textContent;
      REPLACEMENTS.forEach(({ find, replace }) => {
        text = text.replace(find, replace);
      });
      if (text !== node.textContent) {
        node.textContent = text;
      }
    });
  }

  // ─── 5. CSS CHAOS ────────────────────────────────────────
  let chaosStyle = null;

  function startCSSChaos() {
    if (!CONFIG.chaosCSS) return;

    chaosStyle = document.createElement('style');
    chaosStyle.id = '__injector_chaos__';
    document.head.appendChild(chaosStyle);

    const letters = 'abcdefghijklmnopqrstuvwxyz'.split('');
    const randomClass = () => '.' + Array.from({ length: 6 }, () => letters[Math.floor(Math.random() * 26)]).join('');

    state.chaosIntervalId = setInterval(() => {
      if (!state.isRunning) return;

      const hue = Math.floor(Math.random() * 360);
      const sat = 60 + Math.floor(Math.random() * 40);
      const light = 40 + Math.floor(Math.random() * 30);

      const transforms = [
        `rotate(${Math.random() * 10 - 5}deg)`,
        `skewX(${Math.random() * 6 - 3}deg)`,
        `skewY(${Math.random() * 6 - 3}deg)`,
        `scale(${0.95 + Math.random() * 0.1})`,
      ];

      chaosStyle.textContent = `
        body {
          background-color: hsl(${hue}, ${sat}%, ${light}%) !important;
          transition: background-color 0.5s ease !important;
        }
        p, h1, h2, h3, h4, h5, h6, span, div:not([id*="__"]) {
          transition: all 0.3s ease !important;
        }
        img {
          filter: hue-rotate(${Math.floor(Math.random() * 360)}deg) saturate(${1 + Math.random() * 2}) !important;
          transition: filter 0.5s ease !important;
        }
        .__injector_rotated {
          animation: __injector_spin 2s linear infinite !important;
        }
        @keyframes __injector_spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes __injector_wiggle {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
      `;

      // Dodaj klasę rotacji do losowych elementów
      document.querySelectorAll('h1, h2, h3, img, .logo, .hero, .btn, button').forEach(el => {
        if (Math.random() > 0.7) {
          el.classList.add('__injector_rotated');
        } else {
          el.classList.remove('__injector_rotated');
        }
      });
    }, 2000);
  }

  // ─── 6. CONSOLE SPAM ─────────────────────────────────────
  function spamConsole() {
    if (!CONFIG.consoleSpam) return;

    const art = ASCII_ARTS[Math.floor(Math.random() * ASCII_ARTS.length)];
    console.log('%c' + art, 'color: #ff0000; font-weight: bold; font-size: 14px;');
    console.log('%c🔥 BLACKHOST.PL ZOSTAŁ ZINFILTRANY PRZEZ 🅱️YKA MALINOWEGO 🔥', 'color: #ff6600; font-size: 16px; font-weight: bold;');
    console.log('%c👉 Wciśnij F5 aby zakończyć sesję 👈', 'color: #00ff00; font-size: 12px;');

    // Spam log
    const spamMsgs = [
      '🔴 INJECTING PAYLOAD...',
      '🟢 BYPASSING CLOUDFLARE...',
      '🟡 ACCESSING DATABASE...',
      '🔴 DUMPING USER DATA...',
      '🟢 ESTABLISHING BACKDOOR...',
      '🟡 DOWNLOADING /etc/passwd...',
      '🔴 root:SuperBYK2024',
      '🟢 CONNECTION ESTABLISHED',
      '🟡 UPLOADING RANSOMWARE... (just kidding)',
      '🔴 DEPLOYING EMOJI PAYLOAD...',
      '🟢 🅱️YK MALINOWY CONTROLS THIS SESSION',
    ];

    let i = 0;
    const spamInterval = setInterval(() => {
      if (!state.isRunning || i >= spamMsgs.length) {
        clearInterval(spamInterval);
        return;
      }
      const colors = ['#ff0000', '#00ff00', '#ffff00'];
      const color = colors[i % colors.length];
      console.log('%c' + spamMsgs[i], `color: ${color}; font-size: 11px;`);
      i++;
    }, 600);
  }

  // ─── 7. FAKE POPUP ON CLICK ──────────────────────────────
  function showFakePopup() {
    const popup = FAKE_POPUPS[Math.floor(Math.random() * FAKE_POPUPS.length)];

    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position: fixed; top: 0; left: 0; width: 100%; height: 100%;
      background: rgba(0,0,0,0.7); z-index: 1000000;
      display: flex; align-items: center; justify-content: center;
      animation: fadeIn 0.3s ease;
    `;

    const modal = document.createElement('div');
    modal.style.cssText = `
      background: #1a1a2e; color: white; padding: 30px; border-radius: 12px;
      max-width: 450px; text-align: center; box-shadow: 0 0 40px rgba(255,0,0,0.5);
      border: 2px solid #ff4444; font-family: Arial, sans-serif;
    `;
    modal.innerHTML = `
      <h2 style="color: #ff4444; margin-top: 0;">${popup.title}</h2>
      <p style="font-size: 14px; line-height: 1.5;">${popup.msg}</p>
      <button id="__injector_close_btn" style="
        background: #ff4444; color: white; border: none; padding: 10px 30px;
        border-radius: 6px; font-size: 16px; cursor: pointer; margin-top: 15px;
      ">OK, zamknij</button>
    `;

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    document.getElementById('__injector_close_btn').addEventListener('click', () => {
      overlay.remove();
    });

    // Zamknij też po kliknięciu w overlay
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.remove();
    });
  }

  function setupClickHijack() {
    document.addEventListener('click', (e) => {
      if (!state.isRunning) return;
      if (Math.random() < CONFIG.fakePopupChance) {
        e.preventDefault();
        e.stopPropagation();
        showFakePopup();
      }
    }, true);
  }

  // ─── 8. FAKE KEYLOGGER ───────────────────────────────────
  function setupFakeKeylogger() {
    let buffer = '';
    console.log('%c[KEYLOGGER] Aktywowany... (tylko dla beki, nic nie wysyłam)', 'color: #888; font-style: italic;');

    document.addEventListener('keydown', (e) => {
      if (!state.isRunning) return;
      if (e.key === 'Enter') {
        console.log(`%c[KEYLOGGER] 👀 "${buffer}"`, 'color: #ff8800;');
        buffer = '';
      } else if (e.key === 'Backspace') {
        buffer = buffer.slice(0, -1);
      } else if (e.key.length === 1) {
        buffer += e.key;
      }
    });
  }

  // ─── 9. DODATKOWY RANDOM CHAOS ───────────────────────────
  function addExtraChaos() {
    // Odwróć obrazki
    document.querySelectorAll('img').forEach(img => {
      img.style.transition = 'transform 0.5s ease';
      if (Math.random() > 0.5) {
        img.style.transform = 'scaleX(-1)';
      }
    });

    // Dodaj obramówkę do wszystkiego
    const style = document.createElement('style');
    style.textContent = `
      * { outline: 1px solid rgba(255,0,0,0.1) !important; }
    `;
    document.head.appendChild(style);
  }

  // ─── 10. RESTORE ORIGINAL TITLE PO COOLDOWN ──────────────
  function scheduleTitleRestore() {
    // Po 30 sekundach przywróć oryginalny tytuł na 2 sekundy, potem znowu chaos
    setInterval(() => {
      if (!state.isRunning) return;
      document.title = state.originalTitle;
      setTimeout(() => {
        if (state.isRunning) {
          let i = Math.floor(Math.random() * TITLES.length);
          document.title = TITLES[i];
        }
      }, 2000);
    }, 30000);
  }

  // ─── INIT ─────────────────────────────────────────────────
  function init() {
    console.clear();
    console.log('%c🔥 INJECTOR AKTYWOWANY 🔥', 'color: #ff0000; font-size: 24px; font-weight: bold;');
    console.log('%cAutor: 🅱️yk Malinowy', 'color: #ff6600; font-size: 14px;');
    console.log('%cF5 = koniec zabawy', 'color: #888; font-size: 12px;');

    startTitleFlashing();
    hijackLinks();
    startEmojiRain();
    replaceTexts();
    startCSSChaos();
    spamConsole();
    setupClickHijack();
    setupFakeKeylogger();
    addExtraChaos();
    scheduleTitleRestore();

    // Re-run text replacement co 5 sekund (dla dynamicznych treści)
    setInterval(() => {
      if (state.isRunning) replaceTexts();
    }, 5000);

    // Obsługa zatrzymania
    window.addEventListener('beforeunload', () => {
      state.isRunning = false;
    });

    console.log('%c✅ Injector gotowy! Zaczynamy zabawę...', 'color: #00ff00; font-size: 16px;');
  }

  // ─── START ────────────────────────────────────────────────
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
