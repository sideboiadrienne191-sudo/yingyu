import { LocalState } from "./types";
import { staticLessons } from "./lessonsData";

export function generateStandaloneHtml(state: LocalState): string {
  // Pass the current state to the exported HTML so users carry their live vocabulary custom cards & progress offline!
  const stateJson = JSON.stringify(state);
  const lessonsJson = JSON.stringify(staticLessons);

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>艾宾浩斯智能双语单词本 (离线版)</title>
  <!-- Tailwind CSS CDN -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Google Fonts -->
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;700&family=JetBrains+Mono&display=swap" rel="stylesheet">
  <style>
    body {
      font-family: 'Inter', system-ui, -apple-system, sans-serif;
    }
    .font-title {
      font-family: 'Space Grotesk', sans-serif;
    }
    .font-mono-custom {
      font-family: 'JetBrains Mono', monospace;
    }
    /* 3D double-sided flip transition support */
    .perspective-1000 {
      perspective: 1000px;
    }
    .transform-style-3d {
      transform-style: preserve-3d;
    }
    .backface-hidden {
      backface-visibility: hidden;
    }
    .rotate-y-180 {
      transform: rotateY(180deg);
    }
  </style>
</head>
<body class="bg-slate-50 text-slate-800 min-h-screen pb-24">

  <!-- Floating Header -->
  <header class="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
    <div class="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
      <div class="flex items-center space-x-3">
        <div class="p-2 bg-emerald-50 text-emerald-600 rounded-xl">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"/></svg>
        </div>
        <div>
          <h1 class="text-base font-bold font-title tracking-tight text-slate-900">双语智能单词本 <span class="text-xs bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-normal">离线独立版</span></h1>
          <p class="text-xs text-slate-400">零服务器纯本地运行 · 智能算法完全继承</p>
        </div>
      </div>
      
      <!-- Simulated Date display -->
      <div class="flex items-center space-x-2 bg-slate-100 px-3 py-1.5 rounded-full">
        <span class="text-xs font-semibold text-slate-600" id="current-simulated-date">2026-06-21</span>
        <button onclick="advanceSimulatedTime()" class="text-[10px] bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-2 py-0.5 rounded transition">📅 +1天</button>
      </div>
    </div>
  </header>

  <!-- Main Content Container with max width -->
  <main class="max-w-4xl mx-auto px-4 mt-6">
    <!-- Tab panels wrapper -->
    <div id="tab-lessons" class="tab-panel space-y-6">
      <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div class="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h2 class="text-lg font-bold text-slate-900">55个旧课与艾宾浩斯复习周期</h2>
            <p class="text-xs text-slate-500">依据 1, 2, 4, 7, 15, 30天自动调度复习，点击课程快速学习</p>
          </div>
          <div>
            <span class="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-full font-medium" id="lessons-stats-pill">0 / 55 已标记</span>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[420px] overflow-y-auto pr-2" id="lessons-grid-element">
          <!-- Populated by JS -->
        </div>

        <!-- Selected Lesson Active Study Panel -->
        <div id="lesson-study-panel" class="hidden border border-slate-200 rounded-xl p-5 bg-slate-50 space-y-4">
          <div class="flex items-center justify-between">
            <div>
              <span class="text-[10px] uppercase tracking-wider font-semibold text-emerald-600 font-title" id="active-lesson-meta">课程 1-1</span>
              <h3 class="text-base font-bold text-slate-800" id="active-lesson-title">森林松软的朋友</h3>
            </div>
            <button onclick="closeLessonActiveStudy()" class="text-slate-400 hover:text-slate-600">&times; 关闭</button>
          </div>

          <div class="space-y-3" id="active-lesson-words-container">
            <!-- Words listed -->
          </div>

          <div class="flex items-center justify-between pt-3 border-t border-slate-200">
            <span class="text-xs text-slate-500">建议每天定时打卡，智能算法会自动记录今日成果</span>
            <button id="active-lesson-learn-button" class="bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs px-4 py-2 rounded-lg shadow-sm transition">
              开始这一课的艾宾浩斯周期 ⚡
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- FLASHCARDS MODULE -->
    <div id="tab-flashcards" class="tab-panel hidden space-y-6">
      <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2 class="text-lg font-bold text-slate-900">本周强化复习计划 & 闪卡训练</h2>
            <p class="text-xs text-slate-500">双向3D翻转闪卡 · 连续7天打卡自动归纳至长周期循环</p>
          </div>
          <div class="flex items-center space-x-2">
            <!-- Holiday Button -->
            <button id="holiday-toggle-btn" class="text-xs font-semibold px-4 py-2 rounded-full border border-slate-200 transition" onclick="toggleHolidayLocal()">
              开始放假 🏖️
            </button>
          </div>
        </div>

        <!-- Cards Arena -->
        <div id="active-cards-content" class="space-y-6">
          <div class="flex justify-center">
            <!-- 3D Card Contain -->
            <div class="w-full max-w-md h-72 perspective-1000 cursor-pointer" onclick="flipCardLocal()">
              <div id="main-flashcard-3d" class="relative w-full h-full duration-500 transform-style-3d bg-white rounded-2xl border border-slate-200 shadow-lg text-center p-6 flex flex-col justify-between">
                <!-- Front Side -->
                <div class="absolute inset-0 p-6 flex flex-col justify-between bg-gradient-to-tr from-slate-50/50 to-white backface-hidden rounded-2xl">
                  <div class="flex justify-between items-center text-xs text-slate-400">
                    <span id="card-front-mode-tag">英 ➔ 中 翻译模式</span>
                    <span id="card-streak-count" class="bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full">第 1/7 天打卡</span>
                  </div>
                  <div>
                    <h3 id="card-front-title" class="text-4xl font-extrabold text-emerald-600 font-title tracking-tight">word</h3>
                    <p id="card-front-subtitle" class="text-xs text-slate-500 mt-2">点击卡片可实现3D双向华丽旋转</p>
                  </div>
                  <div class="text-xs text-slate-400">点击卡片揭晓释义与趣味 3D 彩色图章</div>
                </div>

                <!-- Back Side -->
                <div class="absolute inset-0 p-6 flex flex-col justify-between bg-gradient-to-br from-emerald-50/20 to-white backface-hidden rotate-y-180 rounded-2xl">
                  <div class="flex justify-between items-center text-xs text-slate-400">
                    <span>释义与例句</span>
                    <span id="card-stamp-badge" class="bg-red-100 text-red-600 font-extrabold uppercase px-3 py-1 rounded-sm rotate-6 border border-red-300 font-title">SUPERB ⭐</span>
                  </div>
                  <div class="space-y-3">
                    <h4 id="card-back-translation" class="text-2xl font-bold text-slate-800">单词翻译</h4>
                    <div class="p-2.5 bg-slate-50 rounded-lg">
                      <p id="card-back-phrase" class="text-sm font-semibold text-emerald-700"></p>
                      <p id="card-back-phrase-translation" class="text-xs text-slate-500 mt-0.5"></p>
                    </div>
                    <div class="text-left text-xs bg-emerald-50/50 p-2.5 rounded-lg border border-emerald-100">
                      <p id="card-back-sentence" class="font-medium text-slate-700"></p>
                      <p id="card-back-sentence-translation" class="text-slate-500 mt-1"></p>
                    </div>
                  </div>
                  <div class="flex items-center justify-center space-x-2">
                    <button class="p-1 px-2.5 bg-emerald-600 text-white rounded text-[10px] flex items-center" onclick="event.stopPropagation(); playTtsLocal(document.getElementById('card-front-title').innerText)">
                      🔊 标准发音
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="flex items-center justify-between max-w-md mx-auto">
            <button onclick="prevCardLocal()" class="text-xs text-slate-500 hover:text-slate-800 py-2 px-3 bg-slate-100 rounded-lg">&larr; 上一个</button>
            <button onclick="checkInCardToday()" id="card-checkin-action-button" class="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-6 py-2.5 rounded-xl shadow-md transition">
              今日打卡完毕 👍
            </button>
            <button onclick="nextCardLocal()" class="text-xs text-slate-500 hover:text-slate-800 py-2 px-3 bg-slate-100 rounded-lg">下一个 &rarr;</button>
          </div>

          <!-- Mode Select -->
          <div class="flex justify-center space-x-4 border-t border-slate-100 pt-4">
            <button onclick="setCardTranslationMode(true)" id="btn-mode-en-zh" class="text-xs font-semibold px-4 py-2 rounded-full bg-slate-900 text-white shadow-sm transition">英译中 模式</button>
            <button onclick="setCardTranslationMode(false)" id="btn-mode-zh-en" class="text-xs font-semibold px-4 py-2 rounded-full bg-slate-100 text-slate-600 transition">中译英 模式</button>
          </div>
        </div>

        <div id="active-cards-empty" class="hidden text-center py-10 space-y-3">
          <p class="text-slate-400 text-sm">本周强化计划中目前没有待打卡的单词卡。</p>
          <p class="text-xs text-slate-400">您可以去“艾宾浩斯复习”里学习新课，或者前往主程序录入黑板和书籍单词卡！</p>
        </div>
      </div>

      <!-- DICTATION CONSOLE -->
      <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
        <div>
          <h2 class="text-lg font-bold text-slate-900">双语听写复习 (Dictation Console)</h2>
          <p class="text-xs text-slate-500">5秒间隔自动播放3次 · 在纸上默写完成后一键核对揭晓答案</p>
        </div>

        <div class="bg-slate-50 p-6 rounded-xl border border-slate-200 flex flex-col items-center justify-center text-center space-y-4">
          <!-- Progress wave timer -->
          <div class="relative w-28 h-28 flex items-center justify-center">
            <svg class="w-full h-full transform -rotate-90">
              <circle cx="56" cy="56" r="50" stroke="#f1f5f9" stroke-width="8" fill="transparent" />
              <circle id="dict-countdown-progress" cx="56" cy="56" r="50" stroke="#10b981" stroke-width="8" fill="transparent" stroke-dasharray="314" stroke-dashoffset="0" class="transition-all duration-1000 ease-linear" />
            </svg>
            <div class="absolute flex flex-col items-center">
              <span class="text-2xl font-bold font-title text-slate-800" id="dict-countdown-number">5s</span>
              <span class="text-[9px] text-slate-400 uppercase font-semibold" id="dict-play-count">第 1 次</span>
            </div>
          </div>

          <div class="space-y-1">
            <h4 id="dict-stage-text" class="text-sm font-semibold text-slate-800">听写控制台已就绪</h4>
            <p id="dict-word-hint" class="text-xs text-slate-400">请保持实体本处于手边，点击开始将循环播音</p>
          </div>

          <div class="flex items-center space-x-3">
            <button onclick="startDictationSession()" id="dict-start-button" class="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-5 py-2.5 rounded-lg shadow-sm transition">
              🎧 开始播音
            </button>
            <button onclick="revealDictationAnswer()" id="dict-answer-button" class="hidden bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-5 py-2.5 rounded-lg shadow-sm transition">
              一键揭晓答案 ✨
            </button>
          </div>

          <!-- Answer Box -->
          <div id="dict-answer-box" class="hidden w-full max-w-sm bg-white p-4 rounded-xl border border-dashed border-emerald-300 text-center space-y-2">
            <span class="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider font-title">听写校对答案</span>
            <h3 id="dict-correct-spell" class="text-2xl font-extrabold text-slate-800 tracking-tight font-title"></h3>
            <p id="dict-correct-translation" class="text-xs text-slate-500"></p>
          </div>
        </div>
      </div>
    </div>

    <!-- STATS MODULE -->
    <div id="tab-stats" class="tab-panel hidden space-y-6">
      <div class="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-6">
        <div class="border-b border-slate-100 pb-3">
          <h2 class="text-lg font-bold text-slate-900">艾宾浩斯学习报告仪表盘</h2>
          <p class="text-xs text-slate-500">单词记忆进度与艾宾浩斯各周期步长透视</p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <div class="text-xs text-slate-400 font-semibold mb-1">55课总学习进度</div>
            <div class="text-2xl font-bold text-slate-800" id="stat-lessons-progress">0%</div>
            <div class="w-full bg-slate-200 h-1.5 rounded-full mt-2 overflow-hidden">
              <div id="stat-progress-bar-lessons" class="bg-emerald-500 h-full w-0 rounded-full transition-all"></div>
            </div>
          </div>

          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <div class="text-xs text-slate-400 font-semibold mb-1">本周强化中闪卡</div>
            <div class="text-2xl font-bold text-slate-800" id="stat-intensive-count">0 张</div>
            <div class="text-[10px] text-slate-500 mt-1">需连续7天打卡归档</div>
          </div>

          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <div class="text-xs text-slate-400 font-semibold mb-1">今日到期复习项</div>
            <div class="text-2xl font-bold text-amber-600" id="stat-due-now-count">0 项</div>
            <div class="text-[10px] text-slate-500 mt-1">包含旧课以及自定义单词</div>
          </div>

          <div class="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <div class="text-xs text-slate-400 font-semibold mb-1">完美归档老词</div>
            <div class="text-2xl font-bold text-emerald-600" id="stat-fully-mastered">0 个</div>
            <div class="text-[10px] text-slate-500 mt-1">已渡过30天终极艾氏洗礼</div>
          </div>
        </div>

        <!-- Ebbinghaus detailed list of items tracking -->
        <div class="space-y-3">
          <h3 class="text-sm font-bold text-slate-800">正在艾宾浩斯记忆长循环的词组 (Ebbinghaus Tracking)</h3>
          <div class="border border-slate-150 rounded-xl overflow-hidden text-xs max-h-[220px] overflow-y-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="bg-slate-50 border-b border-slate-150 text-slate-400 font-semibold">
                  <th class="p-3">名称 / 单词</th>
                  <th class="p-3">记忆步长</th>
                  <th class="p-3">上次复习</th>
                  <th class="p-3">下次复习</th>
                  <th class="p-3">操作/复习</th>
                </tr>
              </thead>
              <tbody id="ebbinghaus-track-table">
                <!-- Javascript lists -->
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </main>

  <!-- Bottom Navigation Menu (4 Module Buttons) -->
  <nav class="fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur border-t border-slate-200 py-2.5 shadow-lg z-40">
    <div class="max-w-md mx-auto px-4 flex justify-around">
      <button onclick="setActiveTabLocal('lessons')" id="btn-tab-lessons" class="flex flex-col items-center text-emerald-600">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
        <span class="text-[10px] font-bold mt-1">1.课内旧词</span>
      </button>

      <button onclick="setActiveTabLocal('flashcards')" id="btn-tab-flashcards" class="flex flex-col items-center text-slate-400 hover:text-slate-600">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
        <span class="text-[10px] font-bold mt-1">2.本周强化</span>
      </button>

      <button onclick="setActiveTabLocal('stats')" id="btn-tab-stats" class="flex flex-col items-center text-slate-400 hover:text-slate-600">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z" /></svg>
        <span class="text-[10px] font-bold mt-1">4.学习报告</span>
      </button>
    </div>
  </nav>

  <!-- Core Javascript Scripts of Online/Offline Logic -->
  <script>
    // State initial payloads injected from original dynamic export moment
    const staticLessons = ${lessonsJson};
    let localState = null;

    try {
      const persisted = localStorage.getItem("ebbinghaus_offline_state");
      if (persisted) {
        localState = JSON.parse(persisted);
      }
    } catch(e) {
      console.warn("Local storage parse fail", e);
    }

    if (!localState || !localState.ebbinghausItems) {
      localState = {
        ebbinghausItems: staticLessons.map(l => ({
          id: l.lessonId,
          type: "lesson",
          title: l.title,
          words: l.words,
          step: 0,
          lastReviewDate: null,
          nextReviewDate: null
        })),
        intensiveCards: [
          {
            id: "word-manual-offline-1",
            word: "explore",
            translation: "探索",
            phrase: "explore deep woods 🌲",
            phraseTranslation: "探索森林的深处",
            sentence: "We love to explore new interesting places.",
            sentenceTranslation: "我们热衷于去探索精妙的新景地。",
            streakDays: 4,
            lastCheckedDate: null,
            isArchived: false
          }
        ],
        isHolidayMode: false,
        simulatedDaysOffset: 0
      };
    }

    // Dynamic configuration steps
    const ebbinghausIntervals = [0, 1, 2, 4, 7, 15, 30]; // days offset for steps: 0, 1, 2, 3, 4, 5, 6
    let currentCardIndex = 0;
    let isFlipped = false;
    let isEnToZhMode = true;

    // Dictation state
    let dictationActive = false;
    let dictationIdx = 0;
    let dictationPlayCount = 0;
    let dictationIntervalId = null;
    let dictationCountdown = 5;

    // Simulated Date generator
    function getTodayFormatted() {
      const today = new Date("2026-06-21");
      today.setDate(today.getDate() + localState.simulatedDaysOffset);
      return today.toISOString().split("T")[0];
    }

    function saveStateLocal() {
      localStorage.setItem("ebbinghaus_offline_state", JSON.stringify(localState));
      renderLocalUI();
    }

    function advanceSimulatedTime() {
      localState.simulatedDaysOffset += 1;
      saveStateLocal();
    }

    function toggleHolidayLocal() {
      localState.isHolidayMode = !localState.isHolidayMode;
      saveStateLocal();
    }

    function setActiveTabLocal(tab) {
      document.querySelectorAll(".tab-panel").forEach(p => p.classList.add("hidden"));
      const p = document.getElementById("tab-" + tab);
      if (p) p.classList.remove("hidden");

      // Update button colors
      document.querySelectorAll("nav button").forEach(b => {
        b.classList.remove("text-emerald-600");
        b.classList.add("text-slate-400");
      });
      const activeBtn = document.getElementById("btn-tab-" + tab);
      if (activeBtn) {
        activeBtn.classList.remove("text-slate-400");
        activeBtn.classList.add("text-emerald-600");
      }
    }

    // TTS speaker Web Speech API
    function playTtsLocal(text) {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = "en-US";
        window.speechSynthesis.speak(utterance);
      } else {
        alert("离线客户端暂不支持此浏览器的TTS声音播放！");
      }
    }

    function flipCardLocal() {
      isFlipped = !isFlipped;
      const el = document.getElementById("main-flashcard-3d");
      if (isFlipped) {
        el.classList.add("rotate-y-180");
      } else {
        el.classList.remove("rotate-y-180");
      }
    }

    function prevCardLocal() {
      if (currentCardIndex > 0) {
        currentCardIndex--;
        isFlipped = false;
        document.getElementById("main-flashcard-3d").classList.remove("rotate-y-180");
        renderCurrentCard();
      }
    }

    function nextCardLocal() {
      const cards = localState.intensiveCards.filter(c => !c.isArchived);
      if (currentCardIndex < cards.length - 1) {
        currentCardIndex++;
        isFlipped = false;
        document.getElementById("main-flashcard-3d").classList.remove("rotate-y-180");
        renderCurrentCard();
      }
    }

    function setCardTranslationMode(enZh) {
      isEnToZhMode = enZh;
      document.getElementById("btn-mode-en-zh").className = enZh ? "text-xs font-semibold px-4 py-2 rounded-full bg-slate-900 text-white shadow-sm transition" : "text-xs font-semibold px-4 py-2 rounded-full bg-slate-100 text-slate-600 transition";
      document.getElementById("btn-mode-zh-en").className = !enZh ? "text-xs font-semibold px-4 py-2 rounded-full bg-slate-900 text-white shadow-sm transition" : "text-xs font-semibold px-4 py-2 rounded-full bg-slate-100 text-slate-600 transition";
      renderCurrentCard();
    }

    function checkInCardToday() {
      const cards = localState.intensiveCards.filter(c => !c.isArchived);
      if (cards.length === 0) return;
      const act = cards[currentCardIndex];
      const today = getTodayFormatted();

      if (act.lastCheckedDate === today) {
        alert("今天对此卡片已经完成打卡。");
        return;
      }

      // Check-in addition
      act.lastCheckedDate = today;
      act.streakDays += 1;

      if (act.streakDays >= 7) {
        // Archive and add to Ebbinghaus
        act.isArchived = true;
        
        // Add as a custom word to Ebbinghaus database
        localState.ebbinghausItems.push({
          id: act.id,
          type: "custom_word",
          title: act.word,
          words: [{
            id: act.id,
            word: act.word,
            translation: act.translation,
            phrase: act.phrase,
            phraseTranslation: act.phraseTranslation,
            sentence: act.sentence,
            sentenceTranslation: act.sentenceTranslation
          }],
          step: 1, // Start Ebbinghaus
          lastReviewDate: today,
          nextReviewDate: addDays(today, 1)
        });

        alert("🎖️ 超级棒！【" + act.word + "】已顺利完成连续 7 天强化复习，正式并入艾宾浩斯长效循环库！");
        currentCardIndex = 0;
      } else {
        alert("🎉 打卡成功！连续 " + act.streakDays + "/7 天打卡！");
      }

      saveStateLocal();
    }

    // Helper computation
    function addDays(dateStr, days) {
      const date = new Date(dateStr);
      date.setDate(date.getDate() + days);
      return date.toISOString().split("T")[0];
    }

    let activeLessonObj = null;
    function openLessonStudy(lessonId) {
      const item = staticLessons.find(l => l.lessonId === lessonId);
      if (!item) return;
      activeLessonObj = item;

      const p = document.getElementById("lesson-study-panel");
      p.classList.remove("hidden");
      document.getElementById("active-lesson-meta").innerText = "课程 " + item.groupIndex + "-" + item.lessonIndex;
      document.getElementById("active-lesson-title").innerText = item.title;

      // Word listings with TTS
      let html = "";
      const today = getTodayFormatted();
      const intensiveActiveWords = localState.intensiveCards.filter(c => !c.isArchived).map(c => c.word.toLowerCase());

      item.words.forEach(w => {
        // Coincidence check
        const isCoincident = intensiveActiveWords.includes(w.word.toLowerCase());
        if (isCoincident) {
          html += \`
          <div class="p-3 bg-indigo-50/50 rounded-xl border border-indigo-100 flex items-center justify-between">
            <div>
              <span class="text-xs bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded font-semibold">✨ 避难排重已合并</span>
              <h4 class="font-bold text-sm text-slate-700 mt-1">\${w.word}</h4>
            </div>
            <p class="text-xs text-slate-400 font-medium">已合并在【本周强化】中进行打卡，避免重复复习</p>
          </div>\`;
        } else {
          html += \`
          <div class="p-4 bg-white rounded-xl border border-slate-100 flex items-center justify-between shadow-sm">
            <div class="space-y-1">
              <div class="flex items-center space-x-2">
                <span class="font-extrabold text-sm text-slate-800 font-title">\${w.word}</span>
                <span class="text-xs text-slate-500">\${w.translation}</span>
              </div>
              <p class="text-xs text-slate-600 font-medium">\${w.phrase}  <span class="text-slate-400">\${w.phraseTranslation}</span></p>
              <p class="text-[10px] text-slate-400 font-mono-custom">\${w.sentence}</p>
            </div>
            <button onclick="playTtsLocal('\${w.word}')" class="p-2 bg-emerald-50 text-emerald-600 rounded-full hover:bg-emerald-100 transition">
              🔊
            </button>
          </div>\`;
        }
      });

      document.getElementById("active-lesson-words-container").innerHTML = html;

      // Learn status button trigger
      const currentTrack = localState.ebbinghausItems.find(x => x.id === lessonId);
      const btn = document.getElementById("active-lesson-learn-button");
      if (currentTrack && currentTrack.step > 0) {
        if (currentTrack.nextReviewDate === today) {
          btn.innerText = "今日复习已完成 👍 (第 " + currentTrack.step + " 步)";
          btn.onclick = () => finishEbbinghausReview(lessonId);
          btn.className = "bg-amber-500 hover:bg-amber-600 text-white font-medium text-xs px-4 py-2 rounded-lg shadow-sm transition";
        } else {
          btn.innerText = "明日待复习 (第 " + currentTrack.step + " 步)";
          btn.onclick = null;
          btn.className = "bg-slate-300 text-slate-500 cursor-not-allowed font-medium text-xs px-4 py-2 rounded-lg shadow-sm";
        }
      } else {
        btn.innerText = "开始学习这一课 🚀";
        btn.onclick = () => startEbbinghausLesson(lessonId);
        btn.className = "bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs px-4 py-2 rounded-lg shadow-sm transition";
      }
    }

    function closeLessonActiveStudy() {
      document.getElementById("lesson-study-panel").classList.add("hidden");
    }

    function startEbbinghausLesson(lessonId) {
      const today = getTodayFormatted();
      const track = localState.ebbinghausItems.find(x => x.id === lessonId);
      if (track) {
        track.step = 1;
        track.lastReviewDate = today;
        track.nextReviewDate = addDays(today, 1);
        alert("📖 课程启动成功！标准 1, 2, 4, 7, 15, 30天艾宾浩斯复数轮盘开始！下次复习日期：明日 " + track.nextReviewDate);
        saveStateLocal();
        openLessonStudy(lessonId);
      }
    }

    function finishEbbinghausReview(lessonId) {
      const today = getTodayFormatted();
      const track = localState.ebbinghausItems.find(x => x.id === lessonId);
      if (track) {
        const nextStep = track.step + 1;
        if (nextStep > 6) {
          track.step = 7; // Mastering
          track.nextReviewDate = null;
          alert("🏆 神绩降临！您已圆满完成了艾宾浩斯周期所有的复习节点，该词组已永久刻入肌肉记忆！");
        } else {
          track.step = nextStep;
          track.lastReviewDate = today;
          const daysToNext = ebbinghausIntervals[nextStep];
          track.nextReviewDate = addDays(today, daysToNext);
          alert("⚡ 复习打卡成功！第 " + (nextStep - 1) + " 阶段征服完毕，移入第 " + nextStep + " 阶。下次复习：过" + daysToNext + "天 (" + track.nextReviewDate + ")");
        }
        saveStateLocal();
        openLessonStudy(lessonId);
      }
    }

    // Dynamic rendering layout
    function renderLocalUI() {
      const today = getTodayFormatted();
      document.getElementById("current-simulated-date").innerText = today;

      // Holiday State Update
      const holidayBtn = document.getElementById("holiday-toggle-btn");
      if (localState.isHolidayMode) {
        holidayBtn.innerText = "休整中 🏖️ (连续暂停)";
        holidayBtn.className = "text-xs font-semibold px-4 py-2 rounded-full bg-indigo-100 text-indigo-700 border border-indigo-200 transition";
      } else {
        holidayBtn.innerText = "开启放假 🏖️";
        holidayBtn.className = "text-xs font-semibold px-4 py-2 rounded-full bg-slate-100 text-slate-600 border border-slate-200 transition";
      }

      // Lessons progress total stats
      const totalLessons = localState.ebbinghausItems.filter(x => x.type === "lesson");
      const learnedLessonsCount = totalLessons.filter(x => x.step > 0).length;
      document.getElementById("lessons-stats-pill").innerText = learnedLessonsCount + " / 55 课已学";

      // Populate Lessons list grid
      let gridHtml = "";
      totalLessons.forEach(l => {
        let stepText = "未学习";
        let colorClass = "border-slate-100 bg-white text-slate-400";
        if (l.step > 0) {
          if (l.step === 7) {
            stepText = "已掌握 🏆";
            colorClass = "border-emerald-200 bg-emerald-50/50 text-emerald-700";
          } else {
            if (l.nextReviewDate === today) {
              stepText = "今日需复习 🔥";
              colorClass = "border-amber-300 bg-amber-50 text-amber-700 font-bold animate-pulse";
            } else {
              stepText = "复习第 " + l.step + " 步";
              colorClass = "border-slate-200 bg-white text-emerald-600";
            }
          }
        }

        gridHtml += \`
        <div onclick="openLessonStudy('\${l.id}')" class="p-3.5 border rounded-xl shadow-sm text-left cursor-pointer transition hover:scale-[1.02] \${colorClass}">
          <div class="flex items-center justify-between">
            <span class="text-[9px] uppercase tracking-wide font-bold">\${l.id.toUpperCase()}</span>
            <span class="text-[10px] font-semibold font-title">\${stepText}</span>
          </div>
          <h4 class="font-bold text-sm text-slate-800 mt-1 truncate">\${l.title}</h4>
          <p class="text-[10px] text-slate-400 mt-1">包含 \${l.words.length} 个单词</p>
        </div>\`;
      });
      document.getElementById("lessons-grid-element").innerHTML = gridHtml;

      // Cards render
      renderCurrentCard();

      // Stats metrics display
      const percent = Math.round((learnedLessonsCount / 55) * 100);
      document.getElementById("stat-lessons-progress").innerText = percent + "%";
      document.getElementById("stat-progress-bar-lessons").style.width = percent + "%";

      const activeIntensiveCount = localState.intensiveCards.filter(c => !c.isArchived).length;
      document.getElementById("stat-intensive-count").innerText = activeIntensiveCount + " 张";

      const dueNowCount = localState.ebbinghausItems.filter(x => x.step > 0 && x.nextReviewDate === today).length;
      document.getElementById("stat-due-now-count").innerText = dueNowCount + " 项";

      const fullyMastered = localState.ebbinghausItems.filter(x => x.step === 7).length;
      document.getElementById("stat-fully-mastered").innerText = fullyMastered + " 组";

      // Render details list table
      let tableHtml = "";
      const trackingItems = localState.ebbinghausItems.filter(x => x.step > 0);
      if (trackingItems.length === 0) {
        tableHtml = '<tr><td colspan="5" class="p-4 text-center text-slate-400">当前艾宾浩斯计划中还没有活跃的复习项。请开始学习第一节课！</td></tr>';
      } else {
        trackingItems.forEach(item => {
          let stepText = item.step === 7 ? "满分掌握 🏆" : "步长 " + item.step + "/6";
          let actionBtn = "";
          if (item.nextReviewDate === today) {
            actionBtn = '<button onclick="openLessonStudy(\\'' + item.id + '\\')" class="bg-amber-500 text-white font-semibold text-[10px] px-2 py-1 rounded">今日复习</button>';
          } else if (item.step === 7) {
            actionBtn = '<span class="text-emerald-600 font-bold">终结记忆</span>';
          } else {
            actionBtn = '<span class="text-slate-400">时间未到 (' + item.nextReviewDate + ')</span>';
          }

          tableHtml += \`
          <tr class="border-b border-slate-100 hover:bg-slate-50 text-slate-600">
            <td class="p-3 font-semibold font-title">\${item.title}</td>
            <td class="p-3 font-medium text-slate-700">\${stepText}</td>
            <td class="p-3 text-slate-400">\${item.lastReviewDate || "无"}</td>
            <td class="p-3 font-mono-custom font-semibold text-slate-600">\${item.nextReviewDate || "已完成"}</td>
            <td class="p-3">\${actionBtn}</td>
          </tr>\`;
        });
      }
      document.getElementById("ebbinghaus-track-table").innerHTML = tableHtml;
    }

    function renderCurrentCard() {
      const cards = localState.intensiveCards.filter(c => !c.isArchived);
      const isCardArea = cards.length > 0;
      
      if (!isCardArea) {
        document.getElementById("active-cards-content").classList.add("hidden");
        document.getElementById("active-cards-empty").classList.remove("hidden");
        return;
      }

      document.getElementById("active-cards-content").classList.remove("hidden");
      document.getElementById("active-cards-empty").classList.add("hidden");

      if (currentCardIndex >= cards.length) {
        currentCardIndex = 0;
      }

      const card = cards[currentCardIndex];
      const today = getTodayFormatted();

      // Card Front Elements
      document.getElementById("card-front-mode-tag").innerText = isEnToZhMode ? "英文 ➔ 中文 翻转模式" : "中文 ➔ 英文 翻转模式";
      document.getElementById("card-streak-count").innerText = "第 " + card.streakDays + "/7 天闪打";
      
      if (isEnToZhMode) {
        document.getElementById("card-front-title").innerText = card.word;
      } else {
        document.getElementById("card-front-title").innerText = card.translation;
      }

      // Card Back Elements
      document.getElementById("card-back-translation").innerText = card.translation;
      document.getElementById("card-back-phrase").innerText = card.phrase;
      document.getElementById("card-back-phrase-translation").innerText = card.phraseTranslation;
      document.getElementById("card-back-sentence").innerText = card.sentence;
      document.getElementById("card-back-sentence-translation").innerText = card.sentenceTranslation;

      // Custom Stamp selector Y 3D
      const stamps = ["SUPERB ⭐", "EXCELLENT 🏆", "GREAT 👍", "BRAVO ✨", "CHAMPION 🥇"];
      const stamp = stamps[currentCardIndex % stamps.length];
      document.getElementById("card-stamp-badge").innerText = stamp;

      // Handle Action Button styling today
      const actionBtn = document.getElementById("card-checkin-action-button");
      if (card.lastCheckedDate === today) {
        actionBtn.innerText = "今日打卡已完成 (第 " + card.streakDays + "天) ✓";
        actionBtn.className = "bg-slate-300 text-slate-500 font-semibold text-xs px-6 py-2.5 rounded-xl cursor-not-allowed";
      } else {
        actionBtn.innerText = "今日打卡完毕 👍 (第 " + card.streakDays + "/7天)";
        actionBtn.className = "bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-6 py-2.5 rounded-xl shadow-md transition";
      }
    }

    // Dictation console playing
    function startDictationSession() {
      const cards = localState.intensiveCards.filter(c => !c.isArchived);
      if (cards.length === 0) {
        alert("强化闪卡中暂无单词，无法听写！");
        return;
      }

      if (dictationActive) {
        clearInterval(dictationIntervalId);
        dictationActive = false;
        document.getElementById("dict-start-button").innerText = "🎧 开始播音";
        document.getElementById("dict-stage-text").innerText = "听写控制台已暂停";
        return;
      }

      dictationIdx = currentCardIndex;
      const target = cards[dictationIdx];
      dictationActive = true;
      dictationPlayCount = 1;
      dictationCountdown = 5;
      
      document.getElementById("dict-start-button").innerText = "⏸️ 暂停播音";
      document.getElementById("dict-stage-text").innerText = "正在听写单词...请注意听音";
      document.getElementById("dict-answer-box").classList.add("hidden");
      document.getElementById("dict-answer-button").classList.add("hidden");

      // Initial Play Voice
      playTtsLocal(target.word);
      document.getElementById("dict-countdown-number").innerText = "5s";
      document.getElementById("dict-play-count").innerText = "第 " + dictationPlayCount + " / 3 次";

      dictationIntervalId = setInterval(() => {
        dictationCountdown--;
        document.getElementById("dict-countdown-number").innerText = dictationCountdown + "s";
        
        // Circular wave visual element
        const dashOffset = Math.round(314 * (dictationCountdown / 5));
        document.getElementById("dict-countdown-progress").setAttribute("stroke-dashoffset", dashOffset);

        if (dictationCountdown <= 0) {
          dictationCountdown = 5;
          dictationPlayCount++;
          if (dictationPlayCount <= 3) {
            playTtsLocal(target.word);
            document.getElementById("dict-play-count").innerText = "第 " + dictationPlayCount + " / 3 次";
          } else {
            // End of repetition
            clearInterval(dictationIntervalId);
            dictationActive = false;
            document.getElementById("dict-start-button").innerText = "🎧 重新播放";
            document.getElementById("dict-stage-text").innerText = "3次循环播音完毕。请在纸片本上完成书写！";
            document.getElementById("dict-answer-button").classList.remove("hidden");
          }
        }
      }, 1000);
    }

    function revealDictationAnswer() {
      const cards = localState.intensiveCards.filter(c => !c.isArchived);
      const target = cards[dictationIdx];
      if (target) {
        document.getElementById("dict-answer-box").classList.remove("hidden");
        document.getElementById("dict-correct-spell").innerText = target.word;
        document.getElementById("dict-correct-translation").innerText = target.translation + " | " + target.phrase;
      }
    }

    // Run first loading
    setActiveTabLocal("lessons");
    renderLocalUI();
  </script>
</body>
</html>`;
}
