import React, { useState, useEffect, useRef } from "react";
import {
  BookOpen,
  Calendar,
  Zap,
  Sparkles,
  Upload,
  Play,
  Volume2,
  Pause,
  RotateCcw,
  Download,
  CheckCircle,
  Home,
  Award,
  Coffee,
  Smartphone,
  Plus,
  Trash2,
  AlertCircle,
  Clock,
  Sparkle,
  Layers,
  Check,
  ChevronRight,
  Info
} from "lucide-react";

import { groupsInfo, staticLessons, Word, Lesson } from "./lessonsData";
import { EbbinghausItem, IntensiveCard, LocalState } from "./types";
import { generateStandaloneHtml } from "./exportHtml";

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<"lessons" | "intensive" | "scanner" | "stats">("lessons");

  // Local/Cloud persistence state
  const [localState, setLocalState] = useState<LocalState>({
    ebbinghausItems: [],
    intensiveCards: [],
    isHolidayMode: false,
    simulatedDaysOffset: 0
  });

  // Active Selected Lesson Study State
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  // Intensive sub-view State: "cards" | "dictation"
  const [intensiveSubTab, setIntensiveSubTab] = useState<"cards" | "dictation">("cards");

  // 3D Card flips state
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [isEnToZhMode, setIsEnToZhMode] = useState(true);

  // Dictation play cycle state
  const [dictationActive, setDictationActive] = useState(false);
  const [dictationPlayCount, setDictationPlayCount] = useState(0);
  const [dictationCountdown, setDictationCountdown] = useState(5);
  const [dictationIndex, setDictationIndex] = useState(0);
  const [showDictationAnswer, setShowDictationAnswer] = useState(false);
  const dictationTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Scanner states
  const [scannerFile, setScannerFile] = useState<File | null>(null);
  const [scannerPreview, setScannerPreview] = useState<string | null>(null);
  const [scannerLoading, setScannerLoading] = useState(false);
  const [scannerExtractedWords, setScannerExtractedWords] = useState<Word[]>([]);
  const [activeScannerPromptHint, setActiveScannerPromptHint] = useState<string>("");
  const [scannerError, setScannerError] = useState<string | null>(null);

  // AI Autofill states
  const [autofillQuery, setAutofillQuery] = useState("");
  const [autofillLoading, setAutofillLoading] = useState(false);
  const [autofillDraft, setAutofillDraft] = useState<Word | null>(null);
  const [autofillError, setAutofillError] = useState<string | null>(null);

  // Celebrate modal state
  const [celebrationMessage, setCelebrationMessage] = useState<string | null>(null);

  // TTS US Narration Voice Player
  const playTTS = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "en-US";
      
      // Look for standard American voices
      const voices = window.speechSynthesis.getVoices();
      const usVoice = voices.find(v => v.lang.startsWith("en-US") || v.lang.includes("US"));
      if (usVoice) {
        utterance.voice = usVoice;
      }
      window.speechSynthesis.speak(utterance);
    } else {
      console.warn("浏览器不支持 Speech Synthesis API");
    }
  };

  // Convert Simulated Date
  const getSimulatedToday = (): string => {
    const base = new Date("2026-06-21");
    base.setDate(base.getDate() + localState.simulatedDaysOffset);
    return base.toISOString().split("T")[0];
  };

  // 1. Initial State Loading from LocalStorage
  useEffect(() => {
    const data = localStorage.getItem("ebbinghaus_online_state_v1");
    if (data) {
      try {
        const parsed = JSON.parse(data) as LocalState;
        // Make sure newly uploaded structures are correct
        if (parsed.ebbinghausItems && parsed.ebbinghausItems.length > 0) {
          setLocalState(parsed);
          return;
        }
      } catch (err) {
        console.error("LocalStorage load failed, fallback to static dataset", err);
      }
    }

    // Default Initialization
    const initialItems: EbbinghausItem[] = staticLessons.map((l) => ({
      id: l.lessonId,
      type: "lesson",
      title: l.title,
      words: l.words,
      step: 0,
      lastReviewDate: null,
      nextReviewDate: null
    }));

    // Prepopulate two example custom vocabulary cards
    const initialIntensive: IntensiveCard[] = [
      {
        id: "init-card-1",
        word: "curious",
        translation: "好奇的",
        phrase: "a curious cute kitten 🐱",
        phraseTranslation: "一只好奇的小猫",
        sentence: "The curious child kept asking funny science questions.",
        sentenceTranslation: "那个好奇的孩子不停地提出有趣的科学问题。",
        streakDays: 4,
        lastCheckedDate: null,
        isArchived: false
      },
      {
        id: "init-card-2",
        word: "explore",
        translation: "探索 / 探秘",
        phrase: "explore deep forest 🌲",
        phraseTranslation: "探索茂密的森林",
        sentence: "They packed water canteen and flashlight to explore the island.",
        sentenceTranslation: "他们带上便携水壶和手电筒去探索那个海岛。",
        streakDays: 1,
        lastCheckedDate: null,
        isArchived: false
      }
    ];

    const fallback: LocalState = {
      ebbinghausItems: initialItems,
      intensiveCards: initialIntensive,
      isHolidayMode: false,
      simulatedDaysOffset: 0
    };
    setLocalState(fallback);
    localStorage.setItem("ebbinghaus_online_state_v1", JSON.stringify(fallback));
  }, []);

  // Update states safely to storage
  const updateLocalStateAndPersist = (updater: (prev: LocalState) => LocalState) => {
    setLocalState((prev) => {
      const updated = updater(prev);
      localStorage.setItem("ebbinghaus_online_state_v1", JSON.stringify(updated));
      return updated;
    });
  };

  // Ebbinghaus intervals array corresponding to steps: [0, 1 day, 2 days, 4 days, 7 days, 15 days, 30 days]
  const intervals = [0, 1, 2, 4, 7, 15, 30];

  // Helper date add
  const addDaysToFormatted = (dateStr: string, daysToAdd: number): string => {
    const d = new Date(dateStr);
    d.setDate(d.getDate() + daysToAdd);
    return d.toISOString().split("T")[0];
  };

  // Trigger simulated days passing
  const stepTimeTravelDays = (days: number) => {
    updateLocalStateAndPersist((prev) => ({
      ...prev,
      simulatedDaysOffset: prev.simulatedDaysOffset + days
    }));
    setCelebrationMessage(`📅 宇宙时空已向前推移 ${days} 天！去瞧瞧哪些艾氏周期到期了吧。`);
  };

  const resetTimeTravel = () => {
    updateLocalStateAndPersist((prev) => ({
      ...prev,
      simulatedDaysOffset: 0
    }));
    setCelebrationMessage("⏱️ 模拟时钟已归零，返回生物学基准时间 (2026年6月21日)！");
  };

  // Triggering holiday mode toggle
  const toggleHolidayMode = () => {
    updateLocalStateAndPersist((prev) => ({
      ...prev,
      isHolidayMode: !prev.isHolidayMode
    }));
    setCelebrationMessage(
      !localState.isHolidayMode
        ? "🏖️ 假期冷冻模式开启！本周打卡的 7 日累计条件自动冻结。课内旧词复习机制仍在后台保持工作，兼顾大局！"
        : "🎒 假期结束！我们返回精益高效学习状态，继续冲刺 7 日连续打卡！"
    );
  };

  // Start Ebbinghaus Cycle on Lesson Level
  const startEbbinghausOnLesson = (lessonId: string) => {
    const today = getSimulatedToday();
    updateLocalStateAndPersist((prev) => {
      const items = prev.ebbinghausItems.map((item) => {
        if (item.id === lessonId && item.type === "lesson") {
          return {
            ...item,
            step: 1, // Phase 1
            lastReviewDate: today,
            nextReviewDate: addDaysToFormatted(today, 1) // due tomorrow
          };
        }
        return item;
      });
      return { ...prev, ebbinghausItems: items };
    });

    playTTS(selectedLesson?.title || "Started");
    setCelebrationMessage(
      `📖 成功启动该课程！单词加入 1、2、4、7、15、30 天标准周期轮盘。下次复习：明日！`
    );
  };

  // Confirm Complete Ebbinghaus Lesson Review for today
  const confirmEbbinghausReview = (lessonId: string) => {
    const today = getSimulatedToday();
    updateLocalStateAndPersist((prev) => {
      const items = prev.ebbinghausItems.map((item) => {
        if (item.id === lessonId) {
          const nextStep = item.step + 1;
          if (nextStep > 6) {
            // Mastered completely!
            return {
              ...item,
              step: 7,
              lastReviewDate: today,
              nextReviewDate: null
            };
          } else {
            const extraDays = intervals[nextStep];
            return {
              ...item,
              step: nextStep,
              lastReviewDate: today,
              nextReviewDate: addDaysToFormatted(today, extraDays)
            };
          }
        }
        return item;
      });
      return { ...prev, ebbinghausItems: items };
    });

    const refreshedTrack = localState.ebbinghausItems.find((x) => x.id === lessonId);
    const completedStep = refreshedTrack?.step || 1;
    if (completedStep >= 6) {
      setCelebrationMessage(`🏆 奇迹降临！您已圆满顶过 30 天艾宾浩斯终极考验，此课单词彻底刻骨铭心！`);
    } else {
      setCelebrationMessage(
        `⚡ 第 ${completedStep} 阶段复习成功！进度推进入第 ${completedStep + 1} 周期，下次见！`
      );
    }
  };

  // Complete Ebbinghaus custom word review
  const confirmCustomWordEbbinghausReview = (wordId: string) => {
    const today = getSimulatedToday();
    updateLocalStateAndPersist((prev) => {
      const items = prev.ebbinghausItems.map((item) => {
        if (item.id === wordId && item.type === "custom_word") {
          const nextStep = item.step + 1;
          if (nextStep > 6) {
            return {
              ...item,
              step: 7,
              lastReviewDate: today,
              nextReviewDate: null
            };
          } else {
            const extraDays = intervals[nextStep];
            return {
              ...item,
              step: nextStep,
              lastReviewDate: today,
              nextReviewDate: addDaysToFormatted(today, extraDays)
            };
          }
        }
        return item;
      });
      return { ...prev, ebbinghausItems: items };
    });
    setCelebrationMessage("🎉 归档新词艾氏周期复习成功！");
  };

  // Intensive Card check-in logic
  const checkInCard = (cardId: string) => {
    const today = getSimulatedToday();
    const currentActiveList = localState.intensiveCards.filter((c) => !c.isArchived);
    if (currentActiveList.length === 0) return;
    const currentCard = currentActiveList[currentCardIndex];

    if (currentCard.lastCheckedDate === today) {
      alert("⚠️ 今天对此张卡片已经打过卡啦！明天再来吧～");
      return;
    }

    // Advance streak
    updateLocalStateAndPersist((prev) => {
      const updatedCards = prev.intensiveCards.map((c) => {
        if (c.id === cardId) {
          const newStreak = c.streakDays + 1;
          const archived = newStreak >= 7;
          return {
            ...c,
            streakDays: newStreak,
            lastCheckedDate: today,
            isArchived: archived
          };
        }
        return c;
      });

      // If hitting 7 days, automatically archive and register into ebbinghausItems
      const target = prev.intensiveCards.find((c) => c.id === cardId);
      if (target && target.streakDays + 1 >= 7) {
        // Register standard Ebbinghaus
        const alreadyScheduled = prev.ebbinghausItems.some((e) => e.id === cardId);
        if (!alreadyScheduled) {
          const newEbb: EbbinghausItem = {
            id: target.id,
            type: "custom_word",
            title: target.word,
            words: [
              {
                id: target.id,
                word: target.word,
                translation: target.translation,
                phrase: target.phrase,
                phraseTranslation: target.phraseTranslation,
                sentence: target.sentence,
                sentenceTranslation: target.sentenceTranslation
              }
            ],
            step: 1, // start at step 1
            lastReviewDate: today,
            nextReviewDate: addDaysToFormatted(today, 1)
          };
          
          // Show pop overlay celebration
          setTimeout(() => {
            setCelebrationMessage(
              `🏆 连续 7 日完美通关！单词【${target.word}】顺利归档并列入长效艾宾浩斯深度记忆库。`
            );
          }, 100);

          return {
            ...prev,
            intensiveCards: updatedCards,
            ebbinghausItems: [...prev.ebbinghausItems, newEbb]
          };
        }
      } else {
        setTimeout(() => {
          setCelebrationMessage(`🌟 连续打卡第 ${currentCard.streakDays + 1}/7 天成功！继续保持～`);
        }, 100);
      }

      return {
        ...prev,
        intensiveCards: updatedCards
      };
    });

    setIsCardFlipped(false);
  };

  // Dictation playing sequence
  const startDictationPlayer = () => {
    const activeCards = localState.intensiveCards.filter((c) => !c.isArchived);
    if (activeCards.length === 0) {
      alert("⚠️ 当前强化列表为空，请先前往第三模块输入或识字！");
      return;
    }

    const targetWord = activeCards[dictationIndex].word;
    setShowDictationAnswer(false);
    setDictationActive(true);
    setDictationPlayCount(1);
    setDictationCountdown(5);

    playTTS(targetWord);

    // clear any old
    if (dictationTimerRef.current) clearInterval(dictationTimerRef.current);

    dictationTimerRef.current = setInterval(() => {
      setDictationCountdown((prev) => {
        if (prev <= 1) {
          // decrement count, repeat pronunciation
          setDictationPlayCount((count) => {
            if (count >= 3) {
              // Finish 3 times
              clearInterval(dictationTimerRef.current!);
              setDictationActive(false);
              setShowDictationAnswer(true);
              return 3;
            } else {
              playTTS(targetWord);
              return count + 1;
            }
          });
          return 5;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const stopDictationPlayer = () => {
    if (dictationTimerRef.current) clearInterval(dictationTimerRef.current);
    setDictationActive(false);
  };

  useEffect(() => {
    return () => {
      if (dictationTimerRef.current) clearInterval(dictationTimerRef.current);
    };
  }, []);

  // Handle Photo uploading and OCR extract
  const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setScannerFile(file);

      // set preview
      const reader = new FileReader();
      reader.onloadend = () => {
        setScannerPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Trigger Scanner fetch API
  const runPhotoScannerTranslate = async (imgBase64ToUse?: string) => {
    const payloadSource = imgBase64ToUse || scannerPreview;
    if (!payloadSource) {
      alert("📸 请先拍下一张黑板/课本书桌的照片，或者选择一键模拟测试场景！");
      return;
    }

    setScannerLoading(true);
    setScannerError(null);
    setScannerExtractedWords([]);
    setActiveScannerPromptHint("📡 正在连接服务端 AI... (模型: Gemini-3.5-Flash)");
    
    // Simulate smart thinking states for realistic UX
    const steps = [
      "🔍 正在智能识字并定位黑板笔迹...",
      "🤖 正在剔除粉笔反光并拼写去重...",
      "🖊️ 正在自动配置适龄的短语及 Emoji...",
      "✨ 正在为孩子编写极简 3D 彩色卡片并生成拼写例句..."
    ];
    let i = 0;
    const intervalHint = setInterval(() => {
      if (i < steps.length) {
        setActiveScannerPromptHint(steps[i]);
        i++;
      }
    }, 1500);

    try {
      const res = await fetch("/api/scanner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: payloadSource })
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || "服务端 AI 识图与补全服务发生未知错误。");
      }

      const wordsArray = await res.json();
      setScannerExtractedWords(wordsArray);
      setCelebrationMessage(`💡 识别成功！共提取出 ${wordsArray.length} 个单词，已自动翻译并造句补全！`);
    } catch (err: any) {
      console.error(err);
      setScannerError(err.message || "识图提取失败。请确认您的 API 密钥处于正确活跃状态，或尝试重试！");
    } finally {
      clearInterval(intervalHint);
      setScannerLoading(false);
      setActiveScannerPromptHint("");
    }
  };

  // Simulate blackboard lists
  const simulateBlackboardScan = (theme: "g5" | "g6" | "primary") => {
    let mockImgBase64 = "";
    let simulatedWords: Word[] = [];

    if (theme === "g5") {
      mockImgBase64 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";
      simulatedWords = [
        {
          id: "mock-ext-1",
          word: "rainbow",
          translation: "彩虹🌈",
          phrase: "a colorful rainbow in the evening 🌈",
          phraseTranslation: "傍晚的一道七彩虹",
          sentence: "A beautiful rainbow appeared right after the shower.",
          sentenceTranslation: "一阵大雨淋过后，天空中立刻浮现出一道绚美的彩虹。"
        },
        {
          id: "mock-ext-2",
          word: "galaxy",
          translation: "星系 ✨",
          phrase: "the starry rotating galaxy 🪐",
          phraseTranslation: "繁星旋转的星河",
          sentence: "Our planet Earth is part of the Milky Way galaxy.",
          sentenceTranslation: "我们的地球属于茫茫银河系的一部分。"
        }
      ];
    } else if (theme === "g6") {
      mockImgBase64 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";
      simulatedWords = [
        {
          id: "mock-ext-3",
          word: "pillow",
          translation: "枕头 🛌",
          phrase: "a soft cotton pillow ☁️",
          phraseTranslation: "一只像云朵一样的软棉枕",
          sentence: "I slept cozy with my little soft pillow.",
          sentenceTranslation: "我枕着我的小软枕枕头舒服地睡着了。"
        },
        {
          id: "mock-ext-4",
          word: "blanket",
          translation: "毯子 / 毛毯",
          phrase: "a warm wool blanket 🧣",
          phraseTranslation: "一条暖洋洋的羊毛毯",
          sentence: "Mother covered me with a thick warm blanket.",
          sentenceTranslation: "妈妈用厚实轻暖的毛被盖在我的身上。"
        }
      ];
    } else {
      mockImgBase64 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==";
      simulatedWords = [
        {
          id: "mock-ext-5",
          word: "butterfly",
          translation: "蝴蝶 🦋",
          phrase: "a dancing colorful butterfly 🦋",
          phraseTranslation: "一只在花草间翩翩起舞的原野彩蝶",
          sentence: "A gorgeous butterfly landed on the pink flower petal.",
          sentenceTranslation: "一只极其漂亮的彩蝶静立在粉润的花瓣上。"
        },
        {
          id: "mock-ext-6",
          word: "adventure",
          translation: "冒险 / 奇遇 🧗",
          phrase: "start a forest exciting adventure ⛰️",
          phraseTranslation: "开启一次激情飞扬的丛林冒险",
          sentence: "Reading dynamic storybooks is like going on a mystery adventure.",
          sentenceTranslation: "翻看科幻故事画册，就像在梦幻世界里开启神秘冒险之旅。"
        }
      ];
    }

    setScannerPreview(mockImgBase64);
    setScannerLoading(true);
    setActiveScannerPromptHint("📸 家长已完成拍照！正在进行大模型 OCR 拼写分析及搭配智能补全...");
    
    setTimeout(() => {
      setScannerExtractedWords(simulatedWords);
      setScannerLoading(false);
      setCelebrationMessage(`💡 拍照模拟成功！Gemini 已帮您提取出本堂课书写单词，并全自动翻译造句！`);
    }, 1500);
  };

  // Add bulk scanned words to intensive flashcards
  const batchAddScannedToFlashcards = () => {
    if (scannerExtractedWords.length === 0) return;
    updateLocalStateAndPersist((prev) => {
      const currentActiveExclusionList = prev.intensiveCards.map((c) => c.word.toLowerCase());
      const filteredToAdd: IntensiveCard[] = [];

      scannerExtractedWords.forEach((item, index) => {
        if (!currentActiveExclusionList.includes(item.word.toLowerCase())) {
          filteredToAdd.push({
            id: `scanned-${Date.now()}-${index}`,
            word: item.word,
            translation: item.translation,
            phrase: item.phrase,
            phraseTranslation: item.phraseTranslation,
            sentence: item.sentence,
            sentenceTranslation: item.sentenceTranslation,
            streakDays: 1, // initialize day 1
            lastCheckedDate: null,
            isArchived: false
          });
        }
      });

      if (filteredToAdd.length === 0) {
        setTimeout(() => {
          alert("这些单词已经在打卡队列或历史强化计划中啦，无需多次打卡。");
        }, 100);
        return prev;
      }

      return {
        ...prev,
        intensiveCards: [...prev.intensiveCards, ...filteredToAdd]
      };
    });

    setScannerExtractedWords([]);
    setCelebrationMessage(
      `🎯 成功加入打卡强化库！去“2.本周强化”点击闪卡并听写训练体验 3D 卡片翻转吧！`
    );
    setActiveTab("intensive");
  };

  // Single word AI Autofill fetch API
  const runSingleWordAutofill = async () => {
    if (!autofillQuery.trim()) {
      alert("请输入要补充的英文单词！例如: grape");
      return;
    }

    setAutofillLoading(true);
    setAutofillError(null);
    try {
      const res = await fetch("/api/autofill", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ word: autofillQuery.trim() })
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || "AI Autofill API 补充失败");
      }

      const generatedCard = await res.json();
      setAutofillDraft({
        id: `autofill-${Date.now()}`,
        word: generatedCard.word,
        translation: generatedCard.translation,
        phrase: generatedCard.phrase,
        phraseTranslation: generatedCard.phraseTranslation,
        sentence: generatedCard.sentence,
        sentenceTranslation: generatedCard.sentenceTranslation
      });
      setCelebrationMessage(`⚡ AI 已帮您编撰完毕！可随时修改其草稿词句样式。`);
    } catch (err: any) {
      console.error(err);
      setAutofillError(err.message || "自动释义生成失败");

      // Fallback fallback if no API key is set
      const term = autofillQuery.trim().toLowerCase();
      setAutofillDraft({
        id: `fallback-${Date.now()}`,
        word: term,
        translation: "单词详情未补齐",
        phrase: `a tiny smart ${term} 🐶`,
        phraseTranslation: `一只聪明的${term}`,
        sentence: `The clever kid wanted to learn about ${term}.`,
        sentenceTranslation: `聪明的孩子热衷于学习并懂得【${term}】的内涵。`
      });
      setCelebrationMessage(`💡 自动降级本地逻辑：生成了一张带有配套 Emojis 的拼写短语！`);
    } finally {
      setAutofillLoading(false);
    }
  };

  // Add autofill draft card to flashcards list
  const saveAutofillDraftToFlashcards = () => {
    if (!autofillDraft) return;
    updateLocalStateAndPersist((prev) => {
      // duplicates check
      const exists = prev.intensiveCards.some(
        (c) => c.word.toLowerCase() === autofillDraft.word.toLowerCase() && !c.isArchived
      );
      if (exists) {
        setTimeout(() => {
          alert("此卡片已在本周强化训练计划中啦～");
        }, 100);
        return prev;
      }

      const newCard: IntensiveCard = {
        ...autofillDraft,
        streakDays: 1,
        lastCheckedDate: null,
        isArchived: false
      };

      return {
        ...prev,
        intensiveCards: [...prev.intensiveCards, newCard]
      };
    });

    setAutofillDraft(null);
    setAutofillQuery("");
    setCelebrationMessage(`🎯 【${autofillDraft.word}】卡片已置入今日打卡板块！去瞧瞧看它的旋转和听写特效吧。`);
    setActiveTab("intensive");
  };

  // Exporter Standalone Download Trigger
  const triggerStandaloneHtmlExport = () => {
    const htmlString = generateStandaloneHtml(localState);
    const blob = new Blob([htmlString], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `艾宾浩斯智能单词本-单文件离线版-${getSimulatedToday()}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setCelebrationMessage("💾 独立单文件 HTML 导出并下载成功！无服务器双击立即可学，进度保存在本体 LocalStorage 内！");
  };

  const deleteCard = (cardId: string) => {
    updateLocalStateAndPersist((prev) => ({
      ...prev,
      intensiveCards: prev.intensiveCards.filter((c) => c.id !== cardId)
    }));
  };

  // Calculate matching duplication-avoidance exclusion count
  const getExcludedCoincidentWordsCount = (words: Word[]): number => {
    const activeIntensiveWords = localState.intensiveCards
      .filter((c) => !c.isArchived)
      .map((c) => c.word.toLowerCase());
    return words.filter((w) => activeIntensiveWords.includes(w.word.toLowerCase())).length;
  };

  const today = getSimulatedToday();
  const activeIntensiveList = localState.intensiveCards.filter((c) => !c.isArchived);

  return (
    <div id="app-root-container" className="bg-slate-950 text-slate-100 min-h-screen pb-32 relative overflow-hidden font-sans selection:bg-indigo-500/30 selection:text-white">
      {/* Beautiful backing blur gradients */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/5 blur-[130px] rounded-full pointer-events-none" />

      {/* 📡 Global Simulated Travel Clock Control center */}
      <div className="bg-slate-900/60 backdrop-blur-md border-b border-white/10 py-3 px-4 text-xs relative z-20">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <span className="p-1 px-1.5 bg-indigo-500 text-white font-extrabold rounded text-[10px] uppercase font-type tracking-wider animate-pulse">
              REAL-TIME SIMULATION
            </span>
            <span className="text-slate-300">
              生物学时间: 2026-06-21 | <strong>艾氏模拟日历:</strong>
            </span>
            <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2.5 py-0.5 rounded font-mono font-bold text-sm">
              {today}
            </span>
          </div>

          <div className="flex items-center space-x-1">
            <button
              onClick={() => stepTimeTravelDays(1)}
              className="bg-white/5 hover:bg-white/10 text-[11px] font-semibold text-slate-200 px-3 py-1 rounded-xl transition border border-white/10 cursor-pointer"
            >
              📅 时间快进 +1天
            </button>
            <button
              onClick={() => stepTimeTravelDays(2)}
              className="bg-white/5 hover:bg-white/10 text-[11px] font-semibold text-slate-200 px-3 py-1 rounded-xl transition border border-white/10 cursor-pointer"
            >
              📅 时间快进 +2天
            </button>
          </div>
        </div>
      </div>

      {celebrationMessage && (
        <div className="max-w-5xl mx-auto px-4 mt-4">
          <div className="p-3 px-4.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs rounded-xl shadow-md flex items-center justify-between gap-3 animate-fade-in backdrop-blur-md">
            <div className="flex items-center space-x-2">
              <Sparkles className="h-4 w-4 text-emerald-400 shrink-0" />
              <span>{celebrationMessage}</span>
            </div>
            <button
              onClick={() => setCelebrationMessage(null)}
              className="text-emerald-300 font-extrabold text-sm ml-2 hover:opacity-75 cursor-pointer"
            >
              &times;
            </button>
          </div>
        </div>
      )}

      {/* MAIN VIEW CONTROLLER */}
      <main className="max-w-5xl mx-auto px-4 mt-6">
        
        {/* MODULE 1: 55 Lessons and Ebbinghaus Scheduling */}
        {activeTab === "lessons" && (
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 space-y-6 shadow-2xl relative">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-4">
              <div>
                <h2 className="text-xl font-extrabold text-white font-title">
                  55个旧课与艾宾浩斯记忆长周期循环
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  11个重点大组，每组包含5个精致课节。点击开始艾宾浩斯排程，系统会自动调度 1、2、4、7、15、30 天后的温故时间。
                </p>
              </div>

              <div className="flex items-center space-x-2 shrink-0">
                <span className="text-xs bg-indigo-500/20 text-indigo-300 px-3 py-1.5 rounded-full border border-indigo-500/30 font-semibold font-title">
                  📖 {localState.ebbinghausItems.filter((x) => x.type === "lesson" && x.step > 0).length} / 55 课已入编
                </span>
                <span className="text-xs bg-amber-500/20 text-amber-300 px-3 py-1.5 rounded-full border border-amber-500/30 font-semibold font-title animate-pulse">
                  🔥 今日需温故项:{" "}
                  {localState.ebbinghausItems.filter((x) => x.step > 0 && x.nextReviewDate === today).length} 组
                </span>
              </div>
            </div>

            {/* 11 Groups Selection Hub */}
            <div className="space-y-4">
              <h3 className="text-sm font-extrabold text-indigo-300 uppercase tracking-widest font-title">
                11组重点课程核心类群 (Group List)
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {groupsInfo.map((grp) => {
                  // Get lessons belonging to this group
                  const groupLessons = staticLessons.filter((l) => l.groupIndex === grp.index);

                  return (
                    <div
                      key={`grp-${grp.index}`}
                      className="border border-white/10 rounded-2xl p-4.5 bg-white/5 hover:bg-white/10 hover:border-indigo-500/20 transition shadow-lg space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-extrabold bg-white/10 text-slate-350 px-2 py-0.5 rounded-full font-title">
                          大组 {grp.index}
                        </span>
                        <span className="text-[10px] text-slate-500 font-medium">包含 5 节子课</span>
                      </div>
                      <h4 className="font-bold text-white text-sm tracking-tight">{grp.name}</h4>

                      <div className="space-y-1.5 pt-1.5 border-t border-white/5">
                        {groupLessons.map((l) => {
                          const trackItem = localState.ebbinghausItems.find((itm) => itm.id === l.lessonId);
                          const isLearned = trackItem && trackItem.step > 0;
                          const isFullyMastered = trackItem && trackItem.step === 7;
                          const isDueToday = trackItem && trackItem.step > 0 && trackItem.nextReviewDate === today;

                          let statusBadge = "未学习";
                          let badgeStyle = "bg-white/5 text-slate-500 border border-white/5";
                          if (isLearned) {
                            if (isFullyMastered) {
                              statusBadge = "已掌握 🏆";
                              badgeStyle = "bg-emerald-500/25 text-emerald-300 font-bold border border-emerald-500/30";
                            } else if (isDueToday) {
                              statusBadge = "今日需复习 🔥";
                              badgeStyle = "bg-amber-500 text-white font-extrabold animate-pulse shadow-sm";
                            } else {
                              statusBadge = `复习步长 ${trackItem.step}/6`;
                              badgeStyle = "bg-indigo-500/20 text-indigo-300 font-semibold border border-indigo-500/20";
                            }
                          }

                          return (
                            <button
                              key={l.lessonId}
                              onClick={() => setSelectedLesson(l)}
                              className="w-full text-left p-2.5 bg-white/5 border border-white/5 rounded-xl flex items-center justify-between text-xs hover:border-indigo-400/50 hover:bg-white/10 transition cursor-pointer"
                            >
                              <div className="flex items-center space-x-2 truncate">
                                <span className="font-mono text-[10px] font-bold text-slate-500">
                                  L{l.lessonIndex}
                                </span>
                                <span className="font-semibold text-slate-300 truncate">{l.title}</span>
                              </div>
                              <span className={`text-[9px] px-2 py-0.5 rounded-full shrink-0 ${badgeStyle}`}>
                                {statusBadge}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Selected Lesson Active Study Panel Overlay / Drawer */}
            {selectedLesson && (
              <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
                <div className="bg-slate-900 border border-white/10 rounded-3xl w-full max-w-2xl max-h-[90vh] flex flex-col shadow-2xl animate-scale-up overflow-hidden">
                  
                  {/* Dynamic Header */}
                  <div className="p-6 bg-white/5 border-b border-white/10 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] bg-indigo-500 text-white font-bold uppercase py-0.5 px-2 rounded-full font-type tracking-wider inline-block">
                        课程大纲 {selectedLesson.groupIndex} - {selectedLesson.lessonIndex}
                      </div>
                      <h3 className="text-xl font-black font-title tracking-tight mt-1.5 text-white">
                        {selectedLesson.title}
                      </h3>
                    </div>
                    <button
                      onClick={() => setSelectedLesson(null)}
                      className="text-slate-400 hover:text-white font-extrabold text-2xl cursor-pointer"
                    >
                      &times;
                    </button>
                  </div>

                  {/* Words display panel */}
                  <div className="p-6 overflow-y-auto space-y-4 bg-slate-950/40 flex-1">
                    
                    {/* Excluded Duplicates warning /的首创排重通知 */}
                    {getExcludedCoincidentWordsCount(selectedLesson.words) > 0 && (
                      <div className="p-3.5 bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs rounded-2xl flex items-start gap-2">
                        <Info className="h-4 w-4 text-indigo-400 shrink-0 mt-0.5" />
                        <div>
                          <strong className="font-title">避难排重机制激活!</strong> 本节课中部分重点强化的旧词因与您今日自定义分配打卡的“强化新词”重合，系统在此页已贴心将其合并剔重，防止孩子作重复功，减轻打卡压力。
                        </div>
                      </div>
                    )}

                    <div className="space-y-3.5">
                      {selectedLesson.words.map((w) => {
                        const activeIntensiveWords = localState.intensiveCards
                           .filter((c) => !c.isArchived)
                           .map((c) => c.word.toLowerCase());
                        const isCoincident = activeIntensiveWords.includes(w.word.toLowerCase());

                        if (isCoincident) {
                          return (
                            <div
                              key={w.id}
                              className="p-4 bg-indigo-950/30 rounded-2xl border border-dashed border-indigo-500/30 flex items-center justify-between"
                            >
                              <div className="space-y-0.5">
                                <span className="text-[9px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider font-title">
                                  ✨ 避难排重已合并
                                </span>
                                <h4 className="font-bold text-slate-400 text-base font-title mt-1.5">{w.word}</h4>
                              </div>
                              <p className="text-xs text-indigo-300 font-medium">
                                已移至“本周强化”今日闪卡池去打卡，不在这里给孩子多备功负担！
                              </p>
                            </div>
                          );
                        }

                        return (
                          <div
                            key={w.id}
                            className="bg-white/5 p-5 border border-white/10 rounded-2xl hover:border-indigo-500/30 hover:bg-white/10 transition flex flex-col md:flex-row md:items-center justify-between gap-4"
                          >
                            <div className="space-y-2">
                              <div className="flex items-baseline space-x-2">
                                <h4 className="text-xl font-extrabold text-white font-title tracking-tight">
                                  {w.word}
                                </h4>
                                <span className="text-sm text-emerald-400 font-medium font-title">
                                  / {w.translation}
                                </span>
                              </div>

                              <div className="p-2.5 bg-slate-900/50 border border-white/5 rounded-xl space-y-0.5">
                                <p className="text-xs font-bold text-indigo-300">
                                  配套短语: <span className="font-mono text-slate-200 select-all">{w.phrase}</span>
                                </p>
                                <p className="text-[10px] text-slate-400 font-semibold">{w.phraseTranslation}</p>
                              </div>

                              <div className="text-left">
                                <p className="text-xs text-slate-300 font-mono italic">
                                  例句: &ldquo;{w.sentence}&rdquo;
                                </p>
                                <p className="text-[10px] text-slate-400 font-semibold">
                                  译: {w.sentenceTranslation}
                                </p>
                              </div>
                            </div>

                            <button
                              onClick={() => playTTS(w.word)}
                              className="self-end md:self-center p-3 bg-white/10 text-white hover:bg-white/20 rounded-full transition shadow-xs cursor-pointer"
                              title="点击即刻播放美音"
                            >
                              <Volume2 className="h-5 w-5" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Actions Drawer Footer */}
                  <div className="bg-white/5 p-5 px-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <span className="text-xs text-slate-400">
                      进度持久保存于本地。快进模拟时间可提前开始后续轮复习。
                    </span>

                    <div className="flex items-center space-x-3 self-end">
                      {(() => {
                        const currentTrack = localState.ebbinghausItems.find(
                          (x) => x.id === selectedLesson.lessonId
                        );
                        const isLearned = currentTrack && currentTrack.step > 0;
                        const isFullyMastered = currentTrack && currentTrack.step === 7;
                        const isDueToday = currentTrack && currentTrack.step > 0 && currentTrack.nextReviewDate === today;

                        if (isFullyMastered) {
                          return (
                            <span className="text-xs font-extrabold text-emerald-300 bg-emerald-500/20 border border-emerald-500/30 px-4 py-2 rounded-xl">
                              🎉 30天周期终极通关已放入终生记忆
                            </span>
                          );
                        }

                        if (isLearned) {
                          if (isDueToday) {
                            return (
                              <button
                                onClick={() => {
                                  confirmEbbinghausReview(selectedLesson.lessonId);
                                  setSelectedLesson(null);
                                }}
                                className="bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-xs px-5 py-2.5 rounded-xl shadow-md transition cursor-pointer"
                              >
                                今日温故打卡完毕 👍 (步进第 {currentTrack.step} 步)
                              </button>
                            );
                          } else {
                            return (
                              <button
                                disabled
                                className="bg-white/5 border border-white/5 text-slate-500 font-bold text-xs px-5 py-2.5 rounded-xl cursor-not-allowed"
                              >
                                今日已完成打卡 (过 {intervals[currentTrack.step]} 天后 {currentTrack.nextReviewDate} 待复习)
                              </button>
                            );
                          }
                        }

                        return (
                          <button
                            onClick={() => {
                              startEbbinghausOnLesson(selectedLesson.lessonId);
                              setSelectedLesson(null);
                            }}
                            className="bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs px-5 py-2.5 rounded-xl shadow-md transition cursor-pointer"
                          >
                            开启这一课的艾氏复习节点 🚀
                          </button>
                        );
                      })()}

                      <button
                        onClick={() => setSelectedLesson(null)}
                        className="p-2.5 bg-white/5 border border-white/10 hover:bg-white/10 text-xs font-bold text-slate-300 rounded-xl cursor-pointer"
                      >
                        返回课程列表
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* MODULE 2: Intensive Target Review & Flashcards */}
        {activeTab === "intensive" && (
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 space-y-6 shadow-2xl relative">
            
            {/* Header controls */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/5 pb-4">
              <div>
                <h2 className="text-xl font-extrabold text-white font-title">
                  本周强化计划 (Intensive Word Track)
                </h2>
                <p className="text-xs text-slate-450 mt-1">
                  针对近期新录入的黑板难词和查阅词。通过 3D 双向翻转闪卡进行 7 日不间断强制熟悉。
                </p>
              </div>

              {/* Sub tabs selection */}
              <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 shrink-0">
                <button
                  onClick={() => setIntensiveSubTab("cards")}
                  className={`text-xs font-bold px-4 py-2 rounded-lg transition cursor-pointer ${
                    intensiveSubTab === "cards" ? "bg-white/10 text-white shadow-xs border border-white/10" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  🎴 3D 双向闪卡练习
                </button>
                <button
                  onClick={() => setIntensiveSubTab("dictation")}
                  className={`text-xs font-bold px-4 py-2 rounded-lg transition cursor-pointer ${
                    intensiveSubTab === "dictation" ? "bg-white/10 text-white shadow-xs border border-white/10" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  🎧 双语自由听写台
                </button>
              </div>
            </div>

            {/* Sub Tab Cards Active content */}
            {intensiveSubTab === "cards" && (
              <div className="space-y-6">
                {activeIntensiveList.length > 0 ? (
                  <div className="space-y-6 max-w-xl mx-auto">
                    
                    {/* EN->ZH / ZH->EN Selector */}
                    <div className="flex justify-center items-center space-x-3 bg-white/5 p-1.5 rounded-full w-fit mx-auto border border-white/10">
                      <button
                        onClick={() => {
                          setIsEnToZhMode(true);
                          setIsCardFlipped(false);
                        }}
                        className={`text-xs font-bold px-4 py-1.5 rounded-full transition cursor-pointer ${
                          isEnToZhMode ? "bg-indigo-650 text-white shadow-sm border border-white/10" : "text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        英 ➔ 中 翻转模式
                      </button>
                      <button
                        onClick={() => {
                          setIsEnToZhMode(false);
                          setIsCardFlipped(false);
                        }}
                        className={`text-xs font-bold px-4 py-1.5 rounded-full transition cursor-pointer ${
                          !isEnToZhMode ? "bg-indigo-650 text-white shadow-sm border border-white/10" : "text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        中 ➔ 英 翻转模式
                      </button>
                    </div>

                    {/* Infinite Carousel 3D Flip Arena */}
                    <div className="flex flex-col items-center justify-center py-4">
                      {(() => {
                        const activeIndex = Math.min(currentCardIndex, activeIntensiveList.length - 1);
                        const card = activeIntensiveList[activeIndex];
                        if (!card) return null;

                        const stamps = ["🏆 EXCELLENT", "🌟 SUPERB", "🏆 BRAVO", "👍 FANTASTIC", "🔋 BRILLIANT"];
                        const stampText = stamps[activeIndex % stamps.length];

                        return (
                          <div className="w-full flex flex-col items-center space-y-6">
                            
                            {/* Card wrapper */}
                            <div
                              onClick={() => setIsCardFlipped(!isCardFlipped)}
                              className="w-full max-w-md h-76 perspective-1000 cursor-pointer select-none"
                            >
                              <div
                                className={`relative w-full h-full duration-500 transform-style-3d bg-transparent rounded-2xl text-center flex flex-col justify-between ${
                                  isCardFlipped ? "rotate-y-180" : ""
                                }`}
                              >
                                {/* CARD FRONT SIDE */}
                                <div className="absolute inset-0 p-6 flex flex-col justify-between bg-gradient-to-tr from-indigo-950/80 to-slate-900/90 border border-white/10 backface-hidden rounded-2xl shadow-xl">
                                  <div className="flex justify-between items-center text-xs text-slate-400">
                                    <span>
                                      {isEnToZhMode ? "英文拼写测试" : "根据释义回忆单词"}
                                    </span>
                                    <span className="bg-amber-500/25 text-amber-300 font-bold px-2 py-0.5 rounded-full text-[10px] border border-amber-500/30">
                                      第 {card.streakDays}/7 天积累
                                    </span>
                                  </div>

                                  <div className="space-y-2 py-6">
                                    <h3 className="text-4xl font-black text-white font-title tracking-tight max-w-full truncate px-2">
                                      {isEnToZhMode ? card.word : card.translation}
                                    </h3>
                                    <p className="text-[10px] text-slate-400 font-semibold">
                                      {isEnToZhMode ? "点击翻转 3D 华丽卡片核查释义" : "点击翻转卡片验证拼写法"}
                                    </p>
                                  </div>

                                  <div className="text-[10px] text-slate-400 font-medium h-6">
                                    {localState.isHolidayMode && (
                                      <span className="text-indigo-300 bg-indigo-500/20 border border-indigo-500/30 px-2 py-1 rounded-full shrink-0 font-bold">
                                        ❄️ 已开启放假冷冻（安全保卡不计断打）
                                      </span>
                                    )}
                                  </div>
                                </div>

                                {/* CARD BACK SIDE (RESULT) */}
                                <div className="absolute inset-0 p-6 flex flex-col justify-between bg-gradient-to-br from-indigo-900/60 to-purple-900/60 border border-white/10 backface-hidden rotate-y-180 rounded-2xl shadow-xl">
                                  <div className="flex justify-between items-center text-xs text-slate-350">
                                    <span className="font-semibold">卡片释义与拼写造句 📖</span>
                                    <span className="bg-amber-400 text-amber-950 font-black tracking-widest text-[9px] uppercase border border-amber-500 px-2.5 py-0.5 rounded-sm rotate-6 transform font-title shadow-md">
                                      {stampText}
                                    </span>
                                  </div>

                                  <div className="space-y-2 py-2">
                                    <h4 className="text-2xl font-black text-white tracking-tight font-title">
                                      {card.word} <span className="text-sm text-slate-300 font-medium font-title">/ {card.translation}</span>
                                    </h4>

                                    <div className="p-2 bg-slate-950/60 border border-white/5 text-slate-300 rounded-lg text-left text-xs space-y-0.5">
                                      <span className="font-bold text-slate-400">Emoji 趣味短语:</span>
                                      <p className="font-semibold text-emerald-350">{card.phrase}</p>
                                      <p className="text-slate-400 text-[10px]">{card.phraseTranslation}</p>
                                    </div>

                                    <div className="p-2 text-left bg-indigo-950/40 rounded-lg text-[11px] border border-white/5">
                                      <p className="text-slate-300 italic font-mono">&ldquo;{card.sentence}&rdquo;</p>
                                      <p className="text-slate-400 transform mt-0.5">译: {card.sentenceTranslation}</p>
                                    </div>
                                  </div>

                                  <div className="flex items-center justify-center space-x-2">
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        playTTS(card.word);
                                      }}
                                      className="p-1 px-3 bg-indigo-600 hover:bg-indigo-500 text-white text-[10px] font-bold rounded cursor-pointer transition border border-white/10"
                                    >
                                      🔊 播美音
                                    </button>
                                  </div>
                                </div>
                              </div>
                            </div>

                            {/* Carousel Action Buttons */}
                            <div className="flex items-center justify-between w-full max-w-sm mt-4">
                              <button
                                onClick={() => {
                                  setCurrentCardIndex((prev) => Math.max(0, prev - 1));
                                  setIsCardFlipped(false);
                                }}
                                className="p-2 px-3 bg-white/5 border border-white/10 hover:bg-white/10 text-xs font-bold text-slate-300 rounded-xl cursor-pointer transition"
                              >
                                &larr; 上一个
                              </button>

                              <button
                                onClick={() => checkInCard(card.id)}
                                disabled={card.lastCheckedDate === today}
                                className={`text-xs font-extrabold px-6 py-3 rounded-xl transition shadow-md cursor-pointer ${
                                  card.lastCheckedDate === today
                                    ? "bg-white/5 border border-white/5 text-slate-500 cursor-not-allowed shadow-none"
                                    : "bg-indigo-600 hover:bg-indigo-500 text-white border border-indigo-500/50"
                                }`}
                              >
                                {card.lastCheckedDate === today
                                  ? `今日已打卡 (${card.streakDays}/7天) ✓`
                                  : `今日打卡完毕 👍 (第 ${card.streakDays}/7天)`}
                              </button>

                              <button
                                onClick={() => {
                                  setCurrentCardIndex((prev) => Math.min(activeIntensiveList.length - 1, prev + 1));
                                  setIsCardFlipped(false);
                                }}
                                className="p-2 px-3 bg-white/5 border border-white/10 hover:bg-white/10 text-xs font-bold text-slate-300 rounded-xl cursor-pointer transition"
                              >
                                下一个 &rarr;
                              </button>
                            </div>

                            {/* Single Card Delete Button */}
                            <button
                              onClick={() => {
                                if (confirm("确定要移去这张强化卡片吗？")) {
                                  deleteCard(card.id);
                                  setCurrentCardIndex(0);
                                }
                              }}
                              className="text-[10px] text-red-400 hover:text-red-350 flex items-center space-x-1 mt-2 cursor-pointer"
                            >
                              <Trash2 className="h-3 w-3" />
                              <span>从队列中删除此卡片</span>
                            </button>
                          </div>
                        );
                      })()}
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12 bg-white/5 rounded-2xl border border-dashed border-white/10 space-y-3">
                    <Coffee className="h-10 w-10 text-slate-500 mx-auto" />
                    <p className="text-slate-400 text-sm">目前强化循环里面暂无待积累的卡片啦！</p>
                    <p className="text-xs text-slate-500">
                      您可以去“1.课内旧词”看课学习，或通过“AI 黑板照相扫描”和“拼写补全”录入几张新词卡片！
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Sub Tab Dictation Playback logic */}
            {intensiveSubTab === "dictation" && (
              <div className="space-y-6">
                <div className="bg-white/5 rounded-2xl border border-white/10 p-6 flex flex-col items-center text-center space-y-5 backdrop-blur-md">
                  <span className="text-[11px] bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-extrabold uppercase px-2 py-0.5 rounded-full font-title">
                    双语自主听写 (Bilingual Dictation Mode)
                  </span>

                  {activeIntensiveList.length > 0 ? (
                    <div className="w-full max-w-md flex flex-col items-center space-y-5">
                      
                      {/* Active audio voice wave animation circular graph */}
                      <div className="relative w-32 h-32 flex items-center justify-center">
                        <svg className="w-full h-full transform -rotate-90">
                          <circle cx="64" cy="64" r="56" stroke="rgba(255,255,255,0.05)" strokeWidth="8" fill="transparent" />
                          <circle
                            cx="64"
                            cy="64"
                            r="56"
                            stroke="#6366f1"
                            strokeWidth="8"
                            fill="transparent"
                            strokeDasharray="351.8"
                            strokeDashoffset={351.8 - (351.8 * dictationCountdown) / 5}
                            className="transition-all duration-1000 ease-linear"
                          />
                        </svg>
                        <div className="absolute flex flex-col items-center">
                          <span className="text-3xl font-black font-title text-white">{dictationCountdown}s</span>
                          <span className="text-[10px] text-slate-400 font-bold uppercase mt-1">
                            {dictationActive ? `唱音第 ${dictationPlayCount}/3 次` : "未开始"}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-sm font-bold text-white">
                          正在听写: 闪卡队列第 {dictationIndex + 1} / {activeIntensiveList.length} 个单词
                        </h4>
                        <p className="text-xs text-slate-400 font-medium">提示: 听写播音会自动循环标准发音 3 遍，极简发音间隔 5 秒，请准备好铅笔在实体本默写。</p>
                      </div>

                      {/* Dropdown chooser word */}
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-slate-400 font-semibold font-title">
                          切换听写考词:
                        </span>
                        <select
                          value={dictationIndex}
                          onChange={(e) => {
                            stopDictationPlayer();
                            setDictationIndex(Number(e.target.value));
                            setShowDictationAnswer(false);
                          }}
                          className="bg-slate-900 border border-white/10 text-white text-xs px-2 py-1 rounded"
                        >
                          {activeIntensiveList.map((item, id) => (
                            <option key={`opt-${item.id}`} value={id}>
                              No.{id + 1} - {item.word}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="flex items-center space-x-3">
                        <button
                          onClick={dictationActive ? stopDictationPlayer : startDictationPlayer}
                          className="bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs px-5 py-2.5 rounded-xl shadow-sm transition cursor-pointer border border-white/10"
                        >
                          {dictationActive ? "⏸️ 暂停播音" : "🎧 开始播音考词"}
                        </button>
                        <button
                          onClick={() => setShowDictationAnswer(true)}
                          className="bg-white/10 hover:bg-white/20 text-white font-extrabold text-xs px-5 py-2.5 rounded-xl shadow-sm transition border border-white/10 cursor-pointer"
                        >
                          一键揭晓答案
                        </button>
                      </div>

                      {showDictationAnswer && (
                        <div className="bg-slate-900 border border-dashed border-indigo-500/30 p-5 rounded-2xl w-full shadow-inner text-center space-y-2 animate-scale-up">
                          <span className="text-[10px] bg-indigo-505/20 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded-full font-bold">
                            听写答案揭晓 & 校对
                          </span>
                          <h3 className="text-3xl font-black font-title tracking-tight text-white select-all">
                            {activeIntensiveList[dictationIndex].word}
                          </h3>
                          <p className="text-xs text-slate-400 font-mono italic">
                            中文释义: {activeIntensiveList[dictationIndex].translation}
                          </p>
                          <div className="text-[10px] bg-slate-950/70 p-2 border border-white/5 rounded-xl text-left text-slate-300 space-y-1 mt-1">
                            <p><strong>短语:</strong> {activeIntensiveList[dictationIndex].phrase}</p>
                            <p><strong>例句:</strong> {activeIntensiveList[dictationIndex].sentence}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <p className="text-slate-400 text-xs">强化库为空，请先录入单词。</p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* MODULE 3: AI Input scanner & Autofill */}
        {activeTab === "scanner" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* COLUMN 1: AI Blackboard/Textbook Photo scanning */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-5">
              <div>
                <h2 className="text-lg font-black font-title text-slate-900 flex items-center gap-1.5">
                  <Smartphone className="h-5 w-5 text-emerald-600" />
                  黑板 / 课本书本照片识字
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  （首创后端直连 Gemini） 家长拍摄老师在课中书写的 blackboard 难词图，大模型将自动纠错补全释义并编写趣味 Emoji 闪卡。
                </p>
              </div>

              {scannerError && (
                <div className="p-4 bg-rose-50 border border-rose-150 rounded-2xl text-rose-950 text-xs">
                  <div className="flex gap-2">
                    <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-extrabold text-[11px]">相机识图服务反馈</h4>
                      <p className="text-[10px] leading-relaxed mt-1 text-rose-800">{scannerError}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Mock Preset uploads for demonstration */}
              <div className="p-3.5 bg-slate-50 rounded-2xl space-y-2.5 border border-slate-150">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-title block">
                  💡 一键模拟快速体验拍照 (免手写测试)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <button
                    onClick={() => simulateBlackboardScan("g5")}
                    className="p-2 border border-slate-200 hover:border-emerald-300 bg-white hover:bg-emerald-50 text-[10px] font-bold rounded-xl transition text-slate-600"
                  >
                    模拟: 5年级考试板书 🌧️
                  </button>
                  <button
                    onClick={() => simulateBlackboardScan("g6")}
                    className="p-2 border border-slate-200 hover:border-emerald-300 bg-white hover:bg-emerald-50 text-[10px] font-bold rounded-xl transition text-slate-600"
                  >
                    模拟: 6年级温馨卧室 🛏️
                  </button>
                  <button
                    onClick={() => simulateBlackboardScan("primary")}
                    className="p-2 border border-slate-200 hover:border-emerald-300 bg-white hover:bg-emerald-50 text-[10px] font-bold rounded-xl transition text-slate-600"
                  >
                    模拟: 课外蝴蝶探秘 🦋
                  </button>
                </div>
              </div>

              {/* Real Input Selector */}
              <div className="border-2 border-dashed border-slate-200 rounded-3xl p-5 hover:border-emerald-400 transition text-center space-y-3 relative">
                {scannerPreview ? (
                  <div className="space-y-3">
                    <img
                      src={scannerPreview}
                      alt="blackboard capture preview"
                      className="max-h-40 rounded-xl mx-auto border border-slate-200 object-cover shadow-sm bg-slate-900"
                    />
                    <div className="flex items-center justify-center space-x-2">
                      <button
                        onClick={() => {
                          setScannerFile(null);
                          setScannerPreview(null);
                        }}
                        className="text-[10px] font-bold text-red-500 hover:text-red-750"
                      >
                        清空配图
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="py-4">
                    <p className="text-xs text-slate-400">支持拖入/点击上传任意 blackboard 笔迹图文件</p>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoSelect}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    <button className="mt-2.5 bg-slate-900 text-white text-[10px] font-bold px-4 py-2 rounded-xl">
                      拍摄或选取照片
                    </button>
                  </div>
                )}
              </div>

              <button
                onClick={() => runPhotoScannerTranslate()}
                disabled={scannerLoading || !scannerPreview}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs py-3 rounded-2xl shadow-md transition disabled:bg-slate-200 disabled:text-slate-400 cursor-pointer disabled:cursor-not-allowed"
              >
                {scannerLoading ? "深度神经网络智能扫描中..." : "开始智能扫描拍照 ⚡"}
              </button>

              {/* Scanner Loading progress states */}
              {scannerLoading && (
                <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl space-y-3 text-center">
                  <div className="w-6 h-6 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto" />
                  <p className="text-[11px] font-semibold text-emerald-800">{activeScannerPromptHint}</p>
                </div>
              )}

              {/* Scanned result elements */}
              {scannerExtractedWords.length > 0 && (
                <div className="space-y-3.5 border-t border-slate-100 pt-4 max-h-96 overflow-y-auto pr-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800">
                      Gemini 大模型补充完毕的卡片预览:
                    </span>
                    <button
                      onClick={batchAddScannedToFlashcards}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-extrabold px-3 py-1.5 rounded-full shadow-sm"
                    >
                      批量加入本周强化 &rarr;
                    </button>
                  </div>

                  <div className="space-y-2">
                    {scannerExtractedWords.map((item, index) => (
                      <div key={`ext-${index}`} className="p-3 border border-slate-200 bg-slate-50/50 rounded-xl space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="font-extrabold text-emerald-700 font-title text-sm">{item.word}</span>
                          <span className="text-xs font-semibold text-slate-500">{item.translation}</span>
                        </div>
                        <p className="text-[10px] text-slate-600"><strong>短句 Emoji:</strong> {item.phrase} ({item.phraseTranslation})</p>
                        <p className="text-[10px] text-slate-400 font-mono italic"><strong>造句:</strong> {item.sentence} (译: {item.sentenceTranslation})</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* COLUMN 2: Manual input word & AI Autofill */}
            <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-5">
              <div>
                <h2 className="text-lg font-black font-title text-slate-900 flex items-center gap-1.5">
                  <Zap className="h-5 w-5 text-amber-500" />
                  单词手动录入 & AI 助手智能自动补齐
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  只需输入想考的英文单词，AI 将自动查字典、自动匹配适龄 Emojis 短语与例句，省却繁琐打字时间！
                </p>
              </div>

              {autofillError && (
                <div className="p-4 bg-amber-50 border border-amber-150 rounded-2xl text-amber-950 text-xs">
                  <div className="flex gap-2">
                    <AlertCircle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-extrabold text-[11px]">AI 智能补全诊断反馈</h4>
                      <p className="text-[10px] leading-relaxed mt-1 text-amber-800">{autofillError}</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-500">请输入英文原词</label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    value={autofillQuery}
                    onChange={(e) => setAutofillQuery(e.target.value)}
                    placeholder="例如: chocolate, elephant, pilot"
                    className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-400 focus:bg-white transition"
                  />
                  <button
                    onClick={runSingleWordAutofill}
                    disabled={autofillLoading || !autofillQuery.trim()}
                    className="bg-slate-900 border border-slate-800 hover:bg-slate-800 text-white font-extrabold text-xs px-4 rounded-2xl transition disabled:bg-slate-100 disabled:text-slate-400"
                  >
                    {autofillLoading ? "补充中..." : "AI智能自动补全 ⚡"}
                  </button>
                </div>
              </div>

              {/* Autofill Output preview & editor */}
              {autofillDraft && (
                <div className="border border-white/10 p-5 rounded-2xl bg-white/5 backdrop-blur-md space-y-4 animate-scale-up">
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider font-title">
                      AI 翻译卡片草稿
                    </span>
                    <button
                      onClick={() => setAutofillDraft(null)}
                      className="text-xs text-slate-400 hover:text-slate-200 cursor-pointer"
                    >
                      放弃清除
                    </button>
                  </div>

                  <div className="space-y-3.5">
                    {/* Input field editable previews */}
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] font-bold text-slate-400">单词拼写</label>
                        <input
                          type="text"
                          value={autofillDraft.word}
                          onChange={(e) => setAutofillDraft({ ...autofillDraft, word: e.target.value })}
                          className="w-full bg-slate-900 border border-white/10 text-white rounded-lg p-2 text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-bold text-slate-400">中文描述</label>
                        <input
                          type="text"
                          value={autofillDraft.translation}
                          onChange={(e) => setAutofillDraft({ ...autofillDraft, translation: e.target.value })}
                          className="w-full bg-slate-900 border border-white/10 text-white rounded-lg p-2 text-xs"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-400">Emoji 原型短语</label>
                      <input
                        type="text"
                        value={autofillDraft.phrase}
                        onChange={(e) => setAutofillDraft({ ...autofillDraft, phrase: e.target.value })}
                        className="w-full bg-slate-900 border border-white/10 text-white rounded-lg p-2 text-xs"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-400">短语中文对照</label>
                      <input
                        type="text"
                        value={autofillDraft.phraseTranslation}
                        onChange={(e) => setAutofillDraft({ ...autofillDraft, phraseTranslation: e.target.value })}
                        className="w-full bg-slate-900 border border-white/10 text-white rounded-lg p-2 text-xs"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-400">简单标准例句</label>
                      <textarea
                        value={autofillDraft.sentence}
                        onChange={(e) => setAutofillDraft({ ...autofillDraft, sentence: e.target.value })}
                        rows={2}
                        className="w-full bg-slate-900 border border-white/10 text-white rounded-lg p-2 text-xs"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-bold text-slate-400">例句译文</label>
                      <input
                        type="text"
                        value={autofillDraft.sentenceTranslation}
                        onChange={(e) => setAutofillDraft({ ...autofillDraft, sentenceTranslation: e.target.value })}
                        className="w-full bg-slate-900 border border-white/10 text-white rounded-lg p-2 text-xs"
                      />
                    </div>
                  </div>

                  <button
                    onClick={saveAutofillDraftToFlashcards}
                    className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs py-3 rounded-2xl shadow-md transition cursor-pointer border border-white/10"
                  >
                    保存闪卡以开启7天循环！🎯
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* MODULE 4: Stats and Exporter */}
        {activeTab === "stats" && (
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 space-y-6 shadow-2xl relative animate-fade-in">
            
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-white/5 pb-4">
              <div>
                <h2 className="text-xl font-extrabold text-white font-title">
                  艾宾浩斯学习报告仪表盘 (Progress Summary)
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  词汇记忆曲线周期步长透明化
                </p>
              </div>

              {/* Offline html exporter clicker - MODULE 4 */}
              <button
                onClick={triggerStandaloneHtmlExport}
                className="bg-indigo-600 hover:bg-slate-900 border border-white/15 text-white bg-gradient-to-r from-indigo-600 to-emerald-600 font-extrabold text-xs px-5 py-3 rounded-2xl shadow-md transition flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
              >
                <Download className="h-4 w-4" />
                导出离线自立运行版 HTML 📦
              </button>
            </div>

            {/* Layout grids */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              
              <div className="p-4 bg-white/5 border border-white/10 rounded-2xl space-y-1">
                <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider font-title">
                  55节课旧词总进度
                </span>
                <div className="flex items-baseline space-x-1.5">
                  <span className="text-3xl font-black text-white font-title">
                    {Math.round(
                      (localState.ebbinghausItems.filter((x) => x.type === "lesson" && x.step > 0).length / 55) * 100
                    )}
                    %
                  </span>
                  <span className="text-xs text-slate-400 font-mono">
                    ({localState.ebbinghausItems.filter((x) => x.type === "lesson" && x.step > 0).length}/55)
                  </span>
                </div>
                {/* Micro Progress slider */}
                <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden mt-2">
                  <div
                    className="bg-emerald-500 h-full rounded-full transition-all duration-350"
                    style={{
                      width: `${
                        (localState.ebbinghausItems.filter((x) => x.type === "lesson" && x.step > 0).length / 55) * 100
                      }%`
                    }}
                  />
                </div>
              </div>

              <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider font-title">
                  本周强化训练中闪卡
                </span>
                <span className="text-3xl font-black text-indigo-300 font-title">
                  {localState.intensiveCards.filter((c) => !c.isArchived).length} 张
                </span>
                <p className="text-[10px] text-slate-400 mt-1 font-medium">连续7天卡片温故归档</p>
              </div>

              <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider font-title">
                  今日待温故项 (Due today)
                </span>
                <span className="text-3xl font-black text-amber-450 font-title animate-pulse">
                  {localState.ebbinghausItems.filter((x) => x.step > 0 && x.nextReviewDate === today).length} 组
                </span>
                <p className="text-[10px] text-amber-200/50 mt-1 font-medium">
                  包含课节词组及外部难词
                </p>
              </div>

              <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider font-title">
                  已完全攻克词组
                </span>
                <span className="text-3xl font-black text-emerald-400 font-title">
                  {localState.ebbinghausItems.filter((x) => x.step === 7).length} 组
                </span>
                <p className="text-[10px] text-emerald-200/50 mt-1 font-medium">顺利通关极记忆存储</p>
              </div>
            </div>

            {/* Table roster trackers */}
            <div className="space-y-3.5">
              <h3 className="text-sm font-extrabold text-indigo-300 font-title flex items-center gap-1.5 uppercase tracking-wider">
                <Layers className="h-4.5 w-4.5 text-indigo-400" />
                正在艾宾浩斯滚动循环周期的项目 (Ebbinghaus Tracking)
              </h3>

              <div className="border border-white/10 rounded-2xl overflow-hidden bg-slate-900/40 backdrop-blur-md shadow-2xl overflow-x-auto text-xs">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-white/5 text-slate-300 font-bold uppercase tracking-wider text-[10px] border-b border-white/10">
                      <th className="p-3.5 pl-5">项目名称 / 内容</th>
                      <th className="p-3.5">类型</th>
                      <th className="p-3.5">记忆步长进度</th>
                      <th className="p-3.5">上次温故</th>
                      <th className="p-3.5">预计下次温故时间</th>
                      <th className="p-3.5">行动温故</th>
                    </tr>
                  </thead>
                  <tbody>
                    {localState.ebbinghausItems.filter((x) => x.step > 0).length > 0 ? (
                      localState.ebbinghausItems
                        .filter((x) => x.step > 0)
                        .map((item) => {
                          const isDue = item.nextReviewDate === today;
                          const isMastered = item.step === 7;

                          return (
                            <tr
                              key={item.id}
                              className="border-b border-white/5 hover:bg-white/5 text-slate-300 transition"
                            >
                              <td className="p-3.5 pl-5 font-bold text-white font-title">
                                {item.title}
                              </td>
                              <td className="p-3.5">
                                <span
                                  className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                                    item.type === "lesson"
                                      ? "bg-white/10 text-slate-300"
                                      : "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
                                  }`}
                                >
                                  {item.type === "lesson" ? "课节词组" : "外部录入"}
                                </span>
                              </td>
                              <td className="p-3.5">
                                {isMastered ? (
                                  <span className="text-emerald-400 font-bold font-title">
                                    终身记忆已巩固 🏆
                                  </span>
                                ) : (
                                  <span className="font-semibold text-slate-205">
                                    步长 {item.step} / 6
                                  </span>
                                )}
                              </td>
                              <td className="p-3.5 text-slate-400">{item.lastReviewDate || "无"}</td>
                              <td className="p-3.5 font-mono text-slate-200 font-semibold">
                                {isMastered ? "终结" : item.nextReviewDate}
                              </td>
                              <td className="p-3.5">
                                {isDue ? (
                                  <button
                                    onClick={() => {
                                      if (item.type === "lesson") {
                                        const originalLesson = staticLessons.find((l) => l.lessonId === item.id);
                                        if (originalLesson) setSelectedLesson(originalLesson);
                                      } else {
                                        confirmCustomWordEbbinghausReview(item.id);
                                      }
                                    }}
                                    className="bg-amber-500 hover:bg-amber-600 text-white text-[10px] font-extrabold px-3 py-1 rounded-full shadow-sm animate-pulse cursor-pointer"
                                  >
                                    今日到期复习 🔥
                                  </button>
                                ) : isMastered ? (
                                  <span className="text-emerald-400 font-extrabold">&check; 圆满过关</span>
                                ) : (
                                  <span className="text-slate-400 text-[10px]">时间未到</span>
                                )}
                              </td>
                            </tr>
                          );
                        })
                    ) : (
                      <tr>
                        <td colSpan={6} className="p-8 text-center text-slate-450 bg-white/5 font-medium">
                          当前 Ebbinghaus 循环池无任何记录。请回到第一模块任意选择一节课、或第三模块手动录词，即刻开启艾氏记忆引擎调度！
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* FIXED BOTTOM NAVIGATION MENU BAR - 4 MODULES (USER REQUESTED CEILING) */}
      <nav className="fixed bottom-0 inset-x-0 bg-slate-950/80 backdrop-blur-xl border-t border-white/10 py-3.5 shadow-[0_-15px_40px_rgba(0,0,0,0.6)] z-40">
        <div className="max-w-md mx-auto px-6 flex justify-between items-center">
          <button
            onClick={() => setActiveTab("lessons")}
            className={`flex flex-col items-center select-none cursor-pointer transition-all duration-200 hover:scale-105 ${
              activeTab === "lessons" ? "text-indigo-300 font-black drop-shadow-[0_0_8px_rgba(129,140,248,0.5)]" : "text-slate-400 hover:text-white"
            }`}
          >
            <BookOpen className="h-5.5 w-5.5" strokeWidth={activeTab === "lessons" ? 2.5 : 2} />
            <span className="text-[10px] font-bold mt-1 tracking-tight">1.课内旧课</span>
          </button>
 
          <button
            onClick={() => setActiveTab("intensive")}
            className={`flex flex-col items-center select-none cursor-pointer transition-all duration-200 hover:scale-105 ${
              activeTab === "intensive" ? "text-indigo-300 font-black drop-shadow-[0_0_8px_rgba(129,140,248,0.5)]" : "text-slate-400 hover:text-white"
            }`}
          >
            <Layers className="h-5.5 w-5.5" strokeWidth={activeTab === "intensive" ? 2.5 : 2} />
            <span className="text-[10px] font-bold mt-1 tracking-tight">2.本周强化</span>
          </button>
 
          <button
            onClick={() => setActiveTab("scanner")}
            className={`flex flex-col items-center select-none cursor-pointer transition-all duration-200 hover:scale-105 ${
              activeTab === "scanner" ? "text-indigo-300 font-black drop-shadow-[0_0_8px_rgba(129,140,248,0.5)]" : "text-slate-400 hover:text-white"
            }`}
          >
            <Plus className="h-5.5 w-5.5" strokeWidth={activeTab === "scanner" ? 2.5 : 2} />
            <span className="text-[10px] font-bold mt-1 tracking-tight">3.AI 录入</span>
          </button>
 
          <button
            onClick={() => setActiveTab("stats")}
            className={`flex flex-col items-center select-none cursor-pointer transition-all duration-200 hover:scale-105 ${
              activeTab === "stats" ? "text-indigo-300 font-black drop-shadow-[0_0_8px_rgba(129,140,248,0.5)]" : "text-slate-400 hover:text-white"
            }`}
          >
            <Award className="h-5.5 w-5.5" strokeWidth={activeTab === "stats" ? 2.5 : 2} />
            <span className="text-[10px] font-bold mt-1 tracking-tight">4.学习报告</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
