# دليل رفع المشروع لايف (Vercel + Railway Deployment Guide) 🚀🌐

اختيارك **(Next.js على Vercel + FastAPI على Railway)** هو الخيار المثالي والقياسي (Best Practice) في الصناعة لمثل هذه المشاريع!

---

## 🏗️ البنية العامة للنشر السحابي (Cloud Architecture):

```
+-----------------------------+               +-----------------------------------+
|  Frontend (Vercel)          |   REST APIs   |  Backend (Railway / Cloud)        |
|  Next.js 15 App Router      | ------------> |  FastAPI + Multi-Agents           |
|  https://careauth.vercel.app|               |  https://careauth-api.railway.app |
+-----------------------------+               +-----------------------------------+
                                                               |
                                                  +------------+------------+
                                                  |                         |
                                            SQLite (app.db)      Google Gemini API
```

---

## 🛠️ الخطوة 1: رفع الكود على GitHub (Push to GitHub)

1. أنشئ مستودعاً جديداً (New Repository) على حسابك في GitHub باسم `careauth-ai`.
2. في الـ Terminal في مسار المشروع:
```bash
git init
git add .
git commit -m "feat: complete careauth ai multi-agent system"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/careauth-ai.git
git push -u origin main
```

---

## 🚂 الخطوة 2: رفع الباك إند على Railway (Backend Deployment)

1. سجل الدخول إلى **[Railway.app](https://railway.app)** بحساب GitHub.
2. اضغط **New Project** ثم اختر **Deploy from GitHub repo**.
3. اختر مستودع `careauth-ai`.
4. اذهب إلى تبويب **Variables** في لوحة تحكم الخدمة وأضف المتغيرات التالية:
   * `GEMINI_API_KEY`: `<YOUR_GEMINI_API_KEY>`
   * `OPENAI_API_KEY`: `<YOUR_GEMINI_API_KEY>`
   * `OPENAI_BASE_URL`: `https://generativelanguage.googleapis.com/v1beta/openai/`
   * `LLM_MODEL`: `gemini-3.6-flash`
   * `EMBEDDING_MODEL`: `gemini-embedding-001`
   * `DEMO_CACHE`: `0`
   * `DATABASE_URL`: `sqlite:///./app.db`
   * `FRONTEND_ORIGIN`: `*`
5. اذهب إلى **Settings** ➡️ **Networking** واضغط **Generate Domain**.
6. ستحصل على رابط الباك إند المباشر (مثل: `https://careauth-backend.up.railway.app`).
   * تأكد من عمله بزيارة: `https://careauth-backend.up.railway.app/docs`.

---

## ▲ الخطوة 3: رفع الفرونت إند على Vercel (Frontend Deployment)

1. سجل الدخول إلى **[Vercel.com](https://vercel.com)** بحساب GitHub.
2. اضغط **Add New Project** واختر مستودع `careauth-ai`.
3. في إعدادات المشروع (Project Settings):
   * **Root Directory:** اختر مجلد `frontend` (اضغط Edit واختر `frontend`).
   * **Framework Preset:** سيتعرف عليه تلقائياً كـ `Next.js`.
4. في قسم **Environment Variables** أضف متغيراً واحداً:
   * **Key:** `NEXT_PUBLIC_API_URL`
   * **Value:** `https://careauth-backend.up.railway.app/api/v1` *(رابط الباك إند من Railway متبوعاً بـ /api/v1)*
5. اضغط **Deploy**.

---

## 🎉 تهانينا!
خلال دقيقة واحدة سيكون لديك:
* 🌐 **رابط الموقع الحي:** `https://careauth.vercel.app`
* 🔌 **رابط الباك إند الحي:** `https://careauth-backend.up.railway.app`
* 🤖 نظام الـ Multi-Agent وقاعدة البيانات يعملان سحابياً بشكل كامل!
