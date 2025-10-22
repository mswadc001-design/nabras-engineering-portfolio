# توثيق مشروع بورتفوليو نبراس التصميم الهندسي

## المحتويات
1. [مقدمة عن المشروع](#مقدمة-عن-المشروع)
2. [المتطلبات والمتطلبات المسبقة](#المتطلبات-والمتطلبات-المسبقة)
3. [خطوات الإعداد والتثبيت](#خطوات-الإعداد-والتثبيت)
4. [هيكل المشروع](#هيكل-المشروع)
5. [الأكواد الرئيسية](#الأكواد-الرئيسية)
6. [إنشاء ملف PDF](#إنشاء-ملف-pdf)
7. [النشر على منصات مجانية](#النشر-على-منصات-مجانية)
8. [الصيانة والتحديثات](#الصيانة-والتحديثات)

---

## مقدمة عن المشروع

**اسم المشروع:** نبراس التصميم الهندسي - بورتفوليو

**الوصف:** موقع ويب احترافي لعرض خدمات مجموعة نبراس التصميم الهندسي، وهي مجموعة متخصصة من المهندسين الفريلانسر يقدمون خدمات هندسية شاملة تشمل:

- التصميم الإنشائي
- التصميم المعماري
- الديكور الداخلي
- شوب دروينج (رسومات تنفيذية)
- حصر الكميات

**الهدف:** توفير منصة احترافية لعرض الخدمات والمشاريع السابقة وتسهيل التواصل مع العملاء المحتملين.

---

## المتطلبات والمتطلبات المسبقة

### المتطلبات البرمجية

| المتطلب | الإصدار | الوصف |
|---------|---------|-------|
| Node.js | 22.13.0 أو أحدث | بيئة تشغيل JavaScript |
| npm أو pnpm | آخر إصدار | مدير الحزم |
| React | 19.0+ | مكتبة واجهة المستخدم |
| Tailwind CSS | 4.0+ | إطار عمل التصميم |
| TypeScript | آخر إصدار | لغة البرمجة المستخدمة |

### المتطلبات الإضافية

- Python 3.11+ (لإنشاء ملف PDF)
- مكتبة reportlab (للعمل مع PDF)
- حساب على منصة استضافة مجانية (مثل Vercel أو Netlify)

---

## خطوات الإعداد والتثبيت

### الخطوة 1: استنساخ المشروع أو إنشاء مجلد جديد

```bash
# إنشاء مجلد المشروع
mkdir nabras_engineering_portfolio
cd nabras_engineering_portfolio
```

### الخطوة 2: تثبيت المتطلبات

```bash
# تثبيت Node.js والمتطلبات
npm install
# أو باستخدام pnpm
pnpm install
```

### الخطوة 3: تثبيت Python والمكتبات المطلوبة

```bash
# تثبيت reportlab
pip install reportlab

# تثبيت المكتبات الأخرى المطلوبة
pip install pillow
```

### الخطوة 4: تشغيل خادم التطوير

```bash
# بدء خادم التطوير
npm run dev
# أو
pnpm dev
```

سيكون الموقع متاحاً على `http://localhost:3000`

---

## هيكل المشروع

```
nabras_engineering_portfolio/
├── client/
│   ├── public/
│   │   ├── nabras_portfolio.pdf      # ملف PDF البورتفوليو
│   │   └── ...                        # ملفات ثابتة أخرى
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.tsx              # صفحة الرئيسية
│   │   │   └── NotFound.tsx           # صفحة الخطأ 404
│   │   ├── components/
│   │   │   ├── ui/                   # مكونات shadcn/ui
│   │   │   ├── ErrorBoundary.tsx     # معالج الأخطاء
│   │   │   └── ...
│   │   ├── contexts/
│   │   │   └── ThemeContext.tsx      # سياق المظهر
│   │   ├── lib/
│   │   │   └── utils.ts              # دوال مساعدة
│   │   ├── App.tsx                   # المكون الرئيسي
│   │   ├── main.tsx                  # نقطة الدخول
│   │   └── index.css                 # الأنماط العامة
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── server/                            # ملفات الخادم (إن وجدت)
├── shared/                            # ملفات مشتركة
├── DOCUMENTATION.md                   # هذا الملف
└── README.md
```

---

## الأكواد الرئيسية

### 1. صفحة الرئيسية (Home.tsx)

الصفحة الرئيسية تتضمن الأقسام التالية:

#### أ. رأس الصفحة (Header)

```tsx
<header className="sticky top-0 z-50 bg-white shadow-sm">
  <div className="container mx-auto px-4 py-4 flex justify-between items-center">
    <div className="flex items-center gap-2">
      <span className="text-2xl font-bold text-blue-600">🏛️</span>
      <h1 className="text-xl font-bold text-slate-900">نبراس التصميم الهندسي</h1>
    </div>
    <nav className="hidden md:flex gap-6">
      <a href="#services" className="text-slate-600 hover:text-blue-600 transition">الخدمات</a>
      <a href="#projects" className="text-slate-600 hover:text-blue-600 transition">المشاريع</a>
      <a href="#contact" className="text-slate-600 hover:text-blue-600 transition">التواصل</a>
    </nav>
  </div>
</header>
```

#### ب. قسم البطل (Hero Section)

```tsx
<section className="container mx-auto px-4 py-20 text-center">
  <div className="max-w-3xl mx-auto">
    <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
      حلول هندسية متكاملة
    </h2>
    <p className="text-xl text-slate-600 mb-8">
      مجموعة متخصصة من المهندسين الفريلانسر توفر خدمات هندسية شاملة من التصميم إلى التنفيذ
    </p>
    <div className="flex gap-4 justify-center flex-wrap">
      <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
        استعرض الخدمات <ArrowRight className="mr-2 h-4 w-4" />
      </Button>
      <Button size="lg" variant="outline">
        <Download className="mr-2 h-4 w-4" /> تحميل البروفايل
      </Button>
    </div>
  </div>
</section>
```

#### ج. قسم الخدمات (Services Section)

```tsx
const services = [
  {
    id: 1,
    title: "التصميم الإنشائي",
    description: "تصاميم إنشائية متقدمة وفقاً للمعايير الهندسية العالمية",
    icon: "🏗️",
    details: "حسابات الأحمال، تصميم الأساسات، الأعمدة والكمرات"
  },
  {
    id: 2,
    title: "التصميم المعماري",
    description: "تصاميم معمارية حديثة وعملية تجمع بين الجمال والوظيفة",
    icon: "🏢",
    details: "التخطيط المعماري، الواجهات، التصاميم الداخلية"
  },
  // ... خدمات أخرى
];

<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
  {services.map((service) => (
    <Card key={service.id} className="cursor-pointer hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="text-4xl mb-4">{service.icon}</div>
        <CardTitle>{service.title}</CardTitle>
        <CardDescription>{service.description}</CardDescription>
      </CardHeader>
    </Card>
  ))}
</div>
```

#### د. قسم المشاريع (Projects Section)

```tsx
const projects = [
  {
    id: 1,
    title: "مشروع سكني متعدد الطوابق",
    category: "تصميم إنشائي ومعماري",
    image: "🏘️",
    description: "مبنى سكني 8 طوابق مع تصاميم إنشائية متقدمة"
  },
  // ... مشاريع أخرى
];

<div className="grid md:grid-cols-3 gap-8">
  {projects.map((project) => (
    <Card key={project.id} className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="bg-gradient-to-br from-blue-100 to-blue-50 h-48 flex items-center justify-center text-6xl">
        {project.image}
      </div>
      <CardHeader>
        <CardTitle>{project.title}</CardTitle>
        <CardDescription>{project.category}</CardDescription>
      </CardHeader>
    </Card>
  ))}
</div>
```

#### هـ. قسم التواصل (Contact Section)

```tsx
<section id="contact" className="bg-slate-900 text-white py-20">
  <div className="container mx-auto px-4">
    <h2 className="text-3xl font-bold mb-12 text-center">تواصل معنا</h2>
    <div className="grid md:grid-cols-3 gap-8 mb-12">
      <Card className="bg-slate-800 border-slate-700">
        <CardHeader>
          <Phone className="h-8 w-8 text-blue-400 mb-4" />
          <CardTitle className="text-white">الهاتف</CardTitle>
        </CardHeader>
        <CardContent className="text-slate-300">
          +966 50 123 4567
        </CardContent>
      </Card>
      {/* بطاقات أخرى للبريد والموقع */}
    </div>
  </div>
</section>
```

### 2. ملف App.tsx

```tsx
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
```

---

## إنشاء ملف PDF

### كود Python لإنشاء ملف PDF ديناميكي

```python
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, Table, TableStyle
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_RIGHT
from datetime import datetime
import os

# إعدادات الملف
pdf_path = "client/public/nabras_portfolio.pdf"
os.makedirs(os.path.dirname(pdf_path), exist_ok=True)

# إنشاء المستند
doc = SimpleDocTemplate(pdf_path, pagesize=A4, rightMargin=0.5*inch, leftMargin=0.5*inch,
                        topMargin=0.5*inch, bottomMargin=0.5*inch)

# قائمة العناصر
elements = []

# الأنماط
styles = getSampleStyleSheet()
title_style = ParagraphStyle(
    'CustomTitle',
    parent=styles['Heading1'],
    fontSize=28,
    textColor=colors.HexColor('#1e40af'),
    spaceAfter=12,
    alignment=TA_CENTER,
    fontName='Helvetica-Bold'
)

heading_style = ParagraphStyle(
    'CustomHeading',
    parent=styles['Heading2'],
    fontSize=16,
    textColor=colors.HexColor('#1e40af'),
    spaceAfter=12,
    spaceBefore=12,
    fontName='Helvetica-Bold'
)

body_style = ParagraphStyle(
    'CustomBody',
    parent=styles['BodyText'],
    fontSize=11,
    alignment=TA_RIGHT,
    fontName='Helvetica'
)

# الصفحة الأولى - الغلاف
elements.append(Spacer(1, 1.5*inch))
elements.append(Paragraph("نبراس التصميم الهندسي", title_style))
elements.append(Spacer(1, 0.3*inch))
elements.append(Paragraph("مجموعة متخصصة في الاستشارات الهندسية والتصاميم", 
                         ParagraphStyle('subtitle', parent=styles['Normal'], fontSize=14, 
                                      alignment=TA_CENTER, textColor=colors.HexColor('#475569'))))

# معلومات الاتصال
contact_data = [
    ['الهاتف:', '+966 50 123 4567'],
    ['البريد الإلكتروني:', 'info@nabras-eng.com'],
    ['الموقع:', 'الرياض، المملكة العربية السعودية']
]

contact_table = Table(contact_data, colWidths=[2*inch, 3*inch])
contact_table.setStyle(TableStyle([
    ('ALIGN', (0, 0), (-1, -1), 'RIGHT'),
    ('FONTNAME', (0, 0), (0, -1), 'Helvetica-Bold'),
    ('FONTSIZE', (0, 0), (-1, -1), 11),
    ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#e2e8f0')),
    ('PADDING', (0, 0), (-1, -1), 8),
]))

elements.append(contact_table)

# بناء الملف
doc.build(elements)
print(f"✅ تم إنشاء ملف PDF بنجاح: {pdf_path}")
```

### خطوات تشغيل كود PDF

```bash
# 1. تثبيت المكتبات المطلوبة
pip install reportlab pillow

# 2. حفظ الكود في ملف (مثل create_pdf.py)
python create_pdf.py

# 3. سيتم إنشاء الملف في client/public/nabras_portfolio.pdf
```

---

## النشر على منصات مجانية

### الخيار 1: Vercel (الخيار الموصى به)

**المميزات:**
- استضافة مجانية للمشاريع الثابتة
- نشر تلقائي من GitHub
- سرعة عالية وموثوقية

**خطوات النشر:**

1. **إنشاء حساب على Vercel:**
   - اذهب إلى https://vercel.com
   - اضغط على "Sign Up"
   - اختر "GitHub" للتسجيل السريع

2. **ربط المشروع:**
   - انقر على "New Project"
   - اختر مستودع GitHub الخاص بك
   - اختر "nabras_engineering_portfolio"

3. **إعدادات النشر:**
   - Framework: "Other"
   - Build Command: `npm run build` أو `pnpm build`
   - Output Directory: `dist`

4. **النشر:**
   - انقر على "Deploy"
   - سيتم نشر الموقع تلقائياً

### الخيار 2: Netlify

**المميزات:**
- استضافة مجانية وسهلة
- نشر سريع
- دعم متميز

**خطوات النشر:**

1. **إنشاء حساب:**
   - اذهب إلى https://netlify.com
   - اضغط على "Sign up"

2. **ربط المشروع:**
   - اختر "New site from Git"
   - اختر GitHub وربط الحساب
   - اختر المستودع

3. **إعدادات البناء:**
   - Build command: `npm run build`
   - Publish directory: `dist`

4. **النشر:**
   - انقر على "Deploy site"

### الخيار 3: GitHub Pages

**المميزات:**
- مجاني تماماً
- مدمج مع GitHub

**خطوات النشر:**

1. **إضافة ملف workflow:**

```yaml
# .github/workflows/deploy.yml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '22'
      
      - name: Install dependencies
        run: npm install
      
      - name: Build
        run: npm run build
      
      - name: Deploy
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

2. **تفعيل GitHub Pages:**
   - اذهب إلى Settings → Pages
   - اختر "gh-pages" كـ source branch

---

## الصيانة والتحديثات

### تحديث المحتوى

لتحديث معلومات الخدمات أو المشاريع، قم بتعديل ملف `Home.tsx`:

```tsx
// تحديث الخدمات
const services = [
  {
    id: 1,
    title: "اسم الخدمة الجديد",
    description: "وصف الخدمة",
    icon: "🎨",
    details: "التفاصيل"
  },
  // أضف خدمات جديدة هنا
];

// تحديث المشاريع
const projects = [
  {
    id: 1,
    title: "اسم المشروع الجديد",
    category: "التصنيف",
    image: "🏘️",
    description: "وصف المشروع"
  },
  // أضف مشاريع جديدة هنا
];
```

### تحديث معلومات الاتصال

```tsx
// في قسم Contact
<CardContent className="text-slate-300">
  +966 50 123 4567  {/* تحديث رقم الهاتف */}
</CardContent>

<CardContent className="text-slate-300">
  info@nabras-eng.com  {/* تحديث البريد الإلكتروني */}
</CardContent>
```

### تحديث ملف PDF

لتحديث ملف PDF، قم بتعديل كود Python وتشغيله مجدداً:

```bash
python create_pdf.py
```

---

## نصائح إضافية

### 1. تحسين محركات البحث (SEO)

أضف meta tags في `index.html`:

```html
<meta name="description" content="نبراس التصميم الهندسي - خدمات هندسية متكاملة">
<meta name="keywords" content="هندسة, تصميم, معماري, فريلانسر">
<meta name="author" content="نبراس التصميم الهندسي">
```

### 2. تحسين الأداء

- استخدم الصور المضغوطة
- قلل حجم الملفات
- استخدم lazy loading للصور

### 3. الأمان

- استخدم HTTPS (توفره منصات الاستضافة المجانية)
- تحديث المكتبات بانتظام
- استخدم متغيرات البيئة للمعلومات الحساسة

---

## الخلاصة

تم إنشاء بورتفوليو احترافي لمجموعة نبراس التصميم الهندسي يتضمن:

✅ موقع ويب تفاعلي وحديث
✅ ملف PDF ديناميكي للبورتفوليو
✅ تصميم متجاوب يعمل على جميع الأجهزة
✅ سهولة التحديث والصيانة
✅ إمكانية النشر على منصات مجانية

للمزيد من المساعدة أو الاستفسارات، يرجى التواصل مع فريق الدعم.

---

**آخر تحديث:** 22 أكتوبر 2024
**الإصدار:** 1.0

