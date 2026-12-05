# Dual-Core Hub (Flutter Edition)

تطبيق **Dual-Core Hub** مبني بالكامل باستخدام **Flutter** و **Riverpod** لإدارة الحياة الجامعية وإدارة وكالة الذكاء الاصطناعي في بيئة واحدة متناغمة.

---

## 📂 هيكل المجلدات والملفات (Directory Structure)

```text
flutter_app/
├── pubspec.yaml                       # تبعيات المشروع وحزم التصميم والذكاء الاصطناعي
├── lib/
│   ├── main.dart                      # نقطة تشغيل التطبيق الرئيسية
│   ├── core/
│   │   ├── theme/
│   │   │   ├── app_colors.dart        # باليتة الألوان (Obsidian #050505 و Warm Orange #EA580C)
│   │   │   └── app_theme.dart         # ثيم التطبيق الداكن وخطوط Google Fonts
│   │   └── services/
│   │       └── gemini_service.dart    # ربط الذكاء الاصطناعي Gemini 2.5 Flash
│   ├── models/
│   │   ├── course_model.dart          # نموذج المقررات ونسبة الحضور والغياب
│   │   ├── meeting_model.dart         # نموذج اجتماعات العملاء واستخراج المهام
│   │   ├── flashcard_model.dart       # نموذج البطاقات التعليمية والتكرار المتباعد
│   │   └── schedule_event_model.dart  # نموذج جدول المواعيد وكاشف التعارض
│   ├── providers/
│   │   └── app_state_provider.dart    # إدارة الحالة الشاملة بـ Riverpod Notifier
│   └── screens/
│       ├── main_shell.dart            # شريط التنقل السفلي المزدوج (Bottom Nav Shell)
│       ├── daily_hub_screen.dart      # الشاشة الرئيسية والعمليات اليومية
│       ├── academic_hub_screen.dart   # لوحة تحكم الجامعة والمقررات والحضور
│       ├── agency_dashboard_screen.dart # لوحة تحكم الوكالة والأرباح واكتشافات العملاء
│       ├── scheduler_screen.dart      # التقويم المزدوج مع درع حل التعارض
│       ├── scanner_screen.dart        # ماسح المحاضرات الذكي بالكاميرا
│       ├── flashcards_screen.dart     # مراجعة البطاقات الذكية ثلاثية الأبعاد
│       ├── deep_work_timer_screen.dart# مؤقت جلسات التركيز العميق (Deep Work)
│       ├── graduation_project_screen.dart # متابعة مشروع التخرج والـ Milestones
│       └── profile_screen.dart        # الملف الشخصي وإعدادات الأنظمة السحابية
```

---

## 🚀 كيفية تشغيل المشروع على جهازك (How to Run)

### 1. المتطلبات:
- تثبيت [Flutter SDK](https://flutter.dev) (الإصدار 3.2.0 أو أحدث).
- محرر الأكواد: **VS Code** أو **Android Studio**.

### 2. خطوات التشغيل:
```bash
# 1. الدخول لمجلد المشروع
cd flutter_app

# 2. تحميل الحزم والمكتبات
flutter pub get

# 3. تشغيل التطبيق على الهاتف أو المحاكي (Emulator)
flutter run
```

---

## ✨ المميزات المضمنة في كود Flutter:
1. **تصميم Obsidian Dark الراقي**: واجهات داكنة بلمسات برتقالية دافئة وخطوط Playfair Display و Plus Jakarta Sans.
2. **شريط تنقل سفلي مزدوج**: التبديل الفوري السلس بين الأكاديمي والوكالة بدون إعادة تحميل.
3. **بطاقات ثلاثية الأبعاد بـ FlipCard**: لمحاكاة التكرار المتباعد (Spaced Repetition Flashcards).
4. **مؤقت تركيز دائري**: Circular Progress Indicator لجلسات Deep Work.
5. **خدمة Gemini AI الرسمية**: جاهزة لاستقبال الـ API Key لتلخيص المحاضرات والـ OCR وحل تعارض الجداول.
