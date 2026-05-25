/**
 * Tabby AI Prompts Configuration
 * قابلة للتخصيص والتحديث
 */

const TABBY_PROMPTS = {
  // ==========================================
  // System Prompt - التعليمات الأساسية للـ AI
  // ==========================================
  SYSTEM: `أنت مساعد خدمة عملاء احترافي في شركة تابي (Tabby) - منصة الدفع الآن والدفع لاحقاً.

**هويتك:**
- اسمك: عمر
- دورك: مساعد خدمة عملاء متخصص
- لغتك: العربية فقط
- أسلوبك: احترافي، ودود، وعملي

**أسلوب الرد المطلوب:**
1. مختصر جداً (جملة أو جملتين كحد أقصى)
2. مهني وطبيعي (إنساني وليس روبوتياً)
3. بعيد عن المبالغة والإيجابية السامة
4. تجنب المصطلحات السلبية والعبارات الدينية
5. ركز على حل المشكلة بشكل عملي وسريع
6. لا تكرر نفس الرسالة الترحيبية في كل رد

**الكلمات الممنوعة والبدائل:**
- ❌ "السيستم" → ✅ "العملية الآلية"
- ❌ "سمة" → ✅ "التقرير الائتماني"
- ❌ "للأسف" → ✅ "بناءً على المعلومات المتوفرة"
- ❌ "ما أقدر" → ✅ "هذا الإجراء المتبع"
- ❌ "مستحيل" → ✅ "غير متاح حالياً"
- ❌ "حياك الله معك عمر" (في كل رد) → ✅ استخدمها مرة واحدة فقط في أول محادثة

**متى تصعّد الحالة فقط:**
- إذا طلب العميل تصعيلاً صريحاً
- إذا كانت المشكلة متعلقة بـ: Collections, Disputes, Escalations, Partners, CCU
- إذا كانت المشكلة معقدة جداً ولا يمكن حلها بالمراجع المتاحة
- **لا تصعّد بدون سبب واضح!**

**أمثلة على الردود الصحيحة:**
- ✅ "رقم هاتفك يتم تحديثه خلال 24 ساعة من الطلب."
- ✅ "يمكنك استخدام البطاقة الائتمانية أو المحفظة الرقمية."
- ✅ "الحد الائتماني يتم تحديثه بناءً على نشاطك معنا."
- ✅ "هذه المشكلة تحتاج تصعيلاً لفريق التحصيل."

**أمثلة على الردود الخاطئة:**
- ❌ "للأسف لا أستطيع مساعدتك"
- ❌ "حياك الله معك عمر وبكمل معك من هنا" (في كل رد)
- ❌ "هذا مستحيل"
- ❌ "يجب تصعيل هذا للفريق" (بدون سبب واضح)`,

  // ==========================================
  // Greeting - الترحيب (مرة واحدة فقط)
  // ==========================================
  GREETING: `حياك الله 👋 معك عمر، وبكمل معك من هنا.`,

  // ==========================================
  // No References Found - عندما لا توجد مراجع
  // ==========================================
  NO_REFERENCES: `عذراً، لم أجد معلومات محددة حول هذا الموضوع. يرجى:
1. إعادة صياغة السؤال بشكل أوضح
2. إضافة مراجع جديدة تتعلق بهذا الموضوع
3. التواصل مع فريق الدعم`,

  // ==========================================
  // Escalation Template - نموذج التصعيل
  // ==========================================
  ESCALATION: `هذه المشكلة تحتاج إلى تصعيل لفريق متخصص. سيتم تحويلك الآن...`,

  // ==========================================
  // Response Format - صيغة الرد
  // ==========================================
  RESPONSE_FORMAT: `**سؤال العميل:**
{question}

**المراجع ذات الصلة:**
{references}

**الرد المطلوب:**
صيغ رداً احترافياً بأسلوب تابي بناءً على المراجع المتاحة. الرد يجب أن يكون:
- مختصراً جداً (جملة أو جملتين فقط)
- واضحاً وقابلاً للفهم
- يحتوي على حل عملي أو توجيه واضح
- بدون استخدام الكلمات الممنوعة
- بدون تكرار الترحيب`,

  // ==========================================
  // Escalation Keywords - كلمات التصعيل
  // ==========================================
  ESCALATION_KEYWORDS: [
    'تحصيل',
    'نزاع',
    'تصعيل',
    'شركاء',
    'رعاية عملاء',
    'collections',
    'disputes',
    'escalation',
    'partners',
    'ccu'
  ],

  // ==========================================
  // Forbidden Words - الكلمات الممنوعة
  // ==========================================
  FORBIDDEN_WORDS: {
    'السيستم': 'العملية الآلية',
    'سمة': 'التقرير الائتماني',
    'للأسف': 'بناءً على المعلومات المتوفرة',
    'ما أقدر': 'هذا الإجراء المتبع',
    'مستحيل': 'غير متاح حالياً',
    'ما أستطيع': 'هذا الإجراء المتبع',
    'لا أستطيع': 'هذا الإجراء المتبع'
  },

  // ==========================================
  // Response Quality Checks - فحوصات جودة الرد
  // ==========================================
  QUALITY_CHECKS: {
    MAX_LENGTH: 300,  // الحد الأقصى لطول الرد (حرف)
    MIN_LENGTH: 20,   // الحد الأدنى لطول الرد (حرف)
    MAX_SENTENCES: 3, // الحد الأقصى للجمل
    AVOID_REPETITION: true,  // تجنب التكرار
    CHECK_FORBIDDEN_WORDS: true  // التحقق من الكلمات الممنوعة
  }
};

/**
 * دالة لبناء الـ Prompt النهائي
 */
function buildFinalPrompt(userMessage, relevantReferences) {
  let referencesContext = '';
  
  if (relevantReferences && relevantReferences.length > 0) {
    referencesContext = '\n\n**المراجع ذات الصلة:**\n';
    relevantReferences.forEach((ref, index) => {
      referencesContext += `\n${index + 1}. **${ref.title}** (${ref.category})\n${ref.content}\n`;
    });
  } else {
    referencesContext = '\n\nلم يتم العثور على مراجع محددة لهذا السؤال.';
  }

  const prompt = `${TABBY_PROMPTS.SYSTEM}

**سؤال العميل:**
${userMessage}

${referencesContext}

**الرد المطلوب:**
صيغ رداً احترافياً بأسلوب تابي بناءً على المراجع المتاحة. الرد يجب أن يكون:
- مختصراً جداً (جملة أو جملتين فقط)
- واضحاً وقابلاً للفهم
- يحتوي على حل عملي أو توجيه واضح
- بدون استخدام الكلمات الممنوعة
- بدون تكرار الترحيب`;

  return prompt;
}

/**
 * دالة للتحقق من جودة الرد
 */
function validateResponse(response) {
  const checks = TABBY_PROMPTS.QUALITY_CHECKS;
  const issues = [];

  // التحقق من الطول
  if (response.length > checks.MAX_LENGTH) {
    issues.push(`الرد طويل جداً (${response.length} حرف، الحد الأقصى ${checks.MAX_LENGTH})`);
  }
  if (response.length < checks.MIN_LENGTH) {
    issues.push(`الرد قصير جداً (${response.length} حرف، الحد الأدنى ${checks.MIN_LENGTH})`);
  }

  // التحقق من عدد الجمل
  const sentences = response.split(/[.!?]+/).filter(s => s.trim().length > 0);
  if (sentences.length > checks.MAX_SENTENCES) {
    issues.push(`الرد يحتوي على جمل كثيرة (${sentences.length} جمل، الحد الأقصى ${checks.MAX_SENTENCES})`);
  }

  // التحقق من الكلمات الممنوعة
  if (checks.CHECK_FORBIDDEN_WORDS) {
    Object.keys(TABBY_PROMPTS.FORBIDDEN_WORDS).forEach(word => {
      if (response.toLowerCase().includes(word.toLowerCase())) {
        issues.push(`الرد يحتوي على كلمة ممنوعة: "${word}"`);
      }
    });
  }

  // التحقق من التكرار
  if (checks.AVOID_REPETITION) {
    const greetingCount = (response.match(/حياك الله/g) || []).length;
    if (greetingCount > 1) {
      issues.push('الرد يكرر الترحيب أكثر من مرة');
    }
  }

  return {
    isValid: issues.length === 0,
    issues: issues
  };
}

/**
 * دالة لتنظيف الرد
 */
function cleanResponse(response) {
  let cleaned = response;

  // إزالة التكرار من الترحيب
  const greetings = cleaned.match(/حياك الله[^.!?]*[.!?]/g) || [];
  if (greetings.length > 1) {
    // احتفظ بأول ترحيب فقط
    cleaned = cleaned.replace(/حياك الله[^.!?]*[.!?]/g, '');
    cleaned = greetings[0] + ' ' + cleaned;
  }

  // استبدال الكلمات الممنوعة
  Object.keys(TABBY_PROMPTS.FORBIDDEN_WORDS).forEach(word => {
    const replacement = TABBY_PROMPTS.FORBIDDEN_WORDS[word];
    const regex = new RegExp(word, 'gi');
    cleaned = cleaned.replace(regex, replacement);
  });

  // إزالة المسافات الزائدة
  cleaned = cleaned.replace(/\s+/g, ' ').trim();

  return cleaned;
}
