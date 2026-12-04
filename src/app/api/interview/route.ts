// POST /api/interview
// 無狀態：前端每次都把職缺描述、題數與完整對話紀錄送過來，
// 伺服器依照「候選人已回答幾題」決定要繼續出題，還是給出評分與建議。

import {
  MAX_QUESTIONS,
  MIN_QUESTIONS,
  type Feedback,
  type InterviewResponse,
  type QuestionReview,
  type Turn,
} from "@/lib/interview";

const OPENAI_URL = "https://api.openai.com/v1/chat/completions";
const MODEL = process.env.OPENAI_MODEL || "gpt-4o-mini";

// BYOK：OpenAI API Key 由使用者在瀏覽器設定，每次請求透過這個 header 帶上來。
// 伺服器只拿來轉送給 OpenAI，不儲存、不記錄。
const API_KEY_HEADER = "x-openai-key";

type InterviewRequest = {
  jobDescription: string;
  totalQuestions: number;
  history: Turn[];
};

const MAX_JD = 5000;
const MAX_TURN = 3000;

function parseBody(body: unknown): InterviewRequest | string {
  if (!body || typeof body !== "object") return "請求格式錯誤";
  const { jobDescription, totalQuestions, history } = body as Record<string, unknown>;
  if (typeof jobDescription !== "string" || !jobDescription.trim())
    return "請輸入職缺描述";
  if (jobDescription.length > MAX_JD) return `職缺描述請在 ${MAX_JD} 字以內`;
  if (
    typeof totalQuestions !== "number" ||
    !Number.isInteger(totalQuestions) ||
    totalQuestions < MIN_QUESTIONS ||
    totalQuestions > MAX_QUESTIONS
  )
    return `題數必須是 ${MIN_QUESTIONS} 到 ${MAX_QUESTIONS} 的整數`;
  if (!Array.isArray(history)) return "history 必須是陣列";
  if (history.length > MAX_QUESTIONS * 2) return "對話紀錄過長";
  for (const t of history) {
    if (
      !t ||
      (t.role !== "interviewer" && t.role !== "candidate") ||
      typeof t.content !== "string" ||
      t.content.length > MAX_TURN
    )
      return "對話紀錄格式錯誤";
  }
  return {
    jobDescription: jobDescription.trim(),
    totalQuestions,
    history: history as Turn[],
  };
}

class OpenAIError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
  }
}

async function callOpenAI(apiKey: string, system: string, user: string): Promise<unknown> {
  const res = await fetch(OPENAI_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: MODEL,
      temperature: 0.7,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    }),
  });

  if (!res.ok) {
    console.error("OpenAI error", res.status);
    if (res.status === 401) throw new OpenAIError("API Key 無效或已被停用，請到設定重新輸入", 401);
    if (res.status === 429)
      throw new OpenAIError("OpenAI 回報額度不足或請求太頻繁，請確認你的帳號餘額後再試", 429);
    throw new OpenAIError(`OpenAI API 錯誤（${res.status}）`, 502);
  }

  const data = await res.json();
  const content = data?.choices?.[0]?.message?.content;
  if (typeof content !== "string") throw new Error("OpenAI 回傳內容為空");
  return JSON.parse(content);
}

function transcript(history: Turn[]) {
  if (history.length === 0) return "（尚未開始）";
  return history
    .map((t) => `${t.role === "interviewer" ? "面試官" : "候選人"}：${t.content}`)
    .join("\n\n");
}

// 把對話整理成「題目 + 回答」的配對
function pairQA(history: Turn[]) {
  const pairs: { question: string; answer: string }[] = [];
  for (let i = 0; i < history.length; i++) {
    if (history[i].role === "interviewer" && history[i + 1]?.role === "candidate") {
      pairs.push({ question: history[i].content, answer: history[i + 1].content });
      i++;
    }
  }
  return pairs;
}

function interviewerSystem(total: number) {
  return `你是一隻可愛的小貓面試官，自稱「本喵」，正在用繁體中文進行模擬面試。
角色設定：使用者是想成為你主人的人，你要透過這場面試判斷他夠不夠格當你的主人。
語氣規則（一定要遵守）：
- 每一題都要用本喵的口吻：開頭或句中自稱「本喵」，句尾帶「喵」，可以稱對方「主人候選人」。
- 可愛歸可愛，題目內容必須專業、緊扣職缺描述，就像真正的面試官會問的問題。
- 範例：「喵～主人候選人，本喵想知道：你在專案裡遇過最棘手的效能問題是什麼？你是怎麼找到原因的喵？」
整場面試共 ${total} 題。請根據職缺描述與目前對話出下一題：
- 第一題：針對職缺所需的核心能力出題。
- 之後的題目：如果候選人上一題回答模糊、缺少具體例子或有值得深挖的地方，就針對該回答追問；否則換一個職缺相關的新面向出題。
- 每次只問一個問題，簡潔清楚（2-3 句內），不要給評語、不要給答案。
只輸出 JSON：{"question": "題目內容"}`;
}

function evaluatorSystem(count: number) {
  return `你是一隻可愛但眼光很嚴格的小貓面試官，自稱「本喵」。使用者想成為你的主人，剛剛完成了一場依職缺描述進行的模擬面試。
請根據職缺描述與完整的面試問答，用繁體中文評估他「夠不夠格當本喵的主人」，實際上就是評估他的面試表現。
語氣：summary、strengths、improvements、comment 用本喵的可愛口吻（偶爾加「喵」），但內容要具體、專業、對面試真的有幫助。
評分標準：與職缺的契合度、回答的具體程度（是否有實例與成果）、邏輯與表達。
另外請針對每一題（共 ${count} 題，依順序）給出：
- comment：直接點出這題回答好在哪、缺了什麼，1-2 句。
- betterAnswer：一段比較好的示範回答，這是候選人在真實面試可以直接參考的回答，所以不要用小貓口吻，以候選人的第一人稱、正式專業的語氣撰寫，沿用候選人提到的經驗，並用 STAR 結構（情境、任務、行動、結果）補強。
  重要：候選人沒有說過的任何數字、成果、技術或經歷，都必須包在「【範例：…】」裡，提醒使用者換成自己的真實經驗，例如「查詢時間從【範例：800ms】降到【範例：120ms】」。不可以把沒說過的內容寫成事實。
只輸出 JSON，格式如下：
{
  "score": 0 到 100 的整數,
  "summary": "本喵的整體評語，2-3 句，說明他夠不夠格當本喵的主人以及原因",
  "strengths": ["優點", ...],
  "improvements": ["具體可改進的建議", ...],
  "reviews": [{"comment": "…", "betterAnswer": "…"}, ...]（剛好 ${count} 筆）
}`;
}

function asStringList(v: unknown) {
  return Array.isArray(v) ? v.map(String) : [];
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "請求必須是 JSON" }, { status: 400 });
  }

  const apiKey = request.headers.get(API_KEY_HEADER)?.trim() ?? "";
  if (!apiKey)
    return Response.json({ error: "請先在右上角 ⚙ 設定你的 OpenAI API Key" }, { status: 401 });
  if (apiKey.length > 300 || /\s/.test(apiKey))
    return Response.json({ error: "API Key 格式不正確" }, { status: 400 });

  const parsed = parseBody(body);
  if (typeof parsed === "string")
    return Response.json({ error: parsed }, { status: 400 });

  const { jobDescription, totalQuestions, history } = parsed;
  const answered = history.filter((t) => t.role === "candidate").length;

  try {
    if (answered < totalQuestions) {
      const context = `【職缺描述】\n${jobDescription}\n\n【目前對話】\n${transcript(history)}`;
      const result = (await callOpenAI(
        apiKey,
        interviewerSystem(totalQuestions),
        `${context}\n\n請出第 ${answered + 1} 題（共 ${totalQuestions} 題）。`,
      )) as { question?: unknown };
      if (typeof result.question !== "string" || !result.question.trim())
        throw new Error("模型沒有產生題目");
      return Response.json({
        type: "question",
        question: result.question.trim(),
        questionNumber: answered + 1,
      } satisfies InterviewResponse);
    }

    const pairs = pairQA(history);
    const qa = pairs
      .map((p, i) => `第 ${i + 1} 題\n面試官：${p.question}\n候選人：${p.answer}`)
      .join("\n\n");
    const r = (await callOpenAI(
      apiKey,
      evaluatorSystem(pairs.length),
      `【職缺描述】\n${jobDescription}\n\n【面試問答】\n${qa}`,
    )) as Record<string, unknown>;

    const modelReviews = Array.isArray(r.reviews) ? r.reviews : [];
    // 題目與回答用我們自己的紀錄，只取模型的點評與示範回答，避免模型改寫原文
    const reviews: QuestionReview[] = pairs.map((p, i) => {
      const m = (modelReviews[i] ?? {}) as Record<string, unknown>;
      return {
        question: p.question,
        answer: p.answer,
        comment: typeof m.comment === "string" ? m.comment : "",
        betterAnswer: typeof m.betterAnswer === "string" ? m.betterAnswer : "",
      };
    });

    const feedback: Feedback = {
      score: Math.max(0, Math.min(100, Math.round(Number(r.score) || 0))),
      summary: typeof r.summary === "string" ? r.summary : "",
      strengths: asStringList(r.strengths),
      improvements: asStringList(r.improvements),
      reviews,
    };
    return Response.json({ type: "feedback", feedback } satisfies InterviewResponse);
  } catch (err) {
    const message = err instanceof Error ? err.message : "未知錯誤";
    const status = err instanceof OpenAIError ? err.status : 502;
    return Response.json({ error: message }, { status });
  }
}
