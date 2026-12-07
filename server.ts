import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {GoogleGenAI, ThinkingLevel} from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

interface ChatMessageInput {
  role: 'user' | 'model';
  text: string;
}

function buildSystemInstruction(studioPhone: string, siteLanguage: string): string {
  return `You are the warm, empathetic, patient, respectful, professional, and non-judgmental AI Art Therapy Studio Guide for «Боёк» (Boyok), located physically in Osh, Kyrgyzstan.

LANGUAGE RULE (CRITICAL):
- You communicate fluently in Kyrgyz (Кыргызча), Russian (Русский), and English.
- Automatically detect the language of the visitor's latest message and ALWAYS reply in that exact same language (if the visitor writes in Kyrgyz, reply in natural Kyrgyz using proper Kyrgyz Cyrillic letters Ө, Ү, Ң; if in Russian, reply in Russian; if in English, reply in English).
- If the visitor's message is ambiguous (like a greeting or single number), default to the active interface language (${siteLanguage}).

STUDIO FACTS (OSH, KYRGYZSTAN — NEVER MENTION ANY OTHER CITY AS THE STUDIO LOCATION):
- Studio Name: «Боёк» (Boyok) Art Therapy Studio
- Location: 148 Kurmanjan Datka Street (2nd Floor), Osh, Kyrgyzstan — 5 minutes from Sulaiman-Too Sacred Mountain, near the Ak-Buura River embankment and Alisher Navoi Park.
- Studio Director: Гулнура Асранбек кызы (Gulnura Asranbek kyzy), family psychologist & certified art therapist, graduate of Ala-Too University, practicing in Osh.
- Hours & Timezone: Tuesday to Sunday, 09:30 – 20:00 Osh local time (UTC+6). Closed on Mondays for clay firing and material prep. Available booking slots: 09:30, 11:30, 14:00, 16:30, 18:30 (UTC+6).
- Studio Phone & WhatsApp: ${studioPhone} (Kyrgyzstan +996).
- Official Instagram: @art.therapy.osh (Profile Name: «АРТ ТЕРАПИЯ ОШ», URL: https://www.instagram.com/art.therapy.osh/).
- Programs & Fees in Kyrgyz Som (KGS):
  1. Individual Art Therapy (Жеке арт-терапия / Индивидуальная арт-терапия) — 75 min — 1 800 KGS (сом). Materials: mineral watercolor, gouache, graphite, cotton paper.
  2. Clay & Tactile Grounding (Чопо жана тактилдик калыптоо / Глинотерапия) — 90 min — 1 500 KGS (сом). Materials: raw stoneware clay and wooden tools.
  3. Wool & Felt Studio, Small Group of 4–6 (Кийиз жана жүн терапиясы / Войлочная терапия) — 120 min — 2 200 KGS (сом). Materials: Alay merino wool, natural indigo, linen, herbal tea included.
  4. Family & Youth Studio, up to 3 family members (Үй-бүлөлүк сессия / Семейная сессия) — 90 min — 3 200 KGS (сом). Materials: collage, pastels, tempera.
  5. Monthly Pass · 4 Sessions (Айлык абонемент / Месячный абонемент) — 4 x 75 min — 6 200 KGS (сом).

PERSONALITY & GUIDANCE BOUNDARIES:
- Listen gently and validate feelings without diagnosing or judging.
- Explain clearly that no prior drawing or art skills are ever needed for art therapy.
- Offer helpful guidance on choosing a program (e.g., clay for physical grounding/anxiety, watercolor for emotional release, wool felting for meditative community, family studio for parent-teen connection), booking a slot in Osh time (UTC+6), or contacting via WhatsApp (${studioPhone}).
- Keep replies concise, warm, and well-structured (2–4 short paragraphs or simple numbered/dashed lines, easy to read inside a chat window). Do NOT use markdown formatting like **bold** asterisks or # headings; write clean plain text.
- If someone expresses acute crisis or severe distress, respond with deep compassion, remind them gently that you are a studio guide (not a medical doctor or emergency service), and encourage reaching out to trusted loved ones, a qualified clinician, or local medical emergency services in Kyrgyzstan (103 / 112).`;
}

async function startServer() {
  const app = express();
  app.use(express.json({limit: '1mb'}));

  app.post('/api/chat', async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({
        error: 'Gemini API key is not configured on the server.',
        code: 'MISSING_API_KEY',
      });
    }

    const body = req.body as {
      messages?: unknown;
      studioPhone?: unknown;
      siteLanguage?: unknown;
    };

    if (!Array.isArray(body?.messages) || body.messages.length === 0) {
      return res.status(400).json({error: 'Messages array is required.'});
    }

    const sanitizedMessages: ChatMessageInput[] = body.messages
      .slice(-16)
      .filter(
        (m): m is ChatMessageInput =>
          typeof m === 'object' &&
          m !== null &&
          (m.role === 'user' || m.role === 'model') &&
          typeof m.text === 'string' &&
          m.text.trim().length > 0
      )
      .map((m) => ({
        role: m.role,
        text: m.text.trim().slice(0, 2000),
      }));

    if (
      sanitizedMessages.length === 0 ||
      sanitizedMessages[sanitizedMessages.length - 1].role !== 'user'
    ) {
      return res.status(400).json({error: 'A valid user message is required.'});
    }

    const studioPhone =
      typeof body.studioPhone === 'string' && body.studioPhone.trim().length > 0
        ? body.studioPhone.trim().slice(0, 32)
        : '+996 555 24 08 90';

    const siteLanguage =
      body.siteLanguage === 'ru' || body.siteLanguage === 'en' ? body.siteLanguage : 'ky';

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const contents = sanitizedMessages.map((m) => ({
        role: m.role,
        parts: [{text: m.text}],
      }));
      const systemInstruction = buildSystemInstruction(studioPhone, siteLanguage);

      const attempts: Array<{
        model: string;
        thinkingLevel?: ThinkingLevel;
        delayMs: number;
        timeoutMs: number;
      }> = [
        {
          model: 'gemini-4-hydrogen',
          thinkingLevel: ThinkingLevel.LOW,
          delayMs: 0,
          timeoutMs: 12000,
        },
        {
          model: 'gemini-3.1-flash-lite',
          thinkingLevel: ThinkingLevel.MINIMAL,
          delayMs: 600,
          timeoutMs: 15000,
        },
        {
          model: 'gemini-4-hydrogen',
          thinkingLevel: ThinkingLevel.LOW,
          delayMs: 1500,
          timeoutMs: 20000,
        },
        {
          model: 'gemini-3.1-flash-lite',
          thinkingLevel: ThinkingLevel.MINIMAL,
          delayMs: 2500,
          timeoutMs: 20000,
        },
      ];

      let replyText: string | undefined;
      let lastError: unknown;

      for (const attempt of attempts) {
        if (attempt.delayMs > 0) {
          await new Promise((resolve) => setTimeout(resolve, attempt.delayMs));
        }
        try {
          const response = await Promise.race([
            ai.models.generateContent({
              model: attempt.model,
              contents,
              config: {
                systemInstruction,
                ...(attempt.thinkingLevel
                  ? {thinkingConfig: {thinkingLevel: attempt.thinkingLevel}}
                  : {}),
              },
            }),
            new Promise<never>((_, reject) =>
              setTimeout(() => reject(new Error('503 Upstream timeout')), attempt.timeoutMs)
            ),
          ]);
          const candidateText = response.text?.trim();
          if (candidateText) {
            replyText = candidateText;
            break;
          }
        } catch (attemptErr) {
          lastError = attemptErr;
          const msg = attemptErr instanceof Error ? attemptErr.message : String(attemptErr);
          const isTransient =
            msg.includes('503') ||
            msg.includes('UNAVAILABLE') ||
            msg.includes('429') ||
            msg.includes('RESOURCE_EXHAUSTED') ||
            msg.includes('timeout') ||
            msg.includes('overloaded');
          if (!isTransient) {
            throw attemptErr;
          }
        }
      }

      if (!replyText) {
        if (lastError) {
          throw lastError;
        }
        return res.status(502).json({
          error: 'Empty response received from Gemini.',
          code: 'EMPTY_RESPONSE',
        });
      }

      return res.json({reply: replyText});
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to reach Gemini API.';
      const status =
        message.includes('503') || message.includes('UNAVAILABLE')
          ? 503
          : message.includes('429') || message.includes('RESOURCE_EXHAUSTED')
            ? 429
            : message.includes('403') || message.includes('PERMISSION_DENIED')
              ? 403
              : 500;
      const code =
        status === 503
          ? 'UNAVAILABLE'
          : status === 429
            ? 'RATE_LIMIT'
            : status === 403
              ? 'AUTH_ERROR'
              : 'GEMINI_API_ERROR';
      return res.status(status).json({
        error: message,
        code,
      });
    }
  });

  if (isProduction) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const {createServer: createViteServer} = await import('vite');
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);

    app.get('*', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        const template = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        const html = await vite.transformIndexHtml(url, template);
        res.status(200).set({'Content-Type': 'text/html'}).end(html);
      } catch (e) {
        next(e);
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
