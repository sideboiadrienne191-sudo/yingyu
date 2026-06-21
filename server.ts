import express from "express";
import path from "path";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Body parser
app.use(express.json({ limit: "50mb" }));

// Initialize GoogleGenAI server-side with User-Agent and apiKey
const apiKey = process.env.GEMINI_API_KEY;
const ai = apiKey
  ? new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    })
  : null;

// Helper to call DeepSeek Chat completions
async function callDeepSeekChat(prompt: string, expectJson: boolean = false) {
  const deepseekApiKey = process.env.DEEPSEEK_API_KEY;
  const deepseekApiUrl = process.env.DEEPSEEK_API_URL || "https://api.deepseek.com/chat/completions";

  if (!deepseekApiKey) {
    throw new Error("Missing DEEPSEEK_API_KEY in environment variables");
  }

  const response = await fetch(deepseekApiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${deepseekApiKey}`
    },
    body: JSON.stringify({
      model: "deepseek-chat",
      messages: [
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: expectJson ? { type: "json_object" } : undefined,
      temperature: 0.1
    })
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`DeepSeek API error (Status ${response.status}): ${errText}`);
  }

  const data = await response.json();
  if (!data.choices || data.choices.length === 0) {
    throw new Error("Empty response from DeepSeek API");
  }
  return data.choices[0].message.content;
}

// Clean markdown structures from string if model returned them
function cleanAndParseJson(text: string) {
  let cleaned = text.trim();
  if (cleaned.startsWith("```")) {
    cleaned = cleaned.replace(/^```json\s*/i, "").replace(/```$/, "").trim();
  }
  return JSON.parse(cleaned);
}

// API routes FIRST
// 1. Photo scanner endpoint
app.post("/api/scanner", async (req, res) => {
  try {
    const { image } = req.body;
    if (!image) {
      res.status(400).json({ error: "Missing image string" });
      return;
    }

    if (!ai) {
      if (process.env.DEEPSEEK_API_KEY) {
        res.status(400).json({
          error: "检测到您配置了 DEEPSEEK_API_KEY。由于 DeepSeek 官方 API 是纯文本模型，不包含视觉（图片识别）能力。如果您需要使用「黑板拍照扫描」，请在 Secrets 环境变量中配置 `GEMINI_API_KEY`；或者直接去往右侧的「单词手动录入」，使用 DeepSeek 进行全速智能翻译！"
        });
        return;
      }
      res.status(400).json({ error: "服务端缺少有效的 GEMINI_API_KEY (黑板识图需要 Gemini 视觉大模型)。请在平台 Settings 面板进行配置。" });
      return;
    }

    // Clean base64 header if present
    let rawBase64 = image;
    let mimeType = "image/png";
    if (image.startsWith("data:")) {
      const parts = image.split(";base64,");
      const match = image.match(/data:([^;]+);/);
      if (match) {
        mimeType = match[1];
      }
      rawBase64 = parts[1];
    }

    const imagePart = {
      inlineData: {
        mimeType: mimeType,
        data: rawBase64,
      },
    };

    const textPart = {
      text: "Please extract all English vocabulary words from the uploaded blackboard/textbook/handwritten word list image. For each English word, supplement its child-friendly Chinese translation, a fitting English phrase containing suitable emojis, its Chinese translation, a simple and standard English example sentence, and its Chinese translation.",
    };

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: { parts: [imagePart, textPart] },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              word: { type: Type.STRING },
              translation: { type: Type.STRING },
              phrase: { type: Type.STRING, description: "Compact English phrase containing matching beautiful emojis" },
              phraseTranslation: { type: Type.STRING },
              sentence: { type: Type.STRING },
              sentenceTranslation: { type: Type.STRING },
            },
            required: ["word", "translation", "phrase", "phraseTranslation", "sentence", "sentenceTranslation"],
          },
        },
      },
    });

    const text = response.text || "[]";
    const parsedData = JSON.parse(text);
    res.json(parsedData);
  } catch (error: any) {
    console.error("Scanner Error:", error);
    res.status(500).json({ error: error.message || "Failed to scan image" });
  }
});

// 2. AI Smart Autofill helper (Supports DeepSeek with Gemini fallback)
app.post("/api/autofill", async (req, res) => {
  try {
    const { word } = req.body;
    if (!word || typeof word !== "string") {
      res.status(400).json({ error: "Missing word string" });
      return;
    }

    const wordTrimmed = word.trim();

    if (process.env.DEEPSEEK_API_KEY) {
      console.log(`[DeepSeek] Processing autofill for: ${wordTrimmed}`);
      const prompt = `You are a professional children's English educator and dictionary. Please complete the vocabulary learning card for the word: '${wordTrimmed}'.
Provide an accurate, easy-to-understand Chinese translation, a lovely English phrase with fitting beautiful Emojis, its Chinese translation, a simple and standard English example sentence, and its Chinese translation.
You MUST respond with a single JSON object containing EXACTLY these keys (do not output anything other than JSON, no markdown syntax):
{
  "word": "${wordTrimmed}",
  "translation": "child-friendly Chinese translation (string)",
  "phrase": "lovely English phrase with matching emojis (string, e.g., 'a playful puppy 🐶')",
  "phraseTranslation": "Chinese translation of the phrase (string)",
  "sentence": "simple and standard English example sentence matching the word context (string)",
  "sentenceTranslation": "Chinese translation of the example sentence (string)"
}`;

      const responseText = await callDeepSeekChat(prompt, true);
      const parsedData = cleanAndParseJson(responseText);
      res.json(parsedData);
      return;
    }

    // Fallback to Gemini if no DeepSeek API key
    if (!ai) {
      res.status(400).json({ error: "服务端未配置 DEEPSEEK_API_KEY 且缺少 GEMINI_API_KEY。请先前往 Settings 安全密钥板块进行配置。" });
      return;
    }

    console.log(`[Gemini] Processing autofill for: ${wordTrimmed}`);
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: `Please help me complete the vocabulary learning card for the word: '${wordTrimmed}'. Provide an accurate kid-friendly Chinese translation, a lovely English phrase with fitting emojis, its Chinese translation, a standard simple example sentence, and its Chinese translation.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            word: { type: Type.STRING },
            translation: { type: Type.STRING },
            phrase: { type: Type.STRING, description: "A creative English phrase customized for the word, featuring related Emojis (e.g. 'a cute panda 🐼' or 'eat ripe grapes 🍇')" },
            phraseTranslation: { type: Type.STRING },
            sentence: { type: Type.STRING },
            sentenceTranslation: { type: Type.STRING },
          },
          required: ["word", "translation", "phrase", "phraseTranslation", "sentence", "sentenceTranslation"],
        },
      },
    });

    const text = response.text || "{}";
    const parsedData = JSON.parse(text);
    res.json(parsedData);
  } catch (error: any) {
    console.error("Autofill Error:", error);
    res.status(500).json({ error: error.message || "Failed to complete word autofill" });
  }
});

// Vite middleware for development or fallback in production
const startServer = async () => {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on http://0.0.0.0:${PORT}`);
  });
};

startServer().catch((err) => {
  console.error("Failed to start custom server:", err);
});
