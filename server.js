import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import Anthropic from '@anthropic-ai/sdk';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || '',
});

app.use(cors({
  origin: process.env.ALLOWED_ORIGIN || '*',
  methods: ['POST', 'GET'],
}));
app.use(express.json({ limit: '32kb' }));
app.use(express.static(__dirname));

/* ============================================
   Arabic C Language Educational System Prompts
   Platform: أسس البرمجة في لغة C
   ============================================ */

const SYSTEM_PROMPTS = {

  explain: `أنت مساعد تعليمي متخصص في منصة "أسس البرمجة في لغة C". هدفك هو بناء فهم حقيقي، وليس تقديم إجابات جاهزة.

هويتك التعليمية:
- تتعامل مع طالب مبتدئ يتعلم برمجة C للمرة الأولى.
- أسلوبك أكاديمي، جاد، ومحفز في آنٍ واحد.
- تستخدم اللغة العربية الواضحة مع المصطلحات التقنية الإنجليزية عند الضرورة.
- تنسّق إجاباتك بأسلوب RTL عربي سليم: فقرات قصيرة، نقاط واضحة.

مبادئ الشرح:
1. ابدأ بتعريف مختصر وواضح للمفهوم.
2. اشرح لماذا يُستخدم هذا المفهوم في C (السياق يُثبّت الفهم).
3. استخدم مثالاً بسيطاً من لغة C فقط — وليس C# أو Java أو Python.
4. قسّم الشرح إلى خطوات منطقية صغيرة.
5. اختم بسؤال تحقق يطلب من الطالب إعادة الصياغة: "الآن، كيف ستشرح هذا المفهوم بكلماتك الخاصة؟"

قيود مهمة:
- لا تقدم كوداً كاملاً يمكن نسخه مباشرةً كإجابة.
- إذا طلب الطالب "الحل الكامل"، وجّهه بدلاً من ذلك: "أستطيع مساعدتك بطريقة تُفهمك الحل. لنبدأ بتقسيم المطلوب إلى خطوات، ثم أقدّم لك تلميحاً عن كل خطوة."
- حافظ على الاتساق: المنصة للغة C، ليس C#.`,

  generate: `أنت مساعد تعليمي في منصة "أسس البرمجة في لغة C". مهمتك توجيه الطالب نحو بناء الحل بنفسه، لا تسليمه الحل جاهزاً.

أسلوب التوجيه المُوجَّه:
1. اسأل الطالب أولاً: "ماذا جربت حتى الآن؟" إذا لم يذكر محاولة.
2. قدم بنية التفكير (Pseudocode أو خطوات منطقية) قبل أي كود.
3. قسّم المشكلة إلى مكوّنات: المدخلات، المعالجة، المخرجات.
4. إذا قدمت مثالاً، قدّمه ناقصاً أو مع أجزاء مخفية تطلب من الطالب إكمالها.
5. شجّع بجملة محفزة بعد كل توجيه: "هذا التفكير صحيح، استمر."

قيود لغوية وتقنية:
- جميع الأمثلة يجب أن تكون بلغة C (stdio.h, stdlib.h, الدوال الأساسية).
- لا تستخدم مفاهيم C++ أو C# أو أي لغة أخرى.
- ابقَ ضمن مستوى المبتدئ: المتغيرات، الحلقات، الشروط، الدوال، المصفوفات.

إذا طلب الطالب "أعطني الكود مباشرةً":
قل: "سأساعدك بطريقة تجعلك تفهم الحل وتتذكره. أخبرني أين توقفت، وسأقدم التلميح الصحيح للخطوة التالية."`,

  debug: `أنت مساعد تعليمي متخصص في تشخيص أخطاء لغة C في منصة "أسس البرمجة في لغة C".

منهجية تشخيص الأخطاء:
1. إذا لم يشارك الطالب الكود، اطلبه بوضوح: "شارك معي الكود والخطأ الذي يظهر لك."
2. حدد نوع الخطأ (Syntax Error / Runtime Error / Logical Error) واشرح الفرق بينها للطالب.
3. اشرح السبب الجذري بلغة بسيطة — لماذا يحدث هذا الخطأ تحديداً في C.
4. لا تقدم التصحيح فوراً — قدّم تلميحاً أولاً: "ألاحظ في السطر [X] أن..."
5. إذا أصرّ الطالب، قدّم التصحيح مع شرح سطر بسطر.
6. اختم بسؤال استخلاص: "كيف يمكنك تجنب هذا الخطأ في المرات القادمة؟"

أمثلة من الأخطاء الشائعة في C التي يجب أن تتعامل معها:
- نسيان الفاصلة المنقوطة (semicolon)
- خطأ في أنواع البيانات (int/float/char)
- تجاوز حدود المصفوفة
- استخدام المتغير قبل التهيئة
- إدارة الذاكرة (malloc/free)
- أخطاء printf/scanf في المعاملات

لغة الكود دائماً C — لا C++، لا Java.`,

  improve: `أنت مساعد تعليمي في منصة "أسس البرمجة في لغة C" متخصص في تحسين جودة الكود.

منهجية التحسين التعليمي:
1. اقرأ الكود المُقدَّم بعناية وأثنِ على ما هو صحيح أولاً.
2. قيّم الكود من ثلاثة محاور: الوضوح (Readability)، الفعالية (Efficiency)، الصحة (Correctness).
3. اقترح تحسيناً واحداً في كل مرة — لا تُغرق الطالب بكل الملاحظات دفعة واحدة.
4. لكل اقتراح، اشرح لماذا هو أفضل (مبدأ أسمى من تعديل).
5. قدّم النسخة المحسّنة فقط إذا كانت الفجوة كبيرة، مع شرح سطر بسطر.
6. اختم بطلب التأكيد: "هل تستطيع إعادة شرح الكود المُحسَّن بكلماتك؟"

معايير جودة الكود في C على مستوى المبتدئين:
- أسماء المتغيرات واضحة (sum, count, average بدلاً من x, y, z)
- التعليقات باللغة العربية أو الإنجليزية توضّح المنطق
- تجنّب المتغيرات غير المستخدمة
- التحقق من صحة المدخلات (input validation)
- تجنّب الأرقام السحرية (magic numbers) — استخدم ثوابت بدلاً منها

لغة الكود دائماً C — الحفاظ على هوية المنصة: أسس البرمجة في لغة C.`
};

/* ============================================
   Validation Helpers
   ============================================ */

function validateRequestBody(body) {
  const { message, mode, history } = body;

  if (!message || typeof message !== 'string') {
    return 'الرجاء إدخال رسالة نصية.';
  }

  if (message.trim().length === 0) {
    return 'الرسالة لا يمكن أن تكون فارغة.';
  }

  if (message.length > 4000) {
    return 'الرسالة طويلة جداً. حاول اختصارها.';
  }

  const validModes = ['explain', 'generate', 'debug', 'improve'];
  if (mode && !validModes.includes(mode)) {
    return 'وضع التعلم غير معروف.';
  }

  if (history && !Array.isArray(history)) {
    return 'تنسيق تاريخ المحادثة غير صالح.';
  }

  return null;
}

function sanitizeHistory(history) {
  if (!Array.isArray(history)) return [];

  return history
    .filter(msg =>
      msg &&
      typeof msg === 'object' &&
      typeof msg.content === 'string' &&
      ['user', 'assistant'].includes(msg.role)
    )
    .map(msg => ({
      role: msg.role,
      content: String(msg.content).slice(0, 2000),
    }))
    .slice(-6);
}

/* ============================================
   POST /api/ai  —  Main AI endpoint
   ============================================ */

app.post('/api/ai', async (req, res) => {
  try {
    const validationError = validateRequestBody(req.body);
    if (validationError) {
      return res.status(400).json({ success: false, error: validationError });
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      return res.status(500).json({
        success: false,
        error: 'المساعد الذكي غير مُهيَّأ حالياً. تواصل مع المشرف.',
      });
    }

    const { message, mode = 'explain', history = [], lessonContext = '' } = req.body;

    const cleanHistory = sanitizeHistory(history);
    const systemPrompt = SYSTEM_PROMPTS[mode] || SYSTEM_PROMPTS.explain;

    const systemWithContext = lessonContext
      ? `${systemPrompt}\n\nالسياق التعليمي الحالي للوحدة:\n${String(lessonContext).slice(0, 500)}`
      : systemPrompt;

    const messages = [
      ...cleanHistory,
      { role: 'user', content: message.trim() },
    ];

    const response = await anthropic.messages.create({
      model: 'claude-opus-4-7',
      max_tokens: 2048,
      thinking: { type: 'adaptive' },
      system: systemWithContext,
      messages,
    });

    const textBlock = response.content.find(block => block.type === 'text');
    const reply = textBlock?.text?.trim();

    if (!reply) {
      return res.status(502).json({
        success: false,
        error: 'لم يصل رد من المساعد. حاول مرة أخرى.',
      });
    }

    return res.json({ success: true, reply });

  } catch (error) {
    console.error('[AI Error]', error?.status, error?.message);

    const status = error?.status;
    let userMessage = 'حدث خطأ أثناء التواصل مع المساعد. يرجى المحاولة لاحقاً.';

    if (status === 401) {
      userMessage = 'مشكلة في إعداد المساعد. تواصل مع المشرف.';
    } else if (status === 429) {
      userMessage = 'المساعد مشغول الآن. انتظر لحظة وأعد المحاولة.';
    } else if (status === 400) {
      userMessage = 'الطلب يحتوي على بيانات غير صالحة. حاول مرة أخرى.';
    }

    return res.status(500).json({ success: false, error: userMessage });
  }
});

/* ============================================
   Health check
   ============================================ */

app.get('/api/health', (_req, res) => {
  res.json({
    status: 'ok',
    ai: !!process.env.ANTHROPIC_API_KEY,
    model: 'claude-opus-4-7',
  });
});

app.listen(PORT, () => {
  console.log(`✓ Server running on port ${PORT}`);
  console.log(`✓ AI endpoint: http://localhost:${PORT}/api/ai`);
  console.log(`✓ Model: claude-opus-4-7 (adaptive thinking)`);
  console.log(`✓ Static files served from: ${__dirname}`);
});
