/* =========================================================================
   Wonder World 特教英語互動教室（WW1–WW8）- 核心互動與無障礙引擎
   支援：三階分層（極重度／重度／中度）、三大障礙類別（自閉症／智障／腦麻）、
         因果大按鈕、無錯誤學習、TEACCH 進度、單鍵／雙鍵開關掃描、防手抖冷卻、
         IndexedDB 自訂真實照片、跨冊 IEP 清單、課堂練習紀錄與 CSV 匯出
   ========================================================================= */
(function () {
  "use strict";

  const DATA = window.WW_CURRICULUM;
  const SETTINGS_KEY = "ww_sped_settings_v1";
  const IEP_KEY = "ww_sped_iep_lists_v1";
  const RECORDS_KEY = "ww_sped_records_v1";
  const ACTIVE_STUDENT_KEY = "ww_sped_active_student_v1";

  const MODE_LABELS = {
    cause: "✨ 因果大按鈕",
    explore: "👆 看圖聽音",
    listen: "🔊 聽音選圖",
    match: "🔤 圖字配對",
    aac: "💬 生活溝通板 AAC",
    sentence: "🧩 情境句型聽選"
  };

  const PRESETS = {
    profound: {
      presetName: "🔹 模式 1",
      defaultMode: "cause",
      choiceCount: 2,
      roundLength: 3,
      matchDir: "pic2word",
      errorless: true,
      showChinese: true,
      showWordInListen: true,
      speechRate: 0.6,
      speakChinese: true,
      soundEffects: true,
      reduceMotion: false,
      highContrast: false,
      scanMode: "off",
      scanSpeed: 2800,
      scanAnyTap: true,
      scanSpeak: true,
      debounceMs: 1200,
      extraLarge: true,
      lockSettings: false
    },
    severe: {
      presetName: "🔹 模式 2",
      choiceCount: 2,
      roundLength: 5,
      matchDir: "pic2word",
      errorless: true,
      showChinese: true,
      showWordInListen: true,
      speechRate: 0.75,
      speakChinese: true,
      soundEffects: true,
      reduceMotion: true,
      highContrast: false,
      scanMode: "off",
      scanSpeed: 2800,
      scanAnyTap: false,
      scanSpeak: false,
      debounceMs: 800,
      extraLarge: true,
      lockSettings: false
    },
    moderate: {
      presetName: "🔹 模式 3",
      choiceCount: 3,
      roundLength: 8,
      matchDir: "pic2word",
      errorless: true,
      showChinese: true,
      showWordInListen: false,
      speechRate: 0.9,
      speakChinese: false,
      soundEffects: true,
      reduceMotion: false,
      highContrast: false,
      scanMode: "off",
      scanSpeed: 2800,
      scanAnyTap: false,
      scanSpeak: false,
      debounceMs: 0,
      extraLarge: false,
      lockSettings: false
    },
    asd: {
      presetName: "🔹 模式 4",
      choiceCount: 2,
      roundLength: 5,
      matchDir: "pic2word",
      errorless: true,
      showChinese: true,
      showWordInListen: false,
      speechRate: 0.85,
      speakChinese: false,
      soundEffects: true,
      reduceMotion: true,
      highContrast: false,
      scanMode: "off",
      scanSpeed: 2800,
      scanAnyTap: false,
      scanSpeak: false,
      debounceMs: 500,
      extraLarge: false,
      lockSettings: false
    },
    id: {
      presetName: "🔹 模式 5",
      choiceCount: 2,
      roundLength: 5,
      matchDir: "pic2word",
      errorless: true,
      showChinese: true,
      showWordInListen: true,
      speechRate: 0.75,
      speakChinese: true,
      soundEffects: true,
      reduceMotion: true,
      highContrast: false,
      scanMode: "off",
      scanSpeed: 2800,
      scanAnyTap: false,
      scanSpeak: false,
      debounceMs: 500,
      extraLarge: true,
      lockSettings: false
    },
    cp: {
      presetName: "🔹 模式 6",
      choiceCount: 2,
      roundLength: 5,
      matchDir: "pic2word",
      errorless: true,
      showChinese: true,
      showWordInListen: true,
      speechRate: 0.75,
      speakChinese: true,
      soundEffects: true,
      reduceMotion: true,
      highContrast: false,
      scanMode: "auto",
      scanSpeed: 2800,
      scanAnyTap: true,
      scanSpeak: true,
      debounceMs: 800,
      extraLarge: true,
      lockSettings: true
    }
  };

  // ==================== 卡片索引與預設 IEP 清單 ====================
  const CARD_MAP = new Map();
  const UNIT_MAP = new Map();
  DATA.books.forEach((book) => {
    book.units.forEach((unit) => {
      unit.bookId = book.id;
      unit.bookCode = book.code;
      unit.bookColor = book.color;
      UNIT_MAP.set(unit.id, unit);
      unit.cards.forEach((card) => {
        card.bookId = book.id;
        card.bookCode = book.code;
        card.unitId = unit.id;
        CARD_MAP.set(card.id, card);
      });
    });
  });

  const DEFAULT_IEP_LISTS = [
    {
      id: "iep_demo_needs",
      studentName: "示範組 A",
      title: "基本生活需求（情緒・喝水・不舒服）",
      cardIds: ["ww1_happy", "ww1_sad", "ww1_hungry", "ww1_thirsty", "ww5_water", "ww4_bathroom", "ww7_fever", "ww7_stomachache"]
    },
    {
      id: "iep_demo_daily",
      studentName: "示範組 B",
      title: "社區生活與點餐核心字",
      cardIds: ["ww4_hamburger", "ww4_sandwich", "ww5_milk", "ww5_apple", "ww6_park", "ww6_supermarket", "ww6_bus", "ww6_backpack"]
    }
  ];

  // ==================== 狀態管理 ====================
  let settings = loadSettings();
  let iepLists = loadIepLists();
  let records = loadRecords();
  let customPhotos = {}; // cardId -> dataURL

  const state = {
    view: "home", // home | practice | complete
    mode: "explore",
    activeBookId: "ww1",
    activeUnitId: "ww1_gr",
    activeStudent: (function () {
      try {
        return localStorage.getItem(ACTIVE_STUDENT_KEY) || "全班共用";
      } catch (_) {
        return "全班共用";
      }
    })(),
    currentUnit: null,
    queue: [],
    idx: 0,
    roundResults: [], // { cardId, independent: boolean }
    hadMistakeOnCurrent: false,
    lockedAnswer: false,
    startTime: 0,
    causeTapCount: 0,
    aacSubTab: "sentence", // sentence | phrases
    aacYesNoIdx: 0,
    editingIepId: null,
    iepDraftSelected: new Set(),
    photoUploadTargetId: null,
    audioMuted: false,
    lastActionTs: 0,
    scanIndex: -1,
    scanTimer: null
  };

  // ==================== IndexedDB 自訂照片儲存 ====================
  const PhotoDB = {
    dbName: "ww_sped_custom_photos_db",
    storeName: "photos",
    db: null,
    open() {
      return new Promise((resolve) => {
        try {
          if (!window.indexedDB) return resolve(null);
          const req = indexedDB.open(this.dbName, 1);
          req.onupgradeneeded = (e) => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains(this.storeName)) {
              db.createObjectStore(this.storeName);
            }
          };
          req.onsuccess = (e) => {
            this.db = e.target.result;
            resolve(this.db);
          };
          req.onerror = () => resolve(null);
        } catch (_) {
          resolve(null);
        }
      });
    },
    async getAll() {
      if (!this.db) await this.open();
      if (!this.db) return {};
      return new Promise((resolve) => {
        const tx = this.db.transaction(this.storeName, "readonly");
        const store = tx.objectStore(this.storeName);
        const out = {};
        const cursorReq = store.openCursor();
        cursorReq.onsuccess = (e) => {
          const cursor = e.target.result;
          if (cursor) {
            out[cursor.key] = cursor.value;
            cursor.continue();
          } else {
            resolve(out);
          }
        };
        cursorReq.onerror = () => resolve({});
      });
    },
    async put(key, dataUrl) {
      customPhotos[key] = dataUrl;
      if (!this.db) await this.open();
      if (!this.db) return;
      return new Promise((resolve) => {
        const tx = this.db.transaction(this.storeName, "readwrite");
        tx.objectStore(this.storeName).put(dataUrl, key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      });
    },
    async del(key) {
      delete customPhotos[key];
      if (!this.db) await this.open();
      if (!this.db) return;
      return new Promise((resolve) => {
        const tx = this.db.transaction(this.storeName, "readwrite");
        tx.objectStore(this.storeName).delete(key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      });
    },
    async clearAll() {
      customPhotos = {};
      if (!this.db) await this.open();
      if (!this.db) return;
      return new Promise((resolve) => {
        const tx = this.db.transaction(this.storeName, "readwrite");
        tx.objectStore(this.storeName).clear();
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      });
    }
  };

  // ==================== 讀寫設定／IEP／紀錄 ====================
  function loadSettings() {
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (raw) {
        const merged = { ...PRESETS.severe, activePreset: "severe", ...JSON.parse(raw) };
        if (merged.activePreset && PRESETS[merged.activePreset]) {
          merged.presetName = PRESETS[merged.activePreset].presetName;
        } else {
          merged.presetName = "⚙️ 自訂模式";
        }
        return merged;
      }
    } catch (_) {}
    return { ...PRESETS.severe, activePreset: "severe" };
  }

  function saveSettings() {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch (_) {}
  }

  function loadIepLists() {
    try {
      const raw = localStorage.getItem(IEP_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {}
    return JSON.parse(JSON.stringify(DEFAULT_IEP_LISTS));
  }

  function saveIepLists() {
    try {
      localStorage.setItem(IEP_KEY, JSON.stringify(iepLists));
    } catch (_) {}
  }

  function loadRecords() {
    try {
      const raw = localStorage.getItem(RECORDS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {}
    return [];
  }

  function saveRecords() {
    try {
      localStorage.setItem(RECORDS_KEY, JSON.stringify(records));
    } catch (_) {}
  }

  // ==================== 音效與語音朗讀 ====================
  let audioCtx = null;
  function getAudioCtx() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playChime(type) {
    if (!settings.soundEffects || state.audioMuted) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const patterns = {
      tap: [523.25],
      ok: [523.25, 659.25, 783.99],
      guide: [392.0],
      win: [523.25, 659.25, 783.99, 1046.5]
    };
    const freqs = patterns[type] || patterns.tap;
    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.11);
      gain.gain.setValueAtTime(0.001, now + i * 0.11);
      gain.gain.exponentialRampToValueAtTime(0.18, now + i * 0.11 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.11 + 0.36);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.11);
      osc.stop(now + i * 0.11 + 0.38);
    });
  }

  function pickVoice(langPrefix) {
    if (!window.speechSynthesis) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const exact = voices.find((v) => v.lang.toLowerCase() === langPrefix.toLowerCase());
    if (exact) return exact;
    return voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix.slice(0, 2).toLowerCase())) || null;
  }

  function speak(enText, zhText) {
    if (state.audioMuted || !window.speechSynthesis) return;
    try {
      window.speechSynthesis.cancel();
      if (enText) {
        const uEn = new SpeechSynthesisUtterance(enText);
        uEn.lang = "en-US";
        uEn.rate = Number(settings.speechRate) || 0.8;
        const vEn = pickVoice("en-US");
        if (vEn) uEn.voice = vEn;
        if (zhText && settings.speakChinese) {
          uEn.onend = () => {
            const uZh = new SpeechSynthesisUtterance(zhText);
            uZh.lang = "zh-TW";
            uZh.rate = Math.min(1, (Number(settings.speechRate) || 0.8) + 0.1);
            const vZh = pickVoice("zh-TW");
            if (vZh) uZh.voice = vZh;
            window.speechSynthesis.speak(uZh);
          };
        }
        window.speechSynthesis.speak(uEn);
      } else if (zhText) {
        const uZh = new SpeechSynthesisUtterance(zhText);
        uZh.lang = "zh-TW";
        uZh.rate = 0.9;
        const vZh = pickVoice("zh-TW");
        if (vZh) uZh.voice = vZh;
        window.speechSynthesis.speak(uZh);
      }
    } catch (_) {}
  }

  // ==================== 防手抖節流 ====================
  function canAct() {
    const now = Date.now();
    const cool = Number(settings.debounceMs) || 0;
    if (cool > 0 && now - state.lastActionTs < cool) {
      return false;
    }
    state.lastActionTs = now;
    return true;
  }

  // ==================== 工具函式 ====================
  function $(id) {
    return document.getElementById(id);
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getCardImageSrc(card) {
    if (customPhotos[card.id]) return customPhotos[card.id];
    if (card.pic) return card.pic;
    return null;
  }

  function renderVisualBoxHtml(card, extraClass = "") {
    const src = getCardImageSrc(card);
    const bg = card.bg || "#EEF2F7";
    if (src) {
      return `<div class="card-visual-box ${extraClass}" style="background:${bg};">
        <img src="${escapeHtml(src)}" alt="${escapeHtml(card.word)} ${escapeHtml(card.zh)}" loading="lazy" data-fallback-emoji="${escapeHtml(card.emoji || "🖼️")}" />
      </div>`;
    }
    const isNum = /^\d+$/.test(card.emoji || "");
    const inner = isNum
      ? `<span class="card-visual-num">${escapeHtml(card.emoji)}</span>`
      : `<span class="card-visual-emoji" aria-hidden="true">${escapeHtml(card.emoji || "🖼️")}</span>`;
    return `<div class="card-visual-box ${extraClass}" style="background:${bg};">${inner}</div>`;
  }

  function getDistractors(targetCard, unitCards, countNeeded) {
    const pool = unitCards.filter((c) => c.id !== targetCard.id);
    let picks = shuffle(pool).slice(0, countNeeded);
    if (picks.length < countNeeded) {
      const allSameCat = Array.from(CARD_MAP.values()).filter(
        (c) => c.id !== targetCard.id && !picks.some((p) => p.id === c.id) && c.category === targetCard.category
      );
      picks = picks.concat(shuffle(allSameCat).slice(0, countNeeded - picks.length));
    }
    if (picks.length < countNeeded) {
      const fallback = Array.from(CARD_MAP.values()).filter(
        (c) => c.id !== targetCard.id && !picks.some((p) => p.id === c.id)
      );
      picks = picks.concat(shuffle(fallback).slice(0, countNeeded - picks.length));
    }
    return picks;
  }

  // ==================== 套用無障礙設定與 UI 同步 ====================
  function applyVisualSettings() {
    document.body.classList.toggle("reduce-motion", !!settings.reduceMotion);
    document.body.classList.toggle("high-contrast", !!settings.highContrast);
    document.body.classList.toggle("extra-large", !!settings.extraLarge);

    $("profileBadge").textContent = settings.presetName || "⚙️ 自訂模式";
    $("settingsBtnLabel").textContent = settings.lockSettings ? "長按設定" : "教師設定";

    // 同步首頁程度卡與快速障礙類別鈕
    document.querySelectorAll("#tierGrid .tier-card").forEach((el) => {
      el.classList.toggle("active", el.dataset.preset === settings.activePreset);
    });
    document.querySelectorAll("#quickDisabilityPills .chip-btn").forEach((el) => {
      el.classList.toggle("active", el.dataset.preset === settings.activePreset);
    });
    document.querySelectorAll("#presetGrid .preset-btn").forEach((el) => {
      el.classList.toggle("active", el.dataset.preset === settings.activePreset);
    });

    // 同步抽屜內分段按鈕
    document.querySelectorAll(".seg-control").forEach((ctrl) => {
      const key = ctrl.dataset.setting;
      const curVal = String(settings[key]);
      ctrl.querySelectorAll(".seg-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.val === curVal);
      });
    });

    // 同步開關
    document.querySelectorAll(".toggle-switch").forEach((sw) => {
      const key = sw.dataset.toggle;
      sw.classList.toggle("on", !!settings[key]);
      sw.setAttribute("aria-pressed", String(!!settings[key]));
    });

    // 掃描提示列
    const scanOn = settings.scanMode !== "off" && state.view !== "home";
    $("scanStatusBar").classList.toggle("hidden", !scanOn);
    if (scanOn) {
      $("scanHintText").textContent =
        settings.scanMode === "auto"
          ? "自動掃描中：按空白鍵 / Enter" + (settings.scanAnyTap ? " 或拍擊螢幕任意處選定" : " 選定")
          : "手動掃描中：按 Tab / 方向鍵移動，按空白鍵 / Enter 選定";
    }
  }

  function applyPreset(presetId) {
    const p = PRESETS[presetId];
    if (!p) return;
    settings = { ...settings, ...p, activePreset: presetId };
    if (p.defaultMode) {
      setMode(p.defaultMode);
    }
    saveSettings();
    applyVisualSettings();
    if (state.view === "practice") {
      renderCurrentStage();
      restartScan();
    }
  }

  function setMode(mode) {
    state.mode = mode;
    document.querySelectorAll("#modeGrid .mode-card").forEach((card) => {
      card.classList.toggle("active", card.dataset.mode === mode);
    });
  }

  // ==================== 學生選單 ====================
  function renderStudentSelector() {
    const names = new Set(["全班共用"]);
    iepLists.forEach((l) => {
      if (l.studentName) names.add(l.studentName);
    });
    records.forEach((r) => {
      if (r.student) names.add(r.student);
    });
    if (!names.has(state.activeStudent)) names.add(state.activeStudent);

    const sel = $("activeStudentSelect");
    sel.innerHTML = Array.from(names)
      .map((n) => `<option value="${escapeHtml(n)}" ${n === state.activeStudent ? "selected" : ""}>${escapeHtml(n)}</option>`)
      .join("");
  }

  // ==================== 首頁渲染：IEP 清單、WW1–WW8 冊別與單元 ====================
  function renderIepLists() {
    const grid = $("iepListGrid");
    if (!iepLists.length) {
      grid.innerHTML = `<div class="iep-empty">尚未建立自選詞彙清單，點擊右上角「＋ 新增 / 編輯自選清單」即可跨學期挑選練習詞彙。</div>`;
      return;
    }
    grid.innerHTML = iepLists
      .map((list) => {
        const validCards = list.cardIds.map((id) => CARD_MAP.get(id)).filter(Boolean);
        const previews = validCards
          .slice(0, 5)
          .map((c) => `<span class="unit-word-pill">${escapeHtml(c.emoji || "•")} ${escapeHtml(c.word)}</span>`)
          .join("");
        return `
          <div class="unit-card" style="--unit-accent:#7C3AED;" data-iep-launch="${escapeHtml(list.id)}" tabindex="0" role="button">
            <div>
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
                <div class="unit-card-title">🎯 ${escapeHtml(list.studentName)}｜${escapeHtml(list.title)}</div>
                <div class="iep-card-actions teacher-ctrl">
                  <button class="icon-mini-btn" data-iep-edit="${escapeHtml(list.id)}" title="編輯此清單">✏️</button>
                  <button class="icon-mini-btn" data-iep-del="${escapeHtml(list.id)}" title="刪除此清單">🗑️</button>
                </div>
              </div>
              <div class="unit-card-theme">自選跨學期詞彙（共 ${validCards.length} 張圖卡）</div>
            </div>
            <div class="unit-preview-row">${previews}${validCards.length > 5 ? `<span class="unit-word-pill">+${validCards.length - 5}</span>` : ""}</div>
            <div class="unit-card-footer">
              <span>點此立即開始練習</span>
              <span>▶ 開始</span>
            </div>
          </div>`;
      })
      .join("");

    grid.querySelectorAll("[data-iep-launch]").forEach((el) => {
      el.addEventListener("click", (e) => {
        if (e.target.closest("[data-iep-edit]") || e.target.closest("[data-iep-del]")) return;
        const list = iepLists.find((l) => l.id === el.dataset.iepLaunch);
        if (!list) return;
        state.activeStudent = list.studentName || state.activeStudent;
        localStorage.setItem(ACTIVE_STUDENT_KEY, state.activeStudent);
        renderStudentSelector();
        launchIepList(list);
      });
    });

    grid.querySelectorAll("[data-iep-edit]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openIepModal(btn.dataset.iepEdit);
      });
    });

    grid.querySelectorAll("[data-iep-del]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const id = btn.dataset.iepDel;
        iepLists = iepLists.filter((l) => l.id !== id);
        saveIepLists();
        renderIepLists();
        renderStudentSelector();
      });
    });
  }

  function renderBookTabs() {
    const gradeSel = $("gradeBookSelect");
    gradeSel.innerHTML = DATA.books
      .map(
        (b) =>
          `<option value="${b.id}" ${b.id === state.activeBookId ? "selected" : ""}>${b.icon} ${escapeHtml(b.title)}</option>`
      )
      .join("");
  }

  function renderBookUnits() {
    const book = DATA.books.find((b) => b.id === state.activeBookId) || DATA.books[0];
    if (!book.units.some((u) => u.id === state.activeUnitId)) {
      state.activeUnitId = book.units[0].id;
    }

    const unitSel = $("unitSelect");
    unitSel.innerHTML = book.units
      .map(
        (u) =>
          `<option value="${escapeHtml(u.id)}" ${u.id === state.activeUnitId ? "selected" : ""}>${escapeHtml(u.title)}（${u.cards.length} 字）</option>`
      )
      .join("");

    const totalWords = book.units.reduce((sum, u) => sum + u.cards.length, 0);
    $("bookSummaryBar").style.borderLeftColor = book.color;
    $("bookSummaryBar").innerHTML = `
      <span>${book.icon} ${escapeHtml(book.title)} — ${escapeHtml(book.summary)}</span>
      <span>共 ${book.units.length} 單元・${totalWords} 個核心詞彙</span>
    `;

    const grid = $("unitGrid");
    grid.innerHTML = book.units
      .map((u) => {
        const pills = u.cards
          .slice(0, 5)
          .map((c) => `<span class="unit-word-pill">${escapeHtml(c.emoji || "•")} ${escapeHtml(c.word)}</span>`)
          .join("");
        const hasRealPic = u.cards.some((c) => !!getCardImageSrc(c));
        const isSelected = u.id === state.activeUnitId;
        return `
          <button class="unit-card ${isSelected ? "selected-unit" : ""}" style="--unit-accent:${book.color};" data-unit="${escapeHtml(u.id)}">
            <div>
              <div class="unit-card-title">${escapeHtml(u.title)}</div>
              <div class="unit-card-theme">${escapeHtml(u.theme)}</div>
            </div>
            <div class="unit-preview-row">${pills}${u.cards.length > 5 ? `<span class="unit-word-pill">+${u.cards.length - 5}</span>` : ""}</div>
            <div class="unit-card-footer">
              <span>${hasRealPic ? "🖼️ 含真實圖卡" : "🎨 高對比圖卡"}・${u.cards.length} 字</span>
              <span>▶ 開始</span>
            </div>
          </button>`;
      })
      .join("");

    grid.querySelectorAll("[data-unit]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.activeUnitId = btn.dataset.unit;
        const u = UNIT_MAP.get(btn.dataset.unit);
        if (u) startPractice(u);
      });
    });
  }

  // ==================== 啟動練習流程 ====================
  function launchIepList(list) {
    const cards = list.cardIds.map((id) => CARD_MAP.get(id)).filter(Boolean);
    if (!cards.length) return;
    const virtualUnit = {
      id: list.id,
      bookId: "iep",
      bookCode: "自選清單",
      bookColor: "#7C3AED",
      title: `${list.studentName} - ${list.title}`,
      theme: "自選跨學期詞彙練習",
      cards,
      aac: {
        type: "builder",
        promptEn: "Tap a picture to speak!",
        promptZh: "點選一張圖卡，說出你的需求或回答",
        template: (c) => c.phraseEn || `I want ${c.word}.`
      },
      dailyPhrases: [
        { en: "Help me, please.", zh: "請幫幫我。", emoji: "🤝", bg: "#DBEAFE" },
        { en: "Yes, please.", zh: "好的，謝謝。", emoji: "✅", bg: "#DCFCE7" },
        { en: "No, thank you.", zh: "不用了，謝謝。", emoji: "🙅", bg: "#FEE2E2" },
        { en: "I need a break.", zh: "我想休息一下。", emoji: "🛋️", bg: "#FEF3C7" }
      ]
    };
    startPractice(virtualUnit);
  }

  function buildRoundQueue(cards) {
    if (state.mode === "explore" || state.mode === "cause") {
      return cards.slice();
    }
    const targetLen = Number(settings.roundLength) || 5;
    const out = [];
    while (out.length < targetLen) {
      const batch = shuffle(cards);
      for (const c of batch) {
        if (out.length < targetLen) out.push(c);
      }
    }
    return out;
  }

  function startPractice(unit) {
    state.currentUnit = unit;
    state.view = "practice";
    state.queue = buildRoundQueue(unit.cards);
    state.idx = 0;
    state.roundResults = [];
    state.hadMistakeOnCurrent = false;
    state.lockedAnswer = false;
    state.startTime = Date.now();
    state.causeTapCount = 0;
    state.aacSubTab = "sentence";
    state.aacYesNoIdx = 0;

    $("homeView").classList.add("hidden");
    $("completeView").classList.add("hidden");
    $("practiceView").classList.remove("hidden");
    $("btnHomeTop").classList.remove("hidden");

    $("practiceUnitTitle").textContent = `${unit.bookCode}｜${unit.title}`;
    $("practiceModeTag").textContent = MODE_LABELS[state.mode] || state.mode;

    renderQuickModeSwitcher();
    applyVisualSettings();
    renderCurrentStage();
    restartScan();
  }

  function renderQuickModeSwitcher() {
    const wrap = $("practiceQuickModes");
    wrap.innerHTML = Object.keys(MODE_LABELS)
      .map(
        (m) => `
        <button class="chip-btn ${m === state.mode ? "active" : ""}" data-qmode="${m}">
          ${MODE_LABELS[m]}
        </button>`
      )
      .join("");
    wrap.querySelectorAll("[data-qmode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setMode(btn.dataset.qmode);
        startPractice(state.currentUnit);
      });
    });
  }

  function goHome() {
    stopScan();
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    state.view = "home";
    $("practiceView").classList.add("hidden");
    $("completeView").classList.add("hidden");
    $("homeView").classList.remove("hidden");
    $("btnHomeTop").classList.add("hidden");
    hideFeedback();
    applyVisualSettings();
  }

  function renderProgress() {
    const showProgress = state.mode !== "aac";
    $("teacchProgressWrap").classList.toggle("hidden", !showProgress);
    if (!showProgress) return;
    const total = state.queue.length;
    const dots = [];
    for (let i = 0; i < total; i++) {
      let cls = "p-dot";
      let txt = "";
      if (i < state.idx) {
        cls += " done";
        txt = "✓";
      } else if (i === state.idx) {
        cls += " current";
      }
      dots.push(`<span class="${cls}">${txt}</span>`);
    }
    $("progressDots").innerHTML = dots.join("");
    $("progressText").textContent = `${Math.min(state.idx + 1, total)} / ${total}`;
  }

  function showFeedback(text, kind) {
    const bar = $("feedbackBar");
    bar.textContent = text;
    bar.className = `feedback-bar ${kind}`;
  }

  function hideFeedback() {
    $("feedbackBar").className = "feedback-bar hidden";
  }

  // ==================== 核心練習舞台分派 ====================
  function renderCurrentStage() {
    hideFeedback();
    renderProgress();
    state.hadMistakeOnCurrent = false;
    state.lockedAnswer = false;
    $("practiceStage").onclick = null;

    if (state.mode === "cause") return renderCauseMode();
    if (state.mode === "explore") return renderExploreMode();
    if (state.mode === "listen") return renderQuizMode("listen");
    if (state.mode === "match") return renderMatchMode();
    if (state.mode === "aac") return renderAacMode();
    if (state.mode === "sentence") return renderQuizMode("sentence");
  }

  // ---------- 模式 1：極重度「因果大按鈕」 ----------
  function renderCauseMode() {
    const card = state.queue[state.idx];
    const stage = $("practiceStage");
    stage.innerHTML = `
      <div class="cause-hint-banner">👆 碰觸下方大圖卡（或按空白鍵 / 外接開關）立即發音與給星星！</div>
      <button id="causeBigBtn" class="cause-stage-btn scan-item" data-scan-label="${escapeHtml(card.word)} ${escapeHtml(card.zh)}">
        <div class="cause-stars-bar" id="causeStarsBar">${"⭐".repeat(Math.min(state.causeTapCount, 5))}</div>
        ${renderVisualBoxHtml(card, "cause-visual")}
        <div class="cause-word">${escapeHtml(card.word)}</div>
        ${settings.showChinese ? `<div class="cause-zh">${escapeHtml(card.zh)}</div>` : ""}
      </button>
      <div class="nav-action-row">
        <button id="btnCauseReplay" class="big-action-btn scan-item" data-scan-label="再聽一次">🔊 再聽一次</button>
        <button id="btnCauseNext" class="big-action-btn primary scan-item" data-scan-label="下一個">
          ${state.idx < state.queue.length - 1 ? "➡️ 換下一張" : "🎉 完成這回合"}
        </button>
      </div>
    `;

    const triggerCause = () => {
      if (!canAct()) return;
      state.causeTapCount += 1;
      const btn = $("causeBigBtn");
      if (btn) {
        btn.classList.add("pulse-hit");
        setTimeout(() => btn.classList.remove("pulse-hit"), 450);
      }
      const starsEl = $("causeStarsBar");
      if (starsEl) starsEl.textContent = "⭐".repeat(Math.min(state.causeTapCount, 5));
      playChime("ok");
      speak(card.word, card.zh);
      showFeedback(`🌟 好棒！${card.word}（${card.zh}）`, "ok");
    };

    $("causeBigBtn").addEventListener("click", triggerCause);
    $("btnCauseReplay").addEventListener("click", triggerCause);
    stage.onclick = (e) => {
      if (state.mode !== "cause" || settings.scanMode !== "off") return;
      if (e.target.closest("button")) return;
      triggerCause();
    };
    $("btnCauseNext").addEventListener("click", () => {
      if (!canAct()) return;
      state.roundResults.push({ cardId: card.id, independent: true });
      state.causeTapCount = 0;
      advanceStep();
    });

    // 初次呈現自動溫和唸一次
    setTimeout(() => speak(card.word, card.zh), 250);
  }

  // ---------- 模式 2：看圖聽音 ----------
  function renderExploreMode() {
    const card = state.queue[state.idx];
    const stage = $("practiceStage");
    stage.innerHTML = `
      <div id="exploreCardTap" class="explore-card scan-item" role="button" tabindex="0" data-scan-label="${escapeHtml(card.word)}">
        ${renderVisualBoxHtml(card)}
        <div class="explore-word">${escapeHtml(card.word)}</div>
        ${settings.showChinese ? `<div class="explore-zh">${escapeHtml(card.zh)}</div>` : ""}
        ${
          card.phraseEn
            ? `<div class="explore-phrase-box">
                <div class="explore-phrase-en">${escapeHtml(card.phraseEn)}</div>
                ${settings.showChinese && card.phraseZh ? `<div class="explore-phrase-zh">${escapeHtml(card.phraseZh)}</div>` : ""}
              </div>`
            : ""
        }
      </div>
      <div class="nav-action-row">
        <button id="btnExpPrev" class="big-action-btn scan-item" ${state.idx === 0 ? "disabled" : ""} data-scan-label="上一張">⬅ 上一張</button>
        <button id="btnExpWord" class="big-action-btn primary scan-item" data-scan-label="唸單字">🔊 唸單字</button>
        ${card.phraseEn ? `<button id="btnExpPhrase" class="big-action-btn scan-item" data-scan-label="唸例句">💬 唸例句</button>` : ""}
        <button id="btnExpPhoto" class="big-action-btn teacher-ctrl" title="替換為學生生活真實照片">📷 換真實照片</button>
        <button id="btnExpNext" class="big-action-btn primary scan-item" data-scan-label="下一張">
          ${state.idx < state.queue.length - 1 ? "下一張 ➡" : "🎉 完成"}
        </button>
      </div>
    `;

    const speakWord = () => {
      if (!canAct()) return;
      playChime("tap");
      speak(card.word, card.zh);
    };
    $("exploreCardTap").addEventListener("click", speakWord);
    $("btnExpWord").addEventListener("click", speakWord);
    if ($("btnExpPhrase")) {
      $("btnExpPhrase").addEventListener("click", () => {
        if (!canAct()) return;
        playChime("tap");
        speak(card.phraseEn, card.phraseZh);
      });
    }
    $("btnExpPhoto").addEventListener("click", () => triggerPhotoUpload(card.id));
    $("btnExpPrev").addEventListener("click", () => {
      if (state.idx > 0) {
        state.idx -= 1;
        renderCurrentStage();
        restartScan();
      }
    });
    $("btnExpNext").addEventListener("click", () => {
      if (!canAct()) return;
      state.roundResults.push({ cardId: card.id, independent: true });
      advanceStep();
    });

    setTimeout(() => speak(card.word, card.zh), 250);
  }

  // ---------- 模式 3（聽音選圖）＆ 模式 6（情境句型聽選） ----------
  function renderQuizMode(quizType) {
    const target = state.queue[state.idx];
    const choiceCount = Math.min(Number(settings.choiceCount) || 2, Math.max(2, state.currentUnit.cards.length));
    const distractors = getDistractors(target, state.currentUnit.cards, choiceCount - 1);
    const options = shuffle([target, ...distractors]);

    const isSentence = quizType === "sentence";
    const spokenEn = isSentence ? target.phraseEn || target.word : target.word;
    const spokenZh = isSentence ? target.phraseZh || target.zh : target.zh;
    const showPromptText = isSentence || settings.showWordInListen;

    const stage = $("practiceStage");
    stage.innerHTML = `
      <div class="prompt-box">
        <div class="prompt-main">
          <span class="prompt-label">${isSentence ? "🧩 仔細聽生活句子，選出正確圖片" : "🔊 仔細聽英文單字，選出正確圖片"}</span>
          ${showPromptText ? `<span class="prompt-en">${escapeHtml(spokenEn)}</span>` : `<span class="prompt-en">👂 請聽語音選圖</span>`}
          ${settings.showChinese && showPromptText ? `<span class="prompt-zh">${escapeHtml(spokenZh)}</span>` : ""}
        </div>
        <button id="btnQuizSpeak" class="big-action-btn primary scan-item" data-scan-label="再聽一次題目">🔊 再聽一次</button>
      </div>
      <div class="choice-grid cols-${choiceCount}" id="choiceGrid">
        ${options
          .map(
            (opt) => `
          <button class="choice-card scan-item" data-card-id="${escapeHtml(opt.id)}" data-scan-label="${escapeHtml(opt.zh)}">
            ${renderVisualBoxHtml(opt)}
            ${settings.showChinese ? `<span class="choice-sub-zh">${escapeHtml(opt.zh)}</span>` : ""}
          </button>`
          )
          .join("")}
      </div>
    `;

    $("btnQuizSpeak").addEventListener("click", () => speak(spokenEn, spokenZh));

    stage.querySelectorAll(".choice-card").forEach((btn) => {
      btn.addEventListener("click", () => handleChoiceClick(btn, target, spokenEn, spokenZh));
    });

    setTimeout(() => speak(spokenEn, spokenZh), 260);
  }

  // ---------- 模式 4：圖字配對 ----------
  function renderMatchMode() {
    const target = state.queue[state.idx];
    const dir = settings.matchDir || "pic2word";
    const choiceCount = Math.min(Number(settings.choiceCount) || 2, Math.max(2, state.currentUnit.cards.length));
    const distractors = getDistractors(target, state.currentUnit.cards, choiceCount - 1);
    const options = shuffle([target, ...distractors]);

    const stage = $("practiceStage");
    if (dir === "pic2word") {
      stage.innerHTML = `
        <div class="prompt-box">
          <div class="match-cue-card">${renderVisualBoxHtml(target)}</div>
          <div class="prompt-main" style="flex:1;">
            <span class="prompt-label">🔤 看這張圖卡，選出正確的英文單字</span>
            ${settings.showChinese ? `<span class="prompt-zh" style="font-size:1.3rem;">提示：${escapeHtml(target.zh)}</span>` : ""}
          </div>
          <button id="btnMatchSpeak" class="big-action-btn primary scan-item" data-scan-label="聽發音">🔊 聽發音</button>
        </div>
        <div class="choice-grid cols-${choiceCount}" id="choiceGrid">
          ${options
            .map((opt) => {
              const inner = opt.wordCard
                ? `<div class="card-visual-box" style="background:#FFFFFF;max-height:170px;"><img src="${escapeHtml(opt.wordCard)}" alt="${escapeHtml(opt.word)}" data-fallback-word="${escapeHtml(opt.word)}" /></div>`
                : `<div class="choice-word-big">${escapeHtml(opt.word)}</div>`;
              return `
                <button class="choice-card scan-item" data-card-id="${escapeHtml(opt.id)}" data-scan-label="${escapeHtml(opt.word)}">
                  ${inner}
                </button>`;
            })
            .join("")}
        </div>
      `;
    } else {
      stage.innerHTML = `
        <div class="prompt-box">
          <div class="prompt-main">
            <span class="prompt-label">🔤 看這個英文單字，選出正確的圖片</span>
            <span class="prompt-en">${escapeHtml(target.word)}</span>
            ${settings.showChinese ? `<span class="prompt-zh">${escapeHtml(target.zh)}</span>` : ""}
          </div>
          <button id="btnMatchSpeak" class="big-action-btn primary scan-item" data-scan-label="聽發音">🔊 聽發音</button>
        </div>
        <div class="choice-grid cols-${choiceCount}" id="choiceGrid">
          ${options
            .map(
              (opt) => `
              <button class="choice-card scan-item" data-card-id="${escapeHtml(opt.id)}" data-scan-label="${escapeHtml(opt.zh)}">
                ${renderVisualBoxHtml(opt)}
                ${settings.showChinese ? `<span class="choice-sub-zh">${escapeHtml(opt.zh)}</span>` : ""}
              </button>`
            )
            .join("")}
        </div>
      `;
    }

    $("btnMatchSpeak").addEventListener("click", () => speak(target.word, target.zh));
    stage.querySelectorAll(".choice-card").forEach((btn) => {
      btn.addEventListener("click", () => handleChoiceClick(btn, target, target.word, target.zh));
    });

    setTimeout(() => speak(target.word, target.zh), 260);
  }

  function handleChoiceClick(btn, target, spokenEn, spokenZh) {
    if (state.lockedAnswer || !canAct()) return;
    const pickedId = btn.dataset.cardId;
    if (pickedId === target.id) {
      state.lockedAnswer = true;
      btn.classList.add("correct");
      playChime("ok");
      speak(spokenEn, spokenZh);
      showFeedback(`⭐ 答對了！${target.word}（${target.zh}）`, "ok");
      state.roundResults.push({
        cardId: target.id,
        independent: !state.hadMistakeOnCurrent
      });
      setTimeout(() => {
        advanceStep();
      }, 1350);
    } else {
      state.hadMistakeOnCurrent = true;
      playChime("guide");
      if (settings.errorless) {
        btn.classList.add("dimmed");
        const correctBtn = document.querySelector(`#choiceGrid .choice-card[data-card-id="${CSS.escape(target.id)}"]`);
        if (correctBtn) correctBtn.classList.add("guided-glow");
        showFeedback("💡 沒關係，看看發亮的那一張再試一次喔！", "guide");
        speak(spokenEn, spokenZh);
      } else {
        showFeedback("💡 再聽一次想想看喔！", "guide");
        speak(spokenEn, spokenZh);
      }
    }
  }

  // ---------- 模式 5：生活溝通板 AAC ----------
  function renderAacMode() {
    const unit = state.currentUnit;
    const stage = $("practiceStage");
    const hasDaily = Array.isArray(unit.dailyPhrases) && unit.dailyPhrases.length > 0;

    const tabsHtml = `
      <div class="aac-tabs">
        <button class="aac-tab-btn ${state.aacSubTab === "sentence" ? "active" : ""}" data-aac-tab="sentence">
          💬 本課句型溝通板
        </button>
        ${
          hasDaily
            ? `<button class="aac-tab-btn ${state.aacSubTab === "phrases" ? "active" : ""}" data-aac-tab="phrases">
                🗣️ 生活功能用語板（${unit.dailyPhrases.length} 句）
              </button>`
            : ""
        }
      </div>
    `;

    if (state.aacSubTab === "phrases" && hasDaily) {
      stage.innerHTML = `
        ${tabsHtml}
        <div class="aac-output-bar">
          <div id="aacOutputText" class="aac-output-text">👆 點選下方任一張生活用語卡即可大聲說出來</div>
          <button id="btnAacRepeat" class="big-action-btn primary" style="min-height:48px;min-width:110px;">🔊 重唸</button>
        </div>
        <div class="aac-phrase-grid">
          ${unit.dailyPhrases
            .map(
              (p, i) => `
            <button class="aac-phrase-btn scan-item" style="background:${p.bg || "#EEF2F7"};" data-phrase-idx="${i}" data-scan-label="${escapeHtml(p.zh)}">
              <span class="aac-phrase-emoji" aria-hidden="true">${escapeHtml(p.emoji || "💬")}</span>
              <span class="aac-phrase-en">${escapeHtml(p.en)}</span>
              <span class="aac-phrase-zh">${escapeHtml(p.zh)}</span>
            </button>`
            )
            .join("")}
        </div>
      `;

      let lastSpoken = null;
      stage.querySelectorAll("[data-phrase-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (!canAct()) return;
          const p = unit.dailyPhrases[Number(btn.dataset.phraseIdx)];
          lastSpoken = p;
          $("aacOutputText").textContent = `${p.emoji || ""} ${p.en}（${p.zh}）`;
          playChime("ok");
          speak(p.en, p.zh);
        });
      });
      $("btnAacRepeat").addEventListener("click", () => {
        if (lastSpoken) speak(lastSpoken.en, lastSpoken.zh);
      });
    } else if (unit.aac && unit.aac.type === "yesno") {
      const card = unit.cards[state.aacYesNoIdx % unit.cards.length];
      const qEn = unit.aac.questionFn(card);
      const qZh = unit.aac.questionZhFn(card);
      stage.innerHTML = `
        ${tabsHtml}
        <div class="prompt-box">
          <div class="match-cue-card">${renderVisualBoxHtml(card)}</div>
          <div class="prompt-main" style="flex:1;">
            <span class="prompt-label">💬 Yes / No 溝通回應練習</span>
            <span class="prompt-en">${escapeHtml(qEn)}</span>
            ${settings.showChinese ? `<span class="prompt-zh">${escapeHtml(qZh)}</span>` : ""}
          </div>
          <button id="btnYnAsk" class="big-action-btn primary scan-item" data-scan-label="再問一次">🔊 唸問題</button>
        </div>
        <div class="aac-yesno-row">
          <button id="btnAacYes" class="aac-yesno-btn yes scan-item" data-scan-label="Yes ${escapeHtml(unit.aac.yesZh)}">
            <span>⭕ ${escapeHtml(unit.aac.yesText)}</span>
            <small style="font-size:1.05rem;">${escapeHtml(unit.aac.yesZh)}</small>
          </button>
          <button id="btnAacNo" class="aac-yesno-btn no scan-item" data-scan-label="No ${escapeHtml(unit.aac.noZh)}">
            <span>❌ ${escapeHtml(unit.aac.noText)}</span>
            <small style="font-size:1.05rem;">${escapeHtml(unit.aac.noZh)}</small>
          </button>
        </div>
        <div class="nav-action-row">
          <button id="btnYnNext" class="big-action-btn scan-item" data-scan-label="換下一張圖卡">➡️ 換下一張圖卡</button>
        </div>
      `;

      $("btnYnAsk").addEventListener("click", () => speak(qEn, qZh));
      $("btnAacYes").addEventListener("click", () => {
        if (!canAct()) return;
        playChime("ok");
        speak(unit.aac.yesText, unit.aac.yesZh);
        showFeedback(`⭕ 你回答了：${unit.aac.yesText}（${unit.aac.yesZh}）`, "ok");
      });
      $("btnAacNo").addEventListener("click", () => {
        if (!canAct()) return;
        playChime("tap");
        speak(unit.aac.noText, unit.aac.noZh);
        showFeedback(`❌ 你回答了：${unit.aac.noText}（${unit.aac.noZh}）`, "guide");
      });
      $("btnYnNext").addEventListener("click", () => {
        state.aacYesNoIdx = (state.aacYesNoIdx + 1) % unit.cards.length;
        renderAacMode();
        restartScan();
      });
      setTimeout(() => speak(qEn, qZh), 250);
    } else {
      const promptEn = (unit.aac && unit.aac.promptEn) || "Tap a picture to make a sentence!";
      const promptZh = (unit.aac && unit.aac.promptZh) || "點選下方圖卡，組合完整英文句子說出來";
      const tmpl = (unit.aac && unit.aac.template) || ((c) => c.phraseEn || `It's ${c.word}.`);

      stage.innerHTML = `
        ${tabsHtml}
        <div class="prompt-box">
          <div class="prompt-main">
            <span class="prompt-label">💬 點圖造句溝通板</span>
            <span class="prompt-en">${escapeHtml(promptEn)}</span>
            <span class="prompt-zh">${escapeHtml(promptZh)}</span>
          </div>
          <button id="btnAacAsk" class="big-action-btn primary scan-item" data-scan-label="唸問題">🔊 唸問題</button>
        </div>
        <div class="aac-output-bar">
          <div id="aacOutputText" class="aac-output-text">👇 點選下方任一張圖卡開始造句</div>
          <button id="btnAacSpeakOut" class="big-action-btn primary" style="min-height:48px;min-width:110px;">🔊 唸出句子</button>
        </div>
        <div class="aac-tile-grid">
          ${unit.cards
            .map(
              (c) => `
            <button class="choice-card scan-item" style="min-height:175px;padding:12px;" data-aac-card="${escapeHtml(c.id)}" data-scan-label="${escapeHtml(c.zh)}">
              ${renderVisualBoxHtml(c)}
              <strong style="font-size:1.1rem;">${escapeHtml(c.word)}</strong>
              ${settings.showChinese ? `<span class="choice-sub-zh" style="font-size:0.95rem;">${escapeHtml(c.zh)}</span>` : ""}
            </button>`
            )
            .join("")}
        </div>
      `;

      let lastSentenceEn = "";
      let lastSentenceZh = "";
      $("btnAacAsk").addEventListener("click", () => speak(promptEn, promptZh));
      $("btnAacSpeakOut").addEventListener("click", () => {
        if (lastSentenceEn) speak(lastSentenceEn, lastSentenceZh);
      });
      stage.querySelectorAll("[data-aac-card]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (!canAct()) return;
          const card = unit.cards.find((c) => c.id === btn.dataset.aacCard);
          if (!card) return;
          lastSentenceEn = tmpl(card);
          lastSentenceZh = card.phraseZh || card.zh;
          $("aacOutputText").textContent = `🗣️ ${lastSentenceEn}`;
          playChime("ok");
          speak(lastSentenceEn, lastSentenceZh);
          showFeedback(`🌟 說得真棒！${lastSentenceEn}`, "ok");
        });
      });
      setTimeout(() => speak(promptEn, promptZh), 250);
    }

    stage.querySelectorAll("[data-aac-tab]").forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        state.aacSubTab = tabBtn.dataset.aacTab;
        renderAacMode();
        restartScan();
      });
    });
  }

  // ==================== 回合推進與練習紀錄寫入 ====================
  function advanceStep() {
    state.idx += 1;
    if (state.idx >= state.queue.length) {
      finishRound();
    } else {
      renderCurrentStage();
      restartScan();
    }
  }

  function finishRound() {
    stopScan();
    state.view = "complete";
    $("practiceView").classList.add("hidden");
    $("completeView").classList.remove("hidden");
    hideFeedback();
    playChime("win");

    const total = state.roundResults.length || state.queue.length;
    const indep = state.roundResults.filter((r) => r.independent).length;
    const guided = total - indep;
    const pct = total > 0 ? Math.round((indep / total) * 100) : 100;
    const sec = Math.max(1, Math.round((Date.now() - state.startTime) / 1000));

    // 寫入課堂練習紀錄
    const rec = {
      id: "rec_" + Date.now(),
      timestamp: new Date().toLocaleString("zh-TW", { hour12: false }),
      student: state.activeStudent || "全班共用",
      profile: settings.presetName || "自訂",
      book: state.currentUnit.bookCode || "英語",
      unit: state.currentUnit.title,
      mode: MODE_LABELS[state.mode] || state.mode,
      total,
      independent: indep,
      guided,
      accuracy: pct,
      durationSec: sec
    };
    records.unshift(rec);
    if (records.length > 500) records = records.slice(0, 500);
    saveRecords();

    $("completeStars").textContent = "⭐".repeat(Math.min(5, Math.max(3, Math.ceil(pct / 20))));
    $("completeTitle").textContent = "太棒了！練習完成！";
    $("completeSub").textContent = `${rec.student} 完成了「${state.currentUnit.title}」，已自動儲存至課堂練習紀錄！`;
    $("completeStats").innerHTML = `
      <div class="stat-pill">完成題數：${total} 題</div>
      <div class="stat-pill">獨立完成：${indep} 題</div>
      <div class="stat-pill">引導完成：${guided} 題</div>
      <div class="stat-pill">耗時：${sec} 秒</div>
    `;

    speak("Great job! Well done!", "太棒了！你完成了所有練習！");
    applyVisualSettings();
    restartScan();
  }

  // ==================== 特殊開關掃描引擎（單鍵自動／雙鍵手動） ====================
  function getScanItems() {
    const scope = state.view === "complete" ? $("completeView") : $("practiceStage");
    if (!scope) return [];
    return Array.from(scope.querySelectorAll(".scan-item")).filter(
      (el) => !el.disabled && !el.classList.contains("dimmed") && el.offsetParent !== null
    );
  }

  function clearScanHighlight() {
    document.querySelectorAll(".scan-active").forEach((el) => el.classList.remove("scan-active"));
  }

  function stopScan() {
    if (state.scanTimer) {
      clearInterval(state.scanTimer);
      state.scanTimer = null;
    }
    state.scanIndex = -1;
    clearScanHighlight();
  }

  function stepScan() {
    const items = getScanItems();
    if (!items.length) return;
    clearScanHighlight();
    state.scanIndex = (state.scanIndex + 1) % items.length;
    const activeEl = items[state.scanIndex];
    activeEl.classList.add("scan-active");
    if (settings.scanSpeak) {
      const lbl = activeEl.dataset.scanLabel || activeEl.textContent.trim().slice(0, 20);
      if (lbl) speak("", lbl);
    }
  }

  function restartScan() {
    stopScan();
    if (settings.scanMode === "off" || state.view === "home") return;
    if (settings.scanMode === "auto") {
      stepScan();
      const speed = Number(settings.scanSpeed) || 2800;
      state.scanTimer = setInterval(stepScan, speed);
    } else if (settings.scanMode === "manual") {
      stepScan();
    }
  }

  function activateScannedItem() {
    const items = getScanItems();
    if (!items.length) return;
    const idx = state.scanIndex >= 0 && state.scanIndex < items.length ? state.scanIndex : 0;
    items[idx].click();
  }

  document.addEventListener("keydown", (e) => {
    if (state.view === "home") return;
    if (!$("settingsDrawer").classList.contains("hidden") || !$("iepModal").classList.contains("hidden")) return;

    // 極重度因果模式：空白鍵 / Enter 直接觸發大按鈕
    if (state.mode === "cause" && settings.scanMode === "off" && (e.code === "Space" || e.code === "Enter")) {
      e.preventDefault();
      const bigBtn = $("causeBigBtn");
      if (bigBtn) bigBtn.click();
      return;
    }

    if (settings.scanMode === "off") return;
    if (e.code === "Space" || e.code === "Enter") {
      e.preventDefault();
      activateScannedItem();
    } else if (settings.scanMode === "manual" && (e.code === "Tab" || e.code === "ArrowRight" || e.code === "ArrowDown")) {
      e.preventDefault();
      stepScan();
    }
  });

  // 全螢幕拍擊選定（腦麻開關輔助）
  document.addEventListener("pointerdown", (e) => {
    if (state.view !== "practice" && state.view !== "complete") return;
    if (settings.scanMode === "off" || !settings.scanAnyTap) return;
    if (e.target.closest(".topbar") || e.target.closest(".teacher-ctrl") || e.target.closest(".drawer-panel") || e.target.closest(".modal-panel")) {
      return;
    }
    e.preventDefault();
    activateScannedItem();
  });

  // ==================== 教師設定抽屜（含防誤觸長按鎖） ====================
  function openSettingsDrawer() {
    stopScan();
    applyVisualSettings();
    $("settingsDrawer").classList.remove("hidden");
  }

  function closeSettingsDrawer() {
    $("settingsDrawer").classList.add("hidden");
    if (state.view !== "home") restartScan();
  }

  function setupSettingsHoldButton() {
    const btn = $("btnOpenSettings");
    const bar = $("settingsHoldBar");
    let holdTimer = null;
    let holdStart = 0;

    const resetBar = () => {
      if (holdTimer) cancelAnimationFrame(holdTimer);
      holdTimer = null;
      bar.style.width = "0%";
    };

    btn.addEventListener("pointerdown", () => {
      if (!settings.lockSettings) {
        openSettingsDrawer();
        return;
      }
      holdStart = Date.now();
      const tick = () => {
        const pct = Math.min(100, ((Date.now() - holdStart) / 1200) * 100);
        bar.style.width = pct + "%";
        if (pct >= 100) {
          resetBar();
          openSettingsDrawer();
        } else {
          holdTimer = requestAnimationFrame(tick);
        }
      };
      holdTimer = requestAnimationFrame(tick);
    });
    btn.addEventListener("pointerup", resetBar);
    btn.addEventListener("pointerleave", resetBar);
    btn.addEventListener("pointercancel", resetBar);
  }

  // ==================== IEP 清單編輯彈窗 ====================
  function openIepModal(editId) {
    state.editingIepId = editId || null;
    const filterSel = $("iepFilterBook");
    filterSel.innerHTML =
      `<option value="all">全部學期（全部詞彙）</option>` +
      DATA.books.map((b) => `<option value="${b.id}">${b.icon} ${escapeHtml(b.title)}</option>`).join("");

    if (editId) {
      const existing = iepLists.find((l) => l.id === editId);
      $("iepStudentName").value = existing ? existing.studentName : "";
      $("iepListTitle").value = existing ? existing.title : "";
      state.iepDraftSelected = new Set(existing ? existing.cardIds : []);
    } else {
      $("iepStudentName").value = "";
      $("iepListTitle").value = "";
      state.iepDraftSelected = new Set();
    }

    renderIepPickerCards();
    $("iepModal").classList.remove("hidden");
  }

  function renderIepPickerCards() {
    const bookFilter = $("iepFilterBook").value;
    $("iepSelectedCount").textContent = `已選取 ${state.iepDraftSelected.size} 個詞彙`;
    const cards = Array.from(CARD_MAP.values()).filter((c) => bookFilter === "all" || c.bookId === bookFilter);
    const wrap = $("iepCardPicker");
    wrap.innerHTML = cards
      .map((c) => {
        const sel = state.iepDraftSelected.has(c.id);
        const src = getCardImageSrc(c);
        const thumb = src
          ? `<img src="${escapeHtml(src)}" alt="" data-fallback-thumb="${escapeHtml(c.emoji || "🖼️")}" />`
          : `<span>${escapeHtml(c.emoji || "🖼️")}</span>`;
        return `
          <button class="picker-item ${sel ? "selected" : ""}" data-pick-card="${escapeHtml(c.id)}">
            <div class="picker-thumb" style="background:${c.bg || "#EEF2F7"};">${thumb}</div>
            <div class="picker-word">${escapeHtml(c.word)}</div>
            <div class="picker-zh">${escapeHtml(c.zh)}・${escapeHtml(c.bookCode)}</div>
          </button>`;
      })
      .join("");

    wrap.querySelectorAll("[data-pick-card]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.pickCard;
        if (state.iepDraftSelected.has(id)) {
          state.iepDraftSelected.delete(id);
        } else {
          state.iepDraftSelected.add(id);
        }
        renderIepPickerCards();
      });
    });
  }

  function saveCurrentIepList() {
    const studentName = $("iepStudentName").value.trim() || "未命名學生";
    const title = $("iepListTitle").value.trim() || "自選英語詞彙清單";
    const cardIds = Array.from(state.iepDraftSelected);
    if (cardIds.length < 2) {
      alert("請至少選取 2 個詞彙，以便進行聽音選圖與配對練習！");
      return;
    }
    if (state.editingIepId) {
      const idx = iepLists.findIndex((l) => l.id === state.editingIepId);
      if (idx >= 0) {
        iepLists[idx] = { ...iepLists[idx], studentName, title, cardIds };
      }
    } else {
      iepLists.unshift({
        id: "iep_" + Date.now(),
        studentName,
        title,
        cardIds
      });
    }
    saveIepLists();
    renderIepLists();
    renderStudentSelector();
    $("iepModal").classList.add("hidden");
  }

  // ==================== 課堂練習紀錄與 CSV 匯出 ====================
  function openRecordsModal() {
    const students = Array.from(new Set(records.map((r) => r.student)));
    const filterSel = $("recordsStudentFilter");
    filterSel.innerHTML =
      `<option value="all">全部學生（${records.length} 筆）</option>` +
      students.map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join("");
    renderRecordsTable();
    $("recordsModal").classList.remove("hidden");
  }

  function renderRecordsTable() {
    const studentFilter = $("recordsStudentFilter").value;
    const list = studentFilter === "all" ? records : records.filter((r) => r.student === studentFilter);

    const totalSessions = list.length;
    const totalQuestions = list.reduce((s, r) => s + (r.total || 0), 0);
    const totalIndep = list.reduce((s, r) => s + (r.independent || 0), 0);
    const avgAcc = totalQuestions > 0 ? Math.round((totalIndep / totalQuestions) * 100) : 0;
    const uniqueUnits = new Set(list.map((r) => r.unit)).size;

    $("recordsSummaryCards").innerHTML = `
      <div class="summary-stat-box"><div class="summary-stat-val">${totalSessions}</div><div class="summary-stat-lbl">練習回合數</div></div>
      <div class="summary-stat-box"><div class="summary-stat-val">${totalQuestions}</div><div class="summary-stat-lbl">累計完成題數</div></div>
      <div class="summary-stat-box"><div class="summary-stat-val">${avgAcc}%</div><div class="summary-stat-lbl">獨立完成率</div></div>
      <div class="summary-stat-box"><div class="summary-stat-val">${uniqueUnits}</div><div class="summary-stat-lbl">練習單元數</div></div>
    `;

    const wrap = $("recordsTableWrap");
    if (!list.length) {
      wrap.innerHTML = `<div style="padding:28px;text-align:center;color:var(--text-muted);font-weight:700;">目前尚無練習紀錄。完成任一回合後會自動記錄於此。</div>`;
      return;
    }

    wrap.innerHTML = `
      <table class="records-table">
        <thead>
          <tr>
            <th>日期時間</th>
            <th>學生</th>
            <th>學習模式</th>
            <th>學期／單元</th>
            <th>練習方式</th>
            <th>總題數</th>
            <th>獨立完成</th>
            <th>引導完成</th>
            <th>獨立率</th>
            <th>耗時</th>
          </tr>
        </thead>
        <tbody>
          ${list
            .map(
              (r) => `
            <tr>
              <td>${escapeHtml(r.timestamp)}</td>
              <td><strong>${escapeHtml(r.student)}</strong></td>
              <td>${escapeHtml(r.profile)}</td>
              <td>${escapeHtml(r.book)}｜${escapeHtml(r.unit)}</td>
              <td>${escapeHtml(r.mode)}</td>
              <td>${r.total}</td>
              <td>${r.independent}</td>
              <td>${r.guided}</td>
              <td><strong>${r.accuracy}%</strong></td>
              <td>${r.durationSec} 秒</td>
            </tr>`
            )
            .join("")}
        </tbody>
      </table>
    `;
  }

  function exportRecordsCsv() {
    if (!records.length) {
      alert("目前沒有練習紀錄可匯出喔！");
      return;
    }
    const headers = ["日期時間", "學生", "學習模式", "學期", "單元", "練習方式", "總題數", "獨立完成", "引導完成", "獨立率(%)", "耗時(秒)"];
    const rows = records.map((r) => [
      r.timestamp,
      r.student,
      r.profile,
      r.book,
      r.unit,
      r.mode,
      r.total,
      r.independent,
      r.guided,
      r.accuracy,
      r.durationSec
    ]);
    const csvBody = [headers, ...rows]
      .map((row) => row.map((cell) => `"${String(cell ?? "").replace(/"/g, '""')}"`).join(","))
      .join("\r\n");
    const blob = new Blob(["\uFEFF" + csvBody], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `融禾班英語互動樂園_練習紀錄_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  // ==================== 自訂真實照片管理 ====================
  function openPhotoModal() {
    const sel = $("photoFilterBook");
    sel.innerHTML = DATA.books
      .map((b) => `<option value="${b.id}" ${b.id === state.activeBookId ? "selected" : ""}>${b.icon} ${escapeHtml(b.title)}</option>`)
      .join("");
    renderPhotoGrid();
    $("photoModal").classList.remove("hidden");
  }

  function renderPhotoGrid() {
    const bookId = $("photoFilterBook").value;
    const book = DATA.books.find((b) => b.id === bookId) || DATA.books[0];
    const cards = book.units.flatMap((u) => u.cards);
    const grid = $("photoCardGrid");
    grid.innerHTML = cards
      .map((c) => {
        const hasCustom = !!customPhotos[c.id];
        const src = getCardImageSrc(c);
        const thumb = src
          ? `<img src="${escapeHtml(src)}" alt="" data-fallback-thumb="${escapeHtml(c.emoji || "🖼️")}" />`
          : `<span>${escapeHtml(c.emoji || "🖼️")}</span>`;
        return `
          <div class="picker-item ${hasCustom ? "selected" : ""}">
            <div class="picker-thumb" style="background:${c.bg || "#EEF2F7"};">${thumb}</div>
            <div class="picker-word">${escapeHtml(c.word)}</div>
            <div class="picker-zh">${escapeHtml(c.zh)}</div>
            <div style="display:flex;gap:4px;margin-top:4px;">
              <button class="icon-mini-btn" data-upload-id="${escapeHtml(c.id)}">📷 上傳</button>
              ${hasCustom ? `<button class="icon-mini-btn" data-reset-id="${escapeHtml(c.id)}">↺ 還原</button>` : ""}
            </div>
          </div>`;
      })
      .join("");

    grid.querySelectorAll("[data-upload-id]").forEach((btn) => {
      btn.addEventListener("click", () => triggerPhotoUpload(btn.dataset.uploadId));
    });
    grid.querySelectorAll("[data-reset-id]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        await PhotoDB.del(btn.dataset.resetId);
        renderPhotoGrid();
        renderBookUnits();
      });
    });
  }

  function triggerPhotoUpload(cardId) {
    state.photoUploadTargetId = cardId;
    const input = $("hiddenPhotoInput");
    input.value = "";
    input.click();
  }

  function compressImageFile(file, maxDim = 640) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          let w = img.width;
          let h = img.height;
          if (w > maxDim || h > maxDim) {
            if (w >= h) {
              h = Math.round((h * maxDim) / w);
              w = maxDim;
            } else {
              w = Math.round((w * maxDim) / h);
              h = maxDim;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL("image/jpeg", 0.82));
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  // ==================== 事件初始化 ====================
  function bindEvents() {
    // 頂部導覽
    $("btnHomeTop").addEventListener("click", goHome);
    $("btnBackBottom").addEventListener("click", goHome);
    $("btnBackHome").addEventListener("click", goHome);
    $("btnReplay").addEventListener("click", () => startPractice(state.currentUnit));

    $("activeStudentSelect").addEventListener("change", (e) => {
      state.activeStudent = e.target.value;
      localStorage.setItem(ACTIVE_STUDENT_KEY, state.activeStudent);
    });

    $("btnQuickAudio").addEventListener("click", () => {
      state.audioMuted = !state.audioMuted;
      $("audioStatusLabel").textContent = state.audioMuted ? "語音關" : "語音開";
      if (!state.audioMuted) {
        playChime("ok");
        speak("Hello! Let's learn English together!", "語音測試成功！");
      } else if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    });

    setupSettingsHoldButton();
    $("btnCloseSettings").addEventListener("click", closeSettingsDrawer);
    $("settingsDrawer").addEventListener("click", (e) => {
      if (e.target === $("settingsDrawer")) closeSettingsDrawer();
    });

    // 障礙程度與類別預設
    document.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyPreset(btn.dataset.preset);
        playChime("tap");
      });
    });

    // 年級與單元下拉式選單
    $("gradeBookSelect").addEventListener("change", (e) => {
      state.activeBookId = e.target.value;
      const book = DATA.books.find((b) => b.id === state.activeBookId) || DATA.books[0];
      state.activeUnitId = book.units[0].id;
      renderBookUnits();
    });
    $("unitSelect").addEventListener("change", (e) => {
      state.activeUnitId = e.target.value;
      renderBookUnits();
    });
    $("btnLaunchSelectedUnit").addEventListener("click", () => {
      const u = UNIT_MAP.get(state.activeUnitId);
      if (u) startPractice(u);
    });

    // 模式選擇
    document.querySelectorAll("#modeGrid .mode-card").forEach((btn) => {
      btn.addEventListener("click", () => {
        setMode(btn.dataset.mode);
        playChime("tap");
      });
    });

    // 抽屜內細項分段按鈕
    document.querySelectorAll(".seg-control").forEach((ctrl) => {
      const key = ctrl.dataset.setting;
      ctrl.querySelectorAll(".seg-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const val = btn.dataset.val;
          settings[key] = isNaN(Number(val)) ? val : Number(val);
          settings.activePreset = "custom";
          settings.presetName = "⚙️ 自訂模式";
          saveSettings();
          applyVisualSettings();
          if (state.view === "practice") {
            renderCurrentStage();
            restartScan();
          }
        });
      });
    });

    // 抽屜內開關
    document.querySelectorAll(".toggle-switch").forEach((sw) => {
      const key = sw.dataset.toggle;
      sw.addEventListener("click", () => {
        settings[key] = !settings[key];
        settings.activePreset = "custom";
        settings.presetName = "⚙️ 自訂模式";
        saveSettings();
        applyVisualSettings();
        if (state.view === "practice") {
          renderCurrentStage();
          restartScan();
        }
      });
    });

    $("btnResetSettings").addEventListener("click", () => {
      applyPreset("severe");
    });

    // IEP 彈窗
    $("btnOpenIepBuilder").addEventListener("click", () => openIepModal(null));
    $("btnCloseIepModal").addEventListener("click", () => $("iepModal").classList.add("hidden"));
    $("iepFilterBook").addEventListener("change", renderIepPickerCards);
    $("btnClearIepSelection").addEventListener("click", () => {
      state.iepDraftSelected.clear();
      renderIepPickerCards();
    });
    $("btnSaveIepList").addEventListener("click", saveCurrentIepList);

    // 練習紀錄彈窗
    $("btnOpenRecords").addEventListener("click", openRecordsModal);
    $("btnCloseRecordsModal").addEventListener("click", () => $("recordsModal").classList.add("hidden"));
    $("recordsStudentFilter").addEventListener("change", renderRecordsTable);
    $("btnExportCsv").addEventListener("click", exportRecordsCsv);
    $("btnClearRecords").addEventListener("click", () => {
      if (confirm("確定要清空所有課堂練習紀錄嗎？此動作無法復原。")) {
        records = [];
        saveRecords();
        renderRecordsTable();
        renderStudentSelector();
      }
    });

    // 照片管理彈窗
    $("btnOpenPhotoMgr").addEventListener("click", openPhotoModal);
    $("btnClosePhotoModal").addEventListener("click", () => $("photoModal").classList.add("hidden"));
    $("photoFilterBook").addEventListener("change", renderPhotoGrid);
    $("btnResetAllPhotos").addEventListener("click", async () => {
      if (confirm("確定要還原所有自訂照片為系統預設圖卡嗎？")) {
        await PhotoDB.clearAll();
        renderPhotoGrid();
        renderBookUnits();
      }
    });
    $("hiddenPhotoInput").addEventListener("change", async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file || !state.photoUploadTargetId) return;
      try {
        const dataUrl = await compressImageFile(file);
        await PhotoDB.put(state.photoUploadTargetId, dataUrl);
        if (!$("photoModal").classList.contains("hidden")) renderPhotoGrid();
        if (state.view === "practice") renderCurrentStage();
        renderBookUnits();
      } catch (_) {
        alert("照片讀取失敗，請選擇一般 JPG / PNG 圖片檔。");
      }
    });

    // 圖片載入失敗時自動改顯示 Emoji 或單字，避免破圖
    document.addEventListener(
      "error",
      (e) => {
        const img = e.target;
        if (!img || img.tagName !== "IMG") return;
        if (img.dataset.fallbackEmoji) {
          const emoji = img.dataset.fallbackEmoji;
          const span = document.createElement("span");
          if (/^\d+$/.test(emoji)) {
            span.className = "card-visual-num";
          } else {
            span.className = "card-visual-emoji";
            span.setAttribute("aria-hidden", "true");
          }
          span.textContent = emoji;
          img.replaceWith(span);
        } else if (img.dataset.fallbackWord) {
          const box = document.createElement("div");
          box.className = "choice-word-big";
          box.textContent = img.dataset.fallbackWord;
          const parent = img.parentElement;
          if (parent && parent.classList.contains("card-visual-box")) {
            parent.replaceWith(box);
          } else {
            img.replaceWith(box);
          }
        } else if (img.dataset.fallbackThumb) {
          const span = document.createElement("span");
          span.textContent = img.dataset.fallbackThumb;
          img.replaceWith(span);
        }
      },
      true
    );
  }

  // ==================== 啟動初始化 ====================
  async function init() {
    customPhotos = await PhotoDB.getAll();
    bindEvents();
    renderStudentSelector();
    renderIepLists();
    renderBookTabs();
    renderBookUnits();
    applyVisualSettings();
    if (window.speechSynthesis) {
      window.speechSynthesis.getVoices();
    }
  }

  init();
})();
