/**
 * Main Application Logic - Tabby Smart Assistant with Gemini AI
 * Pure JavaScript - No frameworks
 */

// ==========================================
// Gemini API Configuration
// ==========================================
const GEMINI_API_KEY = 'AIzaSyAEy-0f3MmeFTq2Ou_w_HmgGgs80gfP1Rc';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent';

// ==========================================
// Tabby Prompts Configuration
// ==========================================
const TABBY_PROMPTS = {
  SYSTEM: `أنت مساعد خدمة عملاء احترافي في شركة تابي (Tabby) - منصة الدفع الآن والدفع لاحقاً.

**هويتك:**
- اسمك: عمر
- دورك: مساعد خدمة عملاء متخصص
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

**متى تصعّد الحالة فقط:**
- إذا طلب العميل تصعيلاً صريحاً
- إذا كانت المشكلة متعلقة بـ: Collections, Disputes, Escalations, Partners, CCU
- إذا كانت المشكلة معقدة جداً ولا يمكن حلها بالمراجع المتاحة`,

  NO_REFERENCES: `عذراً، لم أجد معلومات محددة حول هذا الموضوع. يرجى:
1. إعادة صياغة السؤال بشكل أوضح
2. إضافة مراجع جديدة تتعلق بهذا الموضوع
3. التواصل مع فريق الدعم`,

  FORBIDDEN_WORDS: {
    'السيستم': 'العملية الآلية',
    'سمة': 'التقرير الائتماني',
    'للأسف': 'بناءً على المعلومات المتوفرة',
    'ما أقدر': 'هذا الإجراء المتبع',
    'مستحيل': 'غير متاح حالياً',
    'ما أستطيع': 'هذا الإجراء المتبع',
    'لا أستطيع': 'هذا الإجراء المتبع'
  },

  QUALITY_CHECKS: {
    MAX_LENGTH: 300,
    MIN_LENGTH: 20,
    MAX_SENTENCES: 3,
    AVOID_REPETITION: true,
    CHECK_FORBIDDEN_WORDS: true
  }
};

// ==========================================
// Helper Functions for Prompts
// ==========================================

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

function validateResponse(response) {
  const checks = TABBY_PROMPTS.QUALITY_CHECKS;
  const issues = [];

  if (response.length > checks.MAX_LENGTH) {
    issues.push(`الرد طويل جداً (${response.length} حرف، الحد الأقصى ${checks.MAX_LENGTH})`);
  }
  if (response.length < checks.MIN_LENGTH) {
    issues.push(`الرد قصير جداً (${response.length} حرف، الحد الأدنى ${checks.MIN_LENGTH})`);
  }

  const sentences = response.split(/[.!?]+/).filter(s => s.trim().length > 0);
  if (sentences.length > checks.MAX_SENTENCES) {
    issues.push(`الرد يحتوي على جمل كثيرة (${sentences.length} جمل، الحد الأقصى ${checks.MAX_SENTENCES})`);
  }

  if (checks.CHECK_FORBIDDEN_WORDS) {
    Object.keys(TABBY_PROMPTS.FORBIDDEN_WORDS).forEach(word => {
      if (response.toLowerCase().includes(word.toLowerCase())) {
        issues.push(`الرد يحتوي على كلمة ممنوعة: "${word}"`);
      }
    });
  }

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

function cleanResponse(response) {
  let cleaned = response;

  // إزالة التكرار من الترحيب
  const greetings = cleaned.match(/حياك الله[^.!?]*[.!?]/g) || [];
  if (greetings.length > 1) {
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

// ==========================================
// Main Application Class
// ==========================================

class TabbyAssistant {
    constructor() {
        this.references = [];
        this.conversations = [];
        this.currentTab = 'chat';
        this.isLoading = false;
        
        this.initializeElements();
        this.attachEventListeners();
        this.loadInitialData();
    }

    // ==========================================
    // Initialization Methods
    // ==========================================

    initializeElements() {
        // Chat Elements
        this.chatMessages = document.getElementById('chatMessages');
        this.userInput = document.getElementById('userInput');
        this.sendBtn = document.getElementById('sendBtn');

        // Navigation
        this.navTabs = document.querySelectorAll('.nav-tab');
        this.tabContents = document.querySelectorAll('.tab-content');

        // References Management
        this.addRefBtn = document.getElementById('addRefBtn');
        this.addRefForm = document.getElementById('addRefForm');
        this.saveRefBtn = document.getElementById('saveRefBtn');
        this.cancelRefBtn = document.getElementById('cancelRefBtn');
        this.refTitle = document.getElementById('refTitle');
        this.refCategory = document.getElementById('refCategory');
        this.refContent = document.getElementById('refContent');
        this.referencesList = document.getElementById('referencesList');

        // Dashboard
        this.refCount = document.getElementById('refCount');
        this.convCount = document.getElementById('convCount');
        this.conversationsList = document.getElementById('conversationsList');
        this.referencesPreview = document.getElementById('referencesPreview');

        // UI Components
        this.loadingSpinner = document.getElementById('loadingSpinner');
        this.toast = document.getElementById('toast');
    }

    attachEventListeners() {
        // Chat
        this.sendBtn.addEventListener('click', () => this.sendMessage());
        this.userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });

        // Navigation
        this.navTabs.forEach(tab => {
            tab.addEventListener('click', (e) => this.switchTab(e.target.dataset.tab));
        });

        // References
        this.addRefBtn.addEventListener('click', () => this.toggleAddRefForm());
        this.saveRefBtn.addEventListener('click', () => this.saveReference());
        this.cancelRefBtn.addEventListener('click', () => this.toggleAddRefForm());
    }

    async loadInitialData() {
        try {
            this.showLoading(true);
            await this.loadReferences();
            await this.loadConversations();
            this.updateDashboard();
            this.renderReferences();
        } catch (error) {
            console.error('Error loading initial data:', error);
            this.showToast('خطأ في تحميل البيانات', 'error');
        } finally {
            this.showLoading(false);
        }
    }

    // ==========================================
    // API Methods
    // ==========================================

    async callGoogleAppsScript(action, data = {}) {
        try {
            const payload = {
                action,
                ...data
            };

            const response = await fetch(CONFIG.GOOGLE_APPS_SCRIPT_URL, {
                method: 'POST',
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const result = await response.json();
            return result;
        } catch (error) {
            console.error('API Error:', error);
            throw error;
        }
    }

    async loadReferences() {
        try {
            const result = await this.callGoogleAppsScript(CONFIG.API.GET_ALL_REFERENCES);
            if (result.success) {
                this.references = result.data || [];
                console.log(`✅ تم تحميل ${this.references.length} مرجع`);
            }
        } catch (error) {
            console.error('Error loading references:', error);
        }
    }

    async loadConversations() {
        try {
            const result = await this.callGoogleAppsScript(CONFIG.API.GET_CONVERSATIONS);
            if (result.success) {
                this.conversations = result.data || [];
            }
        } catch (error) {
            console.error('Error loading conversations:', error);
        }
    }

    async searchReferences(query) {
        try {
            const result = await this.callGoogleAppsScript(CONFIG.API.SEARCH_REFERENCES, { query });
            if (result.success && result.data && result.data.length > 0) {
                return result.data;
            }
        } catch (e) {
            console.warn('Google Apps Script search failed, using local search');
        }
        
        return this.localSearchReferences(query);
    }

    localSearchReferences(query) {
        const queryLower = query.toLowerCase();
        const queryWords = queryLower.split(/\s+/).filter(w => w.length > 2);

        const scored = this.references.map(ref => {
            let score = 0;
            const titleLower = ref.title.toLowerCase();
            const contentLower = ref.content.toLowerCase();

            queryWords.forEach(word => {
                if (titleLower.includes(word)) score += 10;
            });

            queryWords.forEach(word => {
                const matches = (contentLower.match(new RegExp(word, 'g')) || []).length;
                score += matches * 2;
            });

            return { ...ref, score };
        });

        const results = scored
            .filter(r => r.score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, 5);
        
        console.log(`🔍 نتائج البحث المحلي: ${results.length} مرجع`);
        return results;
    }

    async saveConversation(question, answer, referencesUsed) {
        try {
            const result = await this.callGoogleAppsScript(CONFIG.API.ADD_CONVERSATION, {
                question,
                answer,
                referencesUsed
            });
            if (result.success) {
                this.conversations.unshift({
                    id: result.data.id,
                    question,
                    answer,
                    referencesUsed,
                    createdAt: new Date().toISOString()
                });
            }
        } catch (error) {
            console.error('Error saving conversation:', error);
        }
    }

    // ==========================================
    // Chat Methods with Gemini AI
    // ==========================================

    async sendMessage() {
        const message = this.userInput.value.trim();
        if (!message) return;

        // Add user message to chat
        this.addMessageToChat(message, 'user');
        this.userInput.value = '';
        this.userInput.focus();

        try {
            this.showLoading(true);

            // Search for relevant references
            const relevantReferences = await this.searchReferences(message);
            console.log(`🔍 وجدت ${relevantReferences.length} مرجع ذو صلة`);

            // Generate response using Gemini AI
            const response = await this.generateResponseWithGemini(message, relevantReferences);

            // Add bot response to chat
            this.addMessageToChat(response, 'bot');

            // Save conversation
            await this.saveConversation(
                message,
                response,
                relevantReferences.map(r => r.id)
            );

            this.updateDashboard();
        } catch (error) {
            console.error('Error sending message:', error);
            this.addMessageToChat('حدث خطأ في معالجة الرسالة. يرجى المحاولة لاحقاً.', 'bot');
        } finally {
            this.showLoading(false);
        }
    }

    async generateResponseWithGemini(userMessage, relevantReferences) {
        // Build the prompt using the prompts configuration
        const prompt = buildFinalPrompt(userMessage, relevantReferences);

        try {
            console.log('📤 جاري إرسال الطلب إلى Gemini API...');
            const response = await fetch(GEMINI_API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-goog-api-key': GEMINI_API_KEY
                },
                body: JSON.stringify({
                    contents: [
                        {
                            parts: [
                                {
                                    text: prompt
                                }
                            ]
                        }
                    ]
                })
            });

            if (!response.ok) {
                throw new Error(`API Error: ${response.status}`);
            }

            const data = await response.json();
            
            if (data.candidates && data.candidates[0] && data.candidates[0].content) {
                let generatedText = data.candidates[0].content.parts[0].text.trim();
                
                // تنظيف الرد من التكرار والكلمات الممنوعة
                generatedText = cleanResponse(generatedText);
                
                // التحقق من جودة الرد
                const validation = validateResponse(generatedText);
                if (!validation.isValid) {
                    console.warn('⚠️ تحذيرات جودة الرد:', validation.issues);
                }
                
                return generatedText;
            } else {
                throw new Error('No response from Gemini API');
            }

        } catch (error) {
            console.error('❌ خطأ في استدعاء Gemini API:', error);
            
            // Fallback response if API fails
            if (relevantReferences.length > 0) {
                return cleanResponse(relevantReferences[0].content);
            } else {
                return TABBY_PROMPTS.NO_REFERENCES;
            }
        }
    }

    addMessageToChat(message, sender) {
        const messageEl = document.createElement('div');
        messageEl.className = `message ${sender}-message`;

        const avatar = document.createElement('div');
        avatar.className = 'message-avatar';
        avatar.textContent = sender === 'user' ? '👤' : '🤖';

        const content = document.createElement('div');
        content.className = 'message-content';

        const paragraph = document.createElement('p');
        paragraph.innerHTML = message
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\n/g, '<br>');

        content.appendChild(paragraph);
        messageEl.appendChild(avatar);
        messageEl.appendChild(content);

        this.chatMessages.appendChild(messageEl);
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }

    // ==========================================
    // References Management Methods
    // ==========================================

    toggleAddRefForm() {
        const isHidden = this.addRefForm.style.display === 'none';
        this.addRefForm.style.display = isHidden ? 'block' : 'none';

        if (isHidden) {
            this.refTitle.focus();
        } else {
            this.clearRefForm();
        }
    }

    async saveReference() {
        const title = this.refTitle.value.trim();
        const content = this.refContent.value.trim();
        const category = this.refCategory.value;

        if (!title || !content) {
            this.showToast('يرجى ملء جميع الحقول المطلوبة', 'error');
            return;
        }

        try {
            this.showLoading(true);

            const result = await this.callGoogleAppsScript(CONFIG.API.ADD_REFERENCE, {
                title,
                content,
                category
            });

            if (result.success) {
                this.showToast('تم إضافة المرجع بنجاح', 'success');
                this.clearRefForm();
                this.toggleAddRefForm();
                await this.loadReferences();
                this.renderReferences();
                this.updateDashboard();
            } else {
                this.showToast('خطأ في إضافة المرجع', 'error');
            }
        } catch (error) {
            console.error('Error saving reference:', error);
            this.showToast('خطأ في الاتصال بالخادم', 'error');
        } finally {
            this.showLoading(false);
        }
    }

    async deleteReference(id) {
        if (!confirm('هل أنت متأكد من حذف هذا المرجع؟')) {
            return;
        }

        try {
            this.showLoading(true);

            const result = await this.callGoogleAppsScript(CONFIG.API.DELETE_REFERENCE, { id });

            if (result.success) {
                this.showToast('تم حذف المرجع بنجاح', 'success');
                await this.loadReferences();
                this.renderReferences();
                this.updateDashboard();
            } else {
                this.showToast('خطأ في حذف المرجع', 'error');
            }
        } catch (error) {
            console.error('Error deleting reference:', error);
            this.showToast('خطأ في الاتصال بالخادم', 'error');
        } finally {
            this.showLoading(false);
        }
    }

    clearRefForm() {
        this.refTitle.value = '';
        this.refContent.value = '';
        this.refCategory.value = 'General';
    }

    renderReferences() {
        if (this.references.length === 0) {
            this.referencesList.innerHTML = '<p class="empty-state">لم تضف أي مراجع بعد</p>';
            return;
        }

        this.referencesList.innerHTML = '';

        this.references.forEach(ref => {
            const card = document.createElement('div');
            card.className = 'reference-card';

            const header = document.createElement('div');
            header.className = 'reference-card-header';

            const title = document.createElement('div');
            title.className = 'reference-card-title';
            title.textContent = ref.title;

            const category = document.createElement('div');
            category.className = 'reference-card-category';
            category.textContent = this.getCategoryLabel(ref.category);

            header.appendChild(title);
            header.appendChild(category);

            const contentEl = document.createElement('div');
            contentEl.className = 'reference-card-content';
            contentEl.textContent = ref.content.substring(0, 150) + '...';

            const actions = document.createElement('div');
            actions.className = 'reference-card-actions';

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'btn btn-danger';
            deleteBtn.textContent = 'حذف';
            deleteBtn.addEventListener('click', () => this.deleteReference(ref.id));

            actions.appendChild(deleteBtn);

            card.appendChild(header);
            card.appendChild(contentEl);
            card.appendChild(actions);

            this.referencesList.appendChild(card);
        });
    }

    getCategoryLabel(category) {
        const cat = CONFIG.CATEGORIES.find(c => c.value === category);
        return cat ? cat.label : category;
    }

    // ==========================================
    // Dashboard Methods
    // ==========================================

    updateDashboard() {
        this.refCount.textContent = this.references.length;
        this.convCount.textContent = this.conversations.length;

        this.renderConversations();
        this.renderReferencesPreview();
    }

    renderConversations() {
        if (this.conversations.length === 0) {
            this.conversationsList.innerHTML = '<p class="empty-state">لا توجد محادثات بعد</p>';
            return;
        }

        this.conversationsList.innerHTML = '';
        const recentConvs = this.conversations.slice(0, 5);

        recentConvs.forEach(conv => {
            const item = document.createElement('div');
            item.className = 'conversation-item';

            const question = document.createElement('div');
            question.className = 'conversation-question';
            question.textContent = conv.question.substring(0, 50) + '...';

            const timestamp = document.createElement('div');
            timestamp.className = 'conversation-timestamp';
            timestamp.textContent = new Date(conv.createdAt).toLocaleDateString('ar-SA');

            item.appendChild(question);
            item.appendChild(timestamp);

            this.conversationsList.appendChild(item);
        });
    }

    renderReferencesPreview() {
        if (this.references.length === 0) {
            this.referencesPreview.innerHTML = '<p class="empty-state">لا توجد مراجع</p>';
            return;
        }

        this.referencesPreview.innerHTML = '';
        const recentRefs = this.references.slice(0, 5);

        recentRefs.forEach(ref => {
            const item = document.createElement('div');
            item.className = 'reference-item';
            item.textContent = `📚 ${ref.title}`;
            this.referencesPreview.appendChild(item);
        });
    }

    // ==========================================
    // UI Methods
    // ==========================================

    switchTab(tabName) {
        this.navTabs.forEach(tab => {
            tab.classList.remove('active');
            if (tab.dataset.tab === tabName) {
                tab.classList.add('active');
            }
        });

        this.tabContents.forEach(content => {
            content.classList.remove('active');
            if (content.id === `${tabName}Tab`) {
                content.classList.add('active');
            }
        });

        this.currentTab = tabName;
    }

    showLoading(show) {
        this.isLoading = show;
        if (this.loadingSpinner) {
            this.loadingSpinner.style.display = show ? 'flex' : 'none';
        }
    }

    showToast(message, type = 'info') {
        if (!this.toast) return;

        this.toast.textContent = message;
        this.toast.className = `toast toast-${type}`;
        this.toast.style.display = 'block';

        setTimeout(() => {
            this.toast.style.display = 'none';
        }, 3000);
    }
}

// ==========================================
// Initialize Application
// ==========================================

let app;

document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 جاري تحميل تطبيق Tabby...');
    app = new TabbyAssistant();
});
