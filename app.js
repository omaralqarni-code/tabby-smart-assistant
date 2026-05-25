/**
 * Main Application Logic - Tabby Smart Assistant
 * Pure JavaScript - No frameworks
 */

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
            if (e.key === 'Enter' && e.ctrlKey) {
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
            if (result.success) {
                return result.data || [];
            }
            return [];
        } catch (error) {
            console.error('Error searching references:', error);
            return [];
        }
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
    // Chat Methods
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

            // Generate response based on Tabby style
            const response = this.generateResponse(message, relevantReferences);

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

    generateResponse(question, references) {
        let response = CONFIG.TABBY_STYLE.GREETING + '\n' + CONFIG.TABBY_STYLE.REVIEW_MESSAGE + '\n\n';

        if (references.length > 0) {
            // Build response from references
            const topReference = references[0];
            response += this.formatResponseFromReference(topReference);

            // Add context from other references if available
            if (references.length > 1) {
                response += '\n\n📌 معلومات إضافية:\n';
                for (let i = 1; i < Math.min(3, references.length); i++) {
                    response += `• ${references[i].title}\n`;
                }
            }
        } else {
            // No relevant references found
            response += 'عذراً، لم أجد معلومات محددة حول هذا الموضوع في قاعدة المراجع الحالية.\n\n';
            response += 'يرجى:\n';
            response += '1. التأكد من صياغة السؤال بشكل واضح\n';
            response += '2. إضافة مراجع جديدة تتعلق بهذا الموضوع\n';
            response += '3. التواصل مع فريق الدعم للحصول على مساعدة إضافية';
        }

        // Clean up forbidden words
        response = this.cleanForbiddenWords(response);

        return response;
    }

    formatResponseFromReference(reference) {
        let formatted = `📚 ${reference.title}\n`;
        formatted += `━━━━━━━━━━━━━━━━━━━━━\n`;
        formatted += reference.content;
        return formatted;
    }

    cleanForbiddenWords(text) {
        let cleaned = text;
        CONFIG.TABBY_STYLE.FORBIDDEN_WORDS.forEach(word => {
            const replacement = CONFIG.TABBY_STYLE.REPLACEMENTS[word] || word;
            const regex = new RegExp(word, 'gi');
            cleaned = cleaned.replace(regex, replacement);
        });
        return cleaned;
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
        paragraph.textContent = message;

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

        this.renderConversationsList();
        this.renderReferencesPreview();
    }

    renderConversationsList() {
        if (this.conversations.length === 0) {
            this.conversationsList.innerHTML = '<p class="empty-state">لا توجد محادثات بعد</p>';
            return;
        }

        this.conversationsList.innerHTML = '';

        const recent = this.conversations.slice(0, 5);
        recent.forEach(conv => {
            const item = document.createElement('div');
            item.className = 'conversation-item';

            const question = document.createElement('strong');
            question.textContent = conv.question.substring(0, 50) + '...';

            const time = document.createElement('small');
            time.textContent = this.formatDate(conv.createdAt);

            item.appendChild(question);
            item.appendChild(time);

            this.conversationsList.appendChild(item);
        });
    }

    renderReferencesPreview() {
        if (this.references.length === 0) {
            this.referencesPreview.innerHTML = '<p class="empty-state">لم تضف أي مراجع بعد</p>';
            return;
        }

        this.referencesPreview.innerHTML = '';

        const preview = this.references.slice(0, 5);
        preview.forEach(ref => {
            const item = document.createElement('div');
            item.className = 'reference-item';

            const title = document.createElement('strong');
            title.textContent = ref.title;

            const category = document.createElement('small');
            category.textContent = this.getCategoryLabel(ref.category);

            item.appendChild(title);
            item.appendChild(category);

            this.referencesPreview.appendChild(item);
        });
    }

    // ==========================================
    // Navigation Methods
    // ==========================================

    switchTab(tabName) {
        // Update active tab button
        this.navTabs.forEach(tab => {
            tab.classList.toggle('active', tab.dataset.tab === tabName);
        });

        // Update active content
        this.tabContents.forEach(content => {
            content.classList.toggle('active', content.id === `${tabName}-tab`);
        });

        this.currentTab = tabName;

        // Render content when switching to references tab
        if (tabName === 'references') {
            this.renderReferences();
        }
    }

    // ==========================================
    // Utility Methods
    // ==========================================

    showLoading(show) {
        this.isLoading = show;
        this.loadingSpinner.classList.toggle('active', show);
    }

    showToast(message, type = 'info') {
        this.toast.textContent = message;
        this.toast.className = `toast show ${type}`;

        setTimeout(() => {
            this.toast.classList.remove('show');
        }, CONFIG.UI.TOAST_DURATION);
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        const now = new Date();
        const diffMs = now - date;
        const diffMins = Math.floor(diffMs / 60000);
        const diffHours = Math.floor(diffMs / 3600000);
        const diffDays = Math.floor(diffMs / 86400000);

        if (diffMins < 1) return 'الآن';
        if (diffMins < 60) return `قبل ${diffMins} دقيقة`;
        if (diffHours < 24) return `قبل ${diffHours} ساعة`;
        if (diffDays < 7) return `قبل ${diffDays} يوم`;

        return date.toLocaleDateString('ar-SA');
    }
}

// Initialize the application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.app = new TabbyAssistant();
});
