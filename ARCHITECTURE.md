# 🏗️ البنية التقنية - Tabby Smart Assistant

هذا الملف يشرح البنية المعمارية للتطبيق وكيفية عمل المكونات المختلفة.

---

## 📐 الرسم المعماري العام

```
┌─────────────────────────────────────────────────────────────┐
│                    المتصفح (Browser)                        │
│  ┌───────────────────────────────────────────────────────┐  │
│  │              Tabby Smart Assistant UI                │  │
│  │  ┌─────────────┬──────────────┬──────────────────┐   │  │
│  │  │   Chat      │  Dashboard   │  References      │   │  │
│  │  │  Interface  │   Panel      │  Management      │   │  │
│  │  └─────────────┴──────────────┴──────────────────┘   │  │
│  └───────────────────────────────────────────────────────┘  │
│                            ↕                                 │
│  ┌───────────────────────────────────────────────────────┐  │
│  │              JavaScript Engine (app.js)              │  │
│  │  ┌──────────────────────────────────────────────┐    │  │
│  │  │  • Chat Logic                               │    │  │
│  │  │  • Search Algorithm                         │    │  │
│  │  │  • Reference Management                     │    │  │
│  │  │  • Response Generation                      │    │  │
│  │  │  • Tabby Style Formatting                   │    │  │
│  │  └──────────────────────────────────────────────┘    │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            ↕
                    (HTTPS/CORS)
                            ↕
┌─────────────────────────────────────────────────────────────┐
│           Google Apps Script (Backend API)                  │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  • API Endpoints                                     │  │
│  │  • Data Processing                                   │  │
│  │  • Search & Relevance Scoring                        │  │
│  │  • Sheet Management                                  │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            ↕
┌─────────────────────────────────────────────────────────────┐
│              Google Sheets (Database)                        │
│  ┌──────────────────┐  ┌──────────────────────────────┐    │
│  │  References      │  │  Conversations               │    │
│  │  ├─ ID           │  │  ├─ ID                       │    │
│  │  ├─ Title        │  │  ├─ Question                 │    │
│  │  ├─ Content      │  │  ├─ Answer                   │    │
│  │  ├─ Category     │  │  ├─ References Used          │    │
│  │  ├─ CreatedAt    │  │  └─ CreatedAt                │    │
│  │  └─ UpdatedAt    │  │                              │    │
│  └──────────────────┘  └──────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
```

---

## 📁 هيكل الملفات

```
tabby-smart-assistant/
│
├── 📄 index.html              # الواجهة الرئيسية (HTML)
│   └── المكونات:
│       ├── Header (الرأس)
│       ├── Navigation Tabs (التبويبات)
│       ├── Chat Container (منطقة الدردشة)
│       ├── Dashboard (لوحة التحكم)
│       ├── References Management (إدارة المراجع)
│       └── Footer (التذييل)
│
├── 🎨 styles.css              # التصميم والأنماط (CSS)
│   └── الأقسام:
│       ├── Global Styles (الأنماط العامة)
│       ├── Header & Navigation
│       ├── Chat Interface
│       ├── Dashboard
│       ├── References Management
│       ├── Responsive Design (التصميم المتجاوب)
│       └── Animations (الحركات)
│
├── ⚙️ config.js               # الإعدادات والثوابت
│   └── المحتوى:
│       ├── Google Apps Script URL
│       ├── API Endpoints
│       ├── UI Settings
│       ├── Tabby Style Guide
│       └── Categories
│
├── 🤖 app.js                  # منطق التطبيق الرئيسي
│   └── الفئة TabbyAssistant:
│       ├── Initialization Methods
│       ├── API Methods
│       ├── Chat Methods
│       ├── References Management
│       ├── Dashboard Methods
│       ├── Navigation Methods
│       └── Utility Methods
│
├── 📜 google-apps-script.gs   # سكريبت Google Apps (Backend)
│   └── الدوال:
│       ├── initializeSheets()
│       ├── doPost() - معالج الطلبات
│       ├── handleGetAllReferences()
│       ├── handleAddReference()
│       ├── handleDeleteReference()
│       ├── handleSearchReferences()
│       ├── calculateRelevance()
│       ├── handleAddConversation()
│       ├── handleGetConversations()
│       └── createResponse()
│
├── 📖 README.md               # دليل المستخدم
├── 🛠️ SETUP.md                # تعليمات الإعداد
├── 🚀 DEPLOYMENT.md           # دليل النشر على GitHub
├── 📐 ARCHITECTURE.md         # هذا الملف
└── 📦 package.json            # معلومات المشروع
```

---

## 🔄 تدفق البيانات

### 1️⃣ إضافة مرجع جديد

```
المستخدم يملأ النموذج
         ↓
JavaScript يتحقق من الصحة
         ↓
إرسال POST إلى Google Apps Script
         ↓
Google Apps Script يضيف الصف إلى Google Sheet
         ↓
إرجاع معرّف المرجع الجديد
         ↓
تحديث قائمة المراجع في الواجهة
         ↓
عرض رسالة نجاح
```

### 2️⃣ الدردشة والبحث

```
المستخدم يكتب سؤالاً
         ↓
JavaScript يرسل السؤال
         ↓
Google Apps Script يبحث في المراجع
         ↓
حساب درجة الصلة (Relevance Score)
         ↓
ترتيب النتائج حسب الصلة
         ↓
إرجاع أفضل المراجع
         ↓
JavaScript يصيغ الرد بأسلوب تابي
         ↓
عرض الرد في الدردشة
         ↓
حفظ المحادثة في Google Sheet
```

### 3️⃣ تحميل البيانات الأولية

```
تحميل الصفحة
         ↓
JavaScript ينتظر تحميل DOM
         ↓
إنشاء instance من TabbyAssistant
         ↓
جلب جميع المراجع من Google Sheet
         ↓
جلب سجل المحادثات
         ↓
تحديث لوحة التحكم
         ↓
عرض الواجهة الجاهزة
```

---

## 🔐 الأمان والمعالجة

### معالجة الأخطاء
```javascript
try {
    // محاولة تنفيذ العملية
    const result = await callGoogleAppsScript(...);
    
    if (result.success) {
        // نجاح
        showToast('تم بنجاح', 'success');
    } else {
        // فشل
        showToast('حدث خطأ', 'error');
    }
} catch (error) {
    // استثناء
    console.error('Error:', error);
    showToast('خطأ في الاتصال', 'error');
}
```

### التحقق من الصحة
- ✅ التحقق من عدم ترك الحقول فارغة
- ✅ التحقق من طول النصوص
- ✅ تنظيف المدخلات من الأحرف الخاصة
- ✅ معالجة الأخطاء الشاملة

---

## 🎯 الخوارزميات الرئيسية

### 1. خوارزمية البحث (Search Algorithm)

```javascript
// البحث البسيط مع حساب الصلة
function searchReferences(query) {
    const results = [];
    
    for each reference {
        if (reference.content.includes(query) || 
            reference.title.includes(query)) {
            
            // حساب درجة الصلة
            relevance = countOccurrences(query, reference.content);
            
            results.push({
                reference,
                relevance
            });
        }
    }
    
    // ترتيب حسب الصلة (الأعلى أولاً)
    return results.sort((a, b) => b.relevance - a.relevance);
}
```

### 2. خوارزمية توليد الرد (Response Generation)

```javascript
function generateResponse(question, references) {
    let response = GREETING + REVIEW_MESSAGE;
    
    if (references.length > 0) {
        // استخدام أفضل مرجع
        response += formatReference(references[0]);
        
        // إضافة معلومات إضافية
        if (references.length > 1) {
            response += addAdditionalInfo(references.slice(1, 3));
        }
    } else {
        // لا توجد مراجع
        response += NO_REFERENCES_MESSAGE;
    }
    
    // تنظيف الكلمات الممنوعة
    response = cleanForbiddenWords(response);
    
    return response;
}
```

### 3. خوارزمية تنظيف الكلمات (Word Cleaning)

```javascript
function cleanForbiddenWords(text) {
    for each forbiddenWord in FORBIDDEN_WORDS {
        replacement = REPLACEMENTS[forbiddenWord];
        text = text.replace(forbiddenWord, replacement);
    }
    return text;
}
```

---

## 📊 نموذج البيانات

### جدول المراجع (References Sheet)

| ID | Title | Content | Category | CreatedAt | UpdatedAt |
|----|-------|---------|----------|-----------|-----------|
| uuid | string | text | enum | timestamp | timestamp |

### جدول المحادثات (Conversations Sheet)

| ID | Question | Answer | ReferencesUsed | CreatedAt |
|----|----------|--------|----------------|-----------|
| uuid | string | text | JSON array | timestamp |

---

## 🔌 واجهات API

### POST /api/getAllReferences
```json
Request: { "action": "getAllReferences" }
Response: {
    "success": true,
    "data": [
        {
            "id": "uuid",
            "title": "string",
            "content": "text",
            "category": "string",
            "createdAt": "timestamp"
        }
    ]
}
```

### POST /api/searchReferences
```json
Request: {
    "action": "searchReferences",
    "query": "search term"
}
Response: {
    "success": true,
    "data": [
        {
            "id": "uuid",
            "title": "string",
            "content": "text",
            "relevance": 5
        }
    ]
}
```

### POST /api/addReference
```json
Request: {
    "action": "addReference",
    "title": "string",
    "content": "text",
    "category": "string"
}
Response: {
    "success": true,
    "data": { "id": "uuid" }
}
```

---

## 🎨 معمارية الواجهة

### المكونات الرئيسية

1. **Header** - الرأس والملاحة
2. **Tab System** - نظام التبويبات
3. **Chat Interface** - واجهة الدردشة
4. **Dashboard** - لوحة التحكم
5. **References Manager** - مدير المراجع
6. **Toast Notifications** - إشعارات النظام
7. **Loading Spinner** - مؤشر التحميل

### التفاعلات الرئيسية

```
المستخدم → الواجهة → JavaScript → Google Apps Script → Google Sheets
                                                              ↓
                                                         معالجة البيانات
                                                              ↓
                                                         إرجاع النتائج
                                                              ↓
                                                    تحديث الواجهة
```

---

## 🚀 الأداء والتحسينات

### تحسينات الأداء الحالية
- ✅ تخزين مؤقت للمراجع (Caching)
- ✅ تحديث ديناميكي للواجهة
- ✅ بحث محسّن مع حساب الصلة
- ✅ تحميل غير متزامن (Async/Await)

### التحسينات المستقبلية
- [ ] تخزين مؤقت محلي (LocalStorage)
- [ ] معالجة متعددة الخيوط (Web Workers)
- [ ] ضغط البيانات (Data Compression)
- [ ] تحسين البحث (Full-text Search)

---

## 📚 المراجع التقنية

- [Google Apps Script Documentation](https://developers.google.com/apps-script)
- [Google Sheets API](https://developers.google.com/sheets/api)
- [JavaScript Async/Await](https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous)
- [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)

---

## 🔍 استكشاف الأخطاء

### أدوات التصحيح
1. **Browser Console** (F12)
   - عرض الأخطاء
   - تتبع الطلبات
   - اختبار الأوامر

2. **Google Apps Script Logs**
   - عرض → Logs
   - تتبع تنفيذ الدوال

3. **Network Tab**
   - مراقبة الطلبات
   - فحص الاستجابات

---

**آخر تحديث:** مايو 2026
**الإصدار:** 1.0.0
