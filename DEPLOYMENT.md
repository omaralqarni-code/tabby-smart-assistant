# 🚀 دليل النشر على GitHub

هذا الدليل سيساعدك على نشر المشروع على GitHub ومشاركته مع الآخرين.

## المتطلبات

- حساب GitHub
- Git مثبت على جهازك
- الوصول إلى سطر الأوامر (Terminal/Command Prompt)

---

## الخطوة 1: إنشاء مستودع على GitHub

### 1.1 تسجيل الدخول إلى GitHub
1. اذهب إلى [GitHub.com](https://github.com)
2. سجل دخولك أو أنشئ حساباً جديداً

### 1.2 إنشاء مستودع جديد
1. اضغط على **"+"** في الزاوية العلوية اليمنى
2. اختر **"New repository"**
3. أدخل المعلومات:
   - **Repository name:** `tabby-smart-assistant`
   - **Description:** `تطبيق ويب ذكي لإدارة قاعدة معرفة خدمة العملاء`
   - **Visibility:** اختر **Public** (عام)
4. **لا تختر** "Initialize this repository with:"
5. اضغط **"Create repository"**

### 1.3 نسخ رابط المستودع
1. ستظهر صفحة جديدة
2. اضغط على **"HTTPS"** (أو SSH إذا كنت تستخدمه)
3. انسخ الرابط (مثال: `https://github.com/yourusername/tabby-smart-assistant.git`)

---

## الخطوة 2: رفع المشروع إلى GitHub

### 2.1 فتح Terminal/Command Prompt
- **Windows:** اضغط `Win+R`، اكتب `cmd`، اضغط Enter
- **Mac:** اضغط `Cmd+Space`، اكتب `Terminal`، اضغط Enter
- **Linux:** اضغط `Ctrl+Alt+T`

### 2.2 الانتقال إلى مجلد المشروع
```bash
cd /path/to/tabby-smart-assistant
```

مثال:
```bash
cd ~/tabby-smart-assistant
```

### 2.3 إضافة الـ Remote
```bash
git remote add origin https://github.com/yourusername/tabby-smart-assistant.git
```

استبدل `yourusername` باسم مستخدمك على GitHub

### 2.4 التحقق من الـ Remote
```bash
git remote -v
```

يجب أن ترى:
```
origin  https://github.com/yourusername/tabby-smart-assistant.git (fetch)
origin  https://github.com/yourusername/tabby-smart-assistant.git (push)
```

### 2.5 رفع المشروع
```bash
git branch -M main
git push -u origin main
```

### 2.6 إدخال بيانات اعتماد GitHub
1. قد يطلب منك إدخال اسم المستخدم والكلمة المرورية
2. أو قد يطلب Personal Access Token (في الإصدارات الحديثة)

---

## الخطوة 3: التحقق من النشر

1. اذهب إلى صفحة المستودع على GitHub
2. تأكد من ظهور جميع الملفات
3. يجب أن ترى:
   - ✅ index.html
   - ✅ styles.css
   - ✅ app.js
   - ✅ config.js
   - ✅ google-apps-script.gs
   - ✅ README.md
   - ✅ SETUP.md

---

## الخطوة 4: إضافة ملف README على GitHub (اختياري)

GitHub سيعرض تلقائياً ملف README.md على الصفحة الرئيسية للمستودع.

---

## 🔄 تحديث المستودع لاحقاً

عندما تريد إضافة تغييرات جديدة:

### 1. تحديث الملفات
قم بتعديل الملفات كالمعتاد

### 2. إضافة التغييرات
```bash
git add .
```

### 3. إنشاء Commit
```bash
git commit -m "وصف التغييرات"
```

مثال:
```bash
git commit -m "إضافة ميزة البحث المتقدم"
```

### 4. رفع التغييرات
```bash
git push origin main
```

---

## 📋 أوامر Git المهمة

### عرض حالة المشروع
```bash
git status
```

### عرض السجل
```bash
git log
```

### عرض الفروع
```bash
git branch
```

### إنشاء فرع جديد
```bash
git checkout -b feature/new-feature
```

### الرجوع إلى الفرع الرئيسي
```bash
git checkout main
```

---

## 🌐 استخدام GitHub Pages (اختياري)

يمكنك استخدام GitHub Pages لاستضافة التطبيق مجاناً:

### 1. فتح إعدادات المستودع
1. اذهب إلى المستودع على GitHub
2. اضغط على **"Settings"**
3. اختر **"Pages"** من القائمة اليسرى

### 2. تفعيل GitHub Pages
1. تحت **"Source"**، اختر **"main"** من القائمة المنسدلة
2. اختر **"/ (root)"** من القائمة الثانية
3. اضغط **"Save"**

### 3. الانتظار والوصول
1. سيظهر رابط مثل: `https://yourusername.github.io/tabby-smart-assistant`
2. قد يستغرق دقائق قليلة ليصبح متاحاً
3. يمكنك الآن الوصول إلى التطبيق من هذا الرابط

---

## 🔐 نصائح الأمان

### ⚠️ لا تنشر:
- ❌ مفاتيح API الحقيقية
- ❌ كلمات المرور
- ❌ معرفات Google Sheets الخاصة

### ✅ استخدم:
- ✅ متغيرات البيئة
- ✅ ملفات `.env` (مع `.gitignore`)
- ✅ ملفات التكوين المحلية

---

## 📚 موارد إضافية

- [GitHub Docs](https://docs.github.com)
- [Git Tutorial](https://git-scm.com/book/en/v2)
- [GitHub Pages](https://pages.github.com)

---

## ✅ قائمة التحقق

- [ ] تم إنشاء مستودع على GitHub
- [ ] تم رفع جميع الملفات
- [ ] تم التحقق من ظهور الملفات على GitHub
- [ ] تم تحديث README.md
- [ ] تم تفعيل GitHub Pages (اختياري)
- [ ] تم اختبار الرابط

---

**تم!** 🎉 مشروعك الآن على GitHub ويمكن للآخرين الوصول إليه!
