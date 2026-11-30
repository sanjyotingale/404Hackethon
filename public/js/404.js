/**
 * Mochi Post — 404 Dusk Village Interactive Logic
 *
 * Features:
 *  - Safely reflects the broken URL using textContent (XSS-safe)
 *  - Fuzzy-matches broken URL against known routes (/, /about, /contact)
 *  - Pull/drag ribbon (or click / Enter / Space) to open the lost parcel
 *  - Pop-out bunny, handwritten note, tiny star confetti, and secret collector stamp
 *  - Hidden secret: tap bunny's ear 5 times to unlock a golden stamp & kind message
 *  - Language switcher: English (en), Hindi (hi), Marathi (mr)
 *  - Safe Back button + Take me home link (both work in a fresh tab with zero history)
 *  - Respects prefers-reduced-motion and starts Web Audio muted
 */
(() => {
  'use strict';

  // --- 1. Translations (English, Hindi, Marathi) ----------------------------
  const I18N = {
    en: {
      stampLost: '404 · Parcel Lost',
      headlinePrefix: "Oh no! We couldn't find a parcel for ",
      headlineSuffix: '.',
      subcopy:
        'Our cloud-bunny postmaster checked every twilight shelf, but this address never arrived at Mochi Post.',
      dymLabel: 'Did you mean',
      dymDescPrefix: 'Closest village counter:',
      takeMeHome: 'Take me home',
      goBack: 'Go back',
      stageTitle: 'Dusk Counter · Lost & Found Parcel',
      lanternStatus: 'Lantern Lit · Counter Closed',
      ribbonIdle: 'Pull ribbon to open parcel',
      ribbonOpened: 'Parcel opened!',
      ribbonHint: 'Drag the ribbon downward, or click / press Enter or Space.',
      ribbonHintOpened: 'Mochi tucked this parcel safely into your keepsake pouch.',
      earButtonLabel: 'Tap Mochi the bunny’s ear',
      noteBody:
        '“Dear traveller, this little parcel drifted off into the dusk clouds—but I tucked a fresh star-stamp inside to brighten your trip back to the village!” — Mochi',
      duskStampText: 'Collector Stamp · Dusk Parcel',
      goldenTitle: 'Golden Starlight Stamp Unlocked!',
      goldenMessage:
        'You gently tapped Mochi’s ear 5 times! May every lost path lead you somewhere warm and kind.',
      goldenStampText: 'Golden Stamp · Sleepy Ear',
      soundMuted: 'Sound: Muted',
      soundUnmuted: 'Sound: On',
      parcelOpenedAnnouncement: 'Parcel opened! Mochi popped out with a handwritten note and a Dusk Parcel secret stamp.',
      routes: {
        '/': 'Home — Main Post Office',
        '/about': 'About — Meet Mochi & Our Pledge',
        '/contact': 'Contact — Village Mailbox'
      }
    },
    hi: {
      stampLost: '404 · पार्सल खो गया',
      headlinePrefix: 'अरे नहीं! हमें इस पते का पार्सल नहीं मिला: ',
      headlineSuffix: '।',
      subcopy:
        'हमारे बादल-खरगोश डाकिये ने शाम की हर अलमारी देख ली, पर यह पता मोची पोस्ट तक नहीं पहुँचा।',
      dymLabel: 'क्या आपका मतलब यह था?',
      dymDescPrefix: 'सबसे नज़दीकी डाक खिड़की:',
      takeMeHome: 'घर वापस चलें',
      goBack: 'पीछे जाएँ',
      stageTitle: 'संध्या काउंटर · खोया हुआ पार्सल',
      lanternStatus: 'लालटेन जल रही है · काउंटर बंद',
      ribbonIdle: 'पार्सल खोलने के लिए रिबन खींचें',
      ribbonOpened: 'पार्सल खुल गया!',
      ribbonHint: 'रिबन को नीचे खींचें, या क्लिक / Enter या Space दबाएँ।',
      ribbonHintOpened: 'मोची ने यह पार्सल आपकी यादगार थैली में सहेज दिया है।',
      earButtonLabel: 'मोची खरगोश के कान पर थपथपाएँ',
      noteBody:
        '“प्यारे यात्री, यह छोटा पार्सल शाम के बादलों में भटक गया था—पर मैंने आपकी वापसी की राह के लिए अंदर एक नन्हा तारा-डाक टिकट रख दिया है!” — मोची',
      duskStampText: 'संध्या पार्सल टिकट मिला',
      goldenTitle: 'सुनहरा स्टारलाइट टिकट अनलॉक हुआ!',
      goldenMessage:
        'आपने मोची के कान पर 5 बार प्यार से थपथपाया! आपकी हर खोई हुई राह किसी सुकून भरी जगह तक पहुँचे।',
      goldenStampText: 'सुनहरा टिकट · प्यारा कान',
      soundMuted: 'आवाज़: बंद',
      soundUnmuted: 'आवाज़: चालू',
      parcelOpenedAnnouncement: 'पार्सल खुल गया! मोची एक हाथ से लिखे संदेश और संध्या पार्सल टिकट के साथ बाहर आया।',
      routes: {
        '/': 'मुख्य पृष्ठ — मोची पोस्ट ऑफिस',
        '/about': 'हमारे बारे में — मोची की कहानी',
        '/contact': 'संपर्क — गाँव का डाक बक्सा'
      }
    },
    mr: {
      stampLost: '404 · पार्सल हरवले',
      headlinePrefix: 'अरेरे! आम्हाला या पत्त्याचे पार्सल सापडले नाही: ',
      headlineSuffix: '.',
      subcopy:
        'आमच्या ढग-ससा पोस्टमास्तरने संध्याकाळचा प्रत्येक कप्पा तपासला, पण हा पत्ता मोची पोस्टपर्यंत पोहोचला नाही.',
      dymLabel: 'तुम्हाला हे म्हणायचे होते का?',
      dymDescPrefix: 'सर्वात जवळचा पोस्ट काउंटर:',
      takeMeHome: 'घरी परत जा',
      goBack: 'मागे जा',
      stageTitle: 'संध्या काउंटर · हरवलेले पार्सल',
      lanternStatus: 'कंदील पेटला आहे · काउंटर बंद',
      ribbonIdle: 'पार्सल उघडण्यासाठी रिबन ओढा',
      ribbonOpened: 'पार्सल उघडले!',
      ribbonHint: 'रिबन खाली ओढा, किंवा क्लिक / Enter किंवा Space दाबा.',
      ribbonHintOpened: 'मोचीने हे पार्सल तुमच्या आठवणींच्या पिशवीत जपून ठेवले आहे.',
      earButtonLabel: 'मोची सशाच्या कानावर हलकेच टॅप करा',
      noteBody:
        '“प्रिय प्रवाशा, हे छोटे पार्सल संध्याकाळच्या ढगांत हरवले होते—पण परतीच्या प्रवासासाठी मी आत एक सुंदर तारा-तिकीट ठेवले आहे!” — मोची',
      duskStampText: 'संध्या पार्सल तिकीट मिळाले',
      goldenTitle: 'सोनेरी स्टारलाइट तिकीट उघडले!',
      goldenMessage:
        'तुम्ही मोचीच्या कानावर 5 वेळा हलकेच टॅप केले! तुमची प्रत्येक हरवलेली वाट तुम्हाला उबदार घरी नेवो.',
      goldenStampText: 'सोनेरी तिकीट · झोपाळू कान',
      soundMuted: 'आवाज: बंद',
      soundUnmuted: 'आवाज: सुरू',
      parcelOpenedAnnouncement: 'पार्सल उघडले! मोची हाताने लिहिलेल्या चिठ्ठीसह आणि संध्या पार्सल तिकिटासह बाहेर आला.',
      routes: {
        '/': 'मुख्य पान — मोची पोस्ट ऑफिस',
        '/about': 'आमच्याबद्दल — मोचीची गोष्ट',
        '/contact': 'संपर्क — गावाची टपाल पेटी'
      }
    }
  };

  let currentLang = 'en';
  let parcelOpened = false;
  let earTapCount = 0;
  let goldenUnlocked = false;

  // --- 2. DOM Elements ------------------------------------------------------
  const stampLostEl = document.getElementById('stamp-lost');
  const headlinePrefixEl = document.getElementById('headline-prefix');
  const brokenPathEl = document.getElementById('broken-path');
  const headlineSuffixEl = document.getElementById('headline-suffix');
  const duskSubcopyEl = document.getElementById('dusk-subcopy');

  const dymLabelEl = document.getElementById('dym-label');
  const dymMessageEl = document.getElementById('dym-message');
  const dymLinkEl = document.getElementById('dym-link');

  const takeHomeBtn = document.getElementById('take-home-btn');
  const backBtn = document.getElementById('back-btn');

  const stageTitleEl = document.getElementById('stage-title');
  const lanternStatusEl = document.getElementById('lantern-status');
  const duskStageEl = document.getElementById('dusk-stage');
  const ribbonBtn = document.getElementById('ribbon-control');
  const ribbonHintEl = document.getElementById('ribbon-hint');

  const parcelNoteEl = document.getElementById('parcel-note');
  const noteHandwritingEl = document.getElementById('note-handwriting');
  const duskStampBadgeEl = document.getElementById('dusk-stamp-badge');
  const parcelLiveEl = document.getElementById('parcel-live');

  const earBtn = document.getElementById('bunny-ear-btn');
  const bunnyEarGroup = document.getElementById('bunny-left-ear');
  const goldenSecretBox = document.getElementById('golden-secret-box');
  const goldenTitleEl = document.getElementById('golden-title');
  const goldenMsgEl = document.getElementById('golden-msg');
  const goldenStampBadgeEl = document.getElementById('golden-stamp-badge');

  const confettiLayer = document.getElementById('confetti-layer');
  const soundToggleBtn = document.getElementById('sound-toggle');
  const langButtons = document.querySelectorAll('.lang-btn[data-lang]');

  // Reduced motion check
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let prefersReducedMotion = motionQuery.matches;
  motionQuery.addEventListener('change', (e) => {
    prefersReducedMotion = e.matches;
  });

  // --- 3. Safely Display Broken Path (XSS-Safe via textContent) -------------
  const rawPath = window.location.pathname + window.location.search;
  if (brokenPathEl) {
    brokenPathEl.textContent = rawPath || '/lost-parcel';
  }

  // --- 4. Fuzzy Match "Did You Mean" ----------------------------------------
  function levenshtein(a, b) {
    const m = a.length;
    const n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i += 1) dp[i][0] = i;
    for (let j = 0; j <= n; j += 1) dp[0][j] = j;
    for (let i = 1; i <= m; i += 1) {
      for (let j = 1; j <= n; j += 1) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(
          dp[i - 1][j] + 1,
          dp[i][j - 1] + 1,
          dp[i - 1][j - 1] + cost
        );
      }
    }
    return dp[m][n];
  }

  function findClosestRoute(pathname) {
    const cleaned = pathname.toLowerCase().replace(/^\/+|\/+$/g, '');
    if (!cleaned) return '/';

    // Keyword hints first for natural human guesses
    const candidates = [
      { path: '/', keywords: ['home', 'index', 'main', 'start', 'welcome', 'mochi', 'post'] },
      { path: '/about', keywords: ['about', 'story', 'bunny', 'team', 'hours', 'pledge', 'info'] },
      { path: '/contact', keywords: ['contact', 'mail', 'postcard', 'message', 'help', 'support', 'address'] }
    ];

    const segments = cleaned.split('/').filter(Boolean);
    let bestPath = '/';
    let bestScore = Number.POSITIVE_INFINITY;

    for (const candidate of candidates) {
      for (const seg of segments) {
        for (const kw of candidate.keywords) {
          if (seg === kw || seg.includes(kw) || kw.includes(seg)) {
            return candidate.path;
          }
          const dist = levenshtein(seg, kw);
          const normalized = dist / Math.max(seg.length, kw.length);
          if (normalized < bestScore) {
            bestScore = normalized;
            bestPath = candidate.path;
          }
        }
      }
    }

    return bestScore <= 0.65 ? bestPath : '/';
  }

  const matchedRoute = findClosestRoute(window.location.pathname);

  // --- 5. Apply Language Translations ---------------------------------------
  function applyLanguage(lang) {
    currentLang = I18N[lang] ? lang : 'en';
    const t = I18N[currentLang];
    document.documentElement.lang = currentLang;

    if (stampLostEl) stampLostEl.textContent = t.stampLost;
    if (headlinePrefixEl) headlinePrefixEl.textContent = t.headlinePrefix;
    if (headlineSuffixEl) headlineSuffixEl.textContent = t.headlineSuffix;
    if (duskSubcopyEl) duskSubcopyEl.textContent = t.subcopy;

    if (dymLabelEl) dymLabelEl.textContent = t.dymLabel;
    if (dymMessageEl) dymMessageEl.textContent = t.dymDescPrefix;
    if (dymLinkEl) {
      dymLinkEl.textContent = t.routes[matchedRoute] || t.routes['/'];
      dymLinkEl.setAttribute('href', matchedRoute);
    }

    if (takeHomeBtn) takeHomeBtn.textContent = t.takeMeHome;
    if (backBtn) backBtn.textContent = t.goBack;

    if (stageTitleEl) stageTitleEl.textContent = t.stageTitle;
    if (lanternStatusEl) lanternStatusEl.textContent = t.lanternStatus;

    if (ribbonBtn) {
      ribbonBtn.textContent = parcelOpened ? t.ribbonOpened : t.ribbonIdle;
    }
    if (ribbonHintEl) {
      ribbonHintEl.textContent = parcelOpened ? t.ribbonHintOpened : t.ribbonHint;
    }

    if (earBtn) earBtn.setAttribute('aria-label', t.earButtonLabel);
    if (noteHandwritingEl) noteHandwritingEl.textContent = t.noteBody;
    if (duskStampBadgeEl) duskStampBadgeEl.textContent = t.duskStampText;
    if (goldenTitleEl) goldenTitleEl.textContent = t.goldenTitle;
    if (goldenMsgEl) goldenMsgEl.textContent = t.goldenMessage;
    if (goldenStampBadgeEl) goldenStampBadgeEl.textContent = t.goldenStampText;

    if (soundToggleBtn && window.MochiAudio) {
      soundToggleBtn.textContent = window.MochiAudio.isMuted() ? t.soundMuted : t.soundUnmuted;
    }

    langButtons.forEach((btn) => {
      const isSelected = btn.dataset.lang === currentLang;
      btn.setAttribute('aria-pressed', String(isSelected));
    });
  }

  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.dataset.lang || 'en');
    });
  });

  // --- 6. Safe Back Button (Works in Fresh Tab with Zero History) -----------
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      let sameOriginReferrer = false;
      if (document.referrer) {
        try {
          sameOriginReferrer = new URL(document.referrer).origin === window.location.origin;
        } catch {
          sameOriginReferrer = false;
        }
      }
      if (window.history.length > 1 && sameOriginReferrer) {
        window.history.back();
      } else {
        window.location.assign('/');
      }
    });
  }

  // --- 7. Sound Mute / Unmute Toggle ----------------------------------------
  if (soundToggleBtn && window.MochiAudio) {
    soundToggleBtn.addEventListener('click', () => {
      const muted = window.MochiAudio.toggle();
      const t = I18N[currentLang];
      soundToggleBtn.setAttribute('aria-pressed', String(!muted));
      soundToggleBtn.textContent = muted ? t.soundMuted : t.soundUnmuted;
    });
  }

  // --- 8. Confetti Star Burst & Parcel Unwrapping ---------------------------
  function spawnStarConfetti() {
    if (!confettiLayer || prefersReducedMotion) return;
    confettiLayer.innerHTML = '';
    const colors = ['#FFD166', '#FF8FA3', '#FFF6EE', '#B8F2E6'];
    const count = 14;

    for (let i = 0; i < count; i += 1) {
      const star = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      star.setAttribute('viewBox', '0 0 24 24');
      star.classList.add('confetti-star');
      star.style.left = `${44 + (Math.random() * 14 - 7)}%`;
      star.style.top = `${48 + (Math.random() * 10 - 5)}%`;

      const angle = (Math.PI * 2 * i) / count + (Math.random() * 0.35 - 0.17);
      const dist = 60 + Math.random() * 75;
      star.style.setProperty('--tx', `${Math.cos(angle) * dist}px`);
      star.style.setProperty('--ty', `${Math.sin(angle) * dist - 25}px`);

      const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
      poly.setAttribute('points', '12,2 15,9 22,9.5 16.5,14.5 18,22 12,18 6,22 7.5,14.5 2,9.5 9,9');
      poly.setAttribute('fill', colors[i % colors.length]);
      star.appendChild(poly);
      confettiLayer.appendChild(star);
    }
  }

  function openParcel() {
    if (parcelOpened) return;
    parcelOpened = true;

    if (duskStageEl) {
      duskStageEl.classList.add('parcel-stage-open');
    }
    if (parcelNoteEl) {
      parcelNoteEl.hidden = false;
    }
    if (ribbonBtn) {
      ribbonBtn.disabled = true;
      ribbonBtn.style.transform = '';
      ribbonBtn.textContent = I18N[currentLang].ribbonOpened;
    }
    if (ribbonHintEl) {
      ribbonHintEl.textContent = I18N[currentLang].ribbonHintOpened;
    }
    if (parcelLiveEl) {
      parcelLiveEl.textContent = I18N[currentLang].parcelOpenedAnnouncement;
    }

    spawnStarConfetti();
    if (window.MochiAudio) {
      window.MochiAudio.playRibbonChime();
    }
  }

  // Pull/drag ribbon OR click / keyboard Enter/Space
  if (ribbonBtn) {
    let dragging = false;
    let movedFar = false;
    let startX = 0;
    let startY = 0;

    ribbonBtn.addEventListener('pointerdown', (e) => {
      if (parcelOpened) return;
      dragging = true;
      movedFar = false;
      startX = e.clientX;
      startY = e.clientY;
      ribbonBtn.setPointerCapture(e.pointerId);
    });

    ribbonBtn.addEventListener('pointermove', (e) => {
      if (!dragging || parcelOpened || !ribbonBtn.hasPointerCapture(e.pointerId)) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      const pull = Math.max(0, dy) + Math.abs(dx) * 0.4;
      if (pull > 8) movedFar = true;

      if (!prefersReducedMotion) {
        const clampedX = Math.max(-24, Math.min(24, dx * 0.4));
        const clampedY = Math.max(0, Math.min(34, dy * 0.6));
        ribbonBtn.style.transform = `translate(${clampedX}px, ${clampedY}px)`;
      }

      if (pull >= 36) {
        dragging = false;
        ribbonBtn.releasePointerCapture(e.pointerId);
        openParcel();
      }
    });

    const stopRibbonDrag = (e) => {
      if (!dragging) return;
      dragging = false;
      if (ribbonBtn.hasPointerCapture(e.pointerId)) {
        ribbonBtn.releasePointerCapture(e.pointerId);
      }
      if (!parcelOpened) {
        ribbonBtn.style.transform = '';
        // If user tapped/clicked cleanly without dragging far, still open smoothly
        if (!movedFar) {
          openParcel();
        }
      }
    };

    ribbonBtn.addEventListener('pointerup', stopRibbonDrag);
    ribbonBtn.addEventListener('pointercancel', stopRibbonDrag);

    // Keyboard activation (Enter / Space)
    ribbonBtn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openParcel();
      }
    });
  }

  // --- 9. Hidden Secret: Tap Bunny's Ear 5 Times ----------------------------
  if (earBtn) {
    earBtn.addEventListener('click', () => {
      earTapCount += 1;

      if (bunnyEarGroup && !prefersReducedMotion) {
        bunnyEarGroup.classList.remove('bunny-ear-wiggle');
        // Force reflow so rapid taps re-trigger the wiggle cleanly
        void bunnyEarGroup.getBoundingClientRect();
        bunnyEarGroup.classList.add('bunny-ear-wiggle');
      }

      if (!goldenUnlocked && earTapCount >= 5) {
        goldenUnlocked = true;
        if (goldenSecretBox) {
          goldenSecretBox.hidden = false;
        }
        if (window.MochiAudio) {
          window.MochiAudio.playGoldenSecret();
        }
      } else if (window.MochiAudio) {
        window.MochiAudio.playEarTap();
      }
    });
  }

  // Initial language & suggestion hydration
  applyLanguage('en');
})();
