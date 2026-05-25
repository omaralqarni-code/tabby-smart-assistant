/**
 * Configuration File - Tabby Smart Assistant
 * Replace GOOGLE_APPS_SCRIPT_URL with your actual Google Apps Script deployment URL
 */

const CONFIG = {
    // Google Apps Script URL - REPLACE THIS WITH YOUR ACTUAL URL
    GOOGLE_APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbwFKmq4zsEB8k01rQrWjLfrdIHi9LCU9hKEUqvRV314QSzDiBe3sUIx0zwI3E_m3sb4/exec",
    
    // API Endpoints
    API: {
        GET_ALL_REFERENCES: "getAllReferences",
        ADD_REFERENCE: "addReference",
        DELETE_REFERENCE: "deleteReference",
        SEARCH_REFERENCES: "searchReferences",
        ADD_CONVERSATION: "addConversation",
        GET_CONVERSATIONS: "getConversations"
    },
    
    // UI Settings
    UI: {
        MESSAGES_PER_PAGE: 50,
        REFERENCES_PER_PAGE: 10,
        ANIMATION_DURATION: 300,
        TOAST_DURATION: 3000
    },
    
    // Tabby Style Guide
    TABBY_STYLE: {
        FORBIDDEN_WORDS: [
            "السيستم",
            "سمة",
            "للأسف",
            "ما أقدر",
            "مستحيل"
        ],
        REPLACEMENTS: {
            "السيستم": "العملية الآلية",
            "سمة": "التقرير الائتماني",
            "للأسف": "بناءً على المعلومات المتوفرة",
            "ما أقدر": "حالياً",
            "مستحيل": "هذا الإجراء المتبع"
        },
        GREETING: "حياك الله 👋",
        REVIEW_MESSAGE: "معك عمر، وبكمل معك من هنا. عطني لحظات أراجع الموضوع وبرجع لك.",
        TONE: "مختصر، مهني، طبيعي، بدون مبالغة"
    },
    
    // Categories
    CATEGORIES: [
        { value: "General", label: "عام" },
        { value: "Payments", label: "المدفوعات" },
        { value: "Disputes", label: "المنازعات" },
        { value: "Collections", label: "التحصيل" },
        { value: "Account", label: "الحساب" },
        { value: "Technical", label: "مشاكل تقنية" }
    ]
};

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
