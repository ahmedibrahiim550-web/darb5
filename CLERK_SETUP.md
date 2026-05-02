# 🔐 دليل ربط Clerk بمشروع دَرْب AI

## الخطوات المطلوبة (5 دقائق فقط)

---

### 1️⃣ تثبيت المكتبة
```bash
npm install @clerk/clerk-react
```

---

### 2️⃣ إنشاء حساب وتطبيق Clerk
1. روح → https://dashboard.clerk.com
2. **Sign Up** بالمجاني
3. اضغط **"Create application"**
4. اسم التطبيق: `darb-ai`
5. فعّل طرق الدخول:
   - ✅ Email address
   - ✅ Password  
   - ✅ Google (OAuth)
6. اضغط **Create application**

---

### 3️⃣ احصل على المفتاح
في Clerk Dashboard:
- يسار الصفحة → **API Keys**
- انسخ **Publishable key** (يبدأ بـ `pk_test_`)

---

### 4️⃣ ملف .env محلياً
أنشئ ملف `.env` في root المشروع:
```env
REACT_APP_CLERK_PUBLISHABLE_KEY=pk_test_xxxxxxxxxxxxxxxxxx
```
> ⚠️ لا ترفع هذا الملف على GitHub (محلي فقط)

---

### 5️⃣ إعداد Netlify
1. افتح Netlify Dashboard → موقعك
2. **Site configuration** → **Environment variables**
3. أضف:
   ```
   Key:   REACT_APP_CLERK_PUBLISHABLE_KEY
   Value: pk_live_xxxxxxxxxxxxxxxxxx  ← استخدم pk_live في الإنتاج
   ```
4. اضغط **Save** ثم **Redeploy**

---

### 6️⃣ إضافة Domain في Clerk
في Clerk Dashboard → **Domains**:
- أضف: `https://your-site.netlify.app`
- أضف: `http://localhost:3000`

---

## ✅ النتيجة

| الوضع | السلوك |
|-------|--------|
| بدون `.env` | يعمل بـ Mock Auth (للاختبار) |
| مع `pk_test_` | Clerk مفعّل في التطوير |
| مع `pk_live_` | Clerk مفعّل في الإنتاج (Netlify) |

---

## 🔄 تدفق المصادقة

```
المستخدم يفتح الموقع
        ↓
ClerkProvider يفحص الـ session
        ↓
isSignedIn = false → يعرض Landing + AuthBox
isSignedIn = true  → يعرض التطبيق مباشرة
        ↓
المستخدم يسجل دخول بالبريد أو Google
        ↓
Clerk يُنشئ session آمنة
        ↓
App.jsx يكتشف isSignedIn = true → يعرض التطبيق
```

---

## 🛡️ الأمان

- ✅ كلمات المرور مشفرة بالكامل عند Clerk (لا تمر بكودك)
- ✅ الـ session محمية بـ JWT
- ✅ Google OAuth آمن بالكامل
- ✅ الـ Secret Key لا يكون أبداً في الفرونت-إند
- ✅ Netlify + Clerk = HTTPS فقط

---

## ❓ مشاكل شائعة

**"Missing Publishable Key"**
→ تأكد من ملف `.env` وأن المشروع أُعيد تشغيله بعد إضافته

**Google login لا يعمل**
→ أضف `http://localhost:3000` في Clerk → Domains

**Netlify لا يحصل على المفتاح**
→ أضف Environment Variable في Netlify Dashboard وأعد الـ Deploy
