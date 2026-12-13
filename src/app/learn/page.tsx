
"use client";

import { useEffect, useState } from "react";

type Lesson = {
  title: string;
  duration: string;
  description: string;
  content: string[];
};

type Module = {
  title: string;
  description: string;
  lessons: Lesson[];
};

const modules: Module[] = [
  {
    title: "التعرف على عالم الحاسوب",
    description: "الأساس الذي تحتاجه قبل الدخول إلى الأمن السيبراني.",
    lessons: [
      {
        title: "ما هو الحاسوب وكيف يعمل؟",
        duration: "12 دقيقة",
        description: "تعرف على مكونات الحاسوب وطريقة عملها معاً.",
        content: [
          "الحاسوب جهاز إلكتروني يستقبل البيانات ويعالجها ويخزنها ثم يعرض النتائج للمستخدم.",
          "يتكون الحاسوب من أجزاء مادية Hardware وأجزاء برمجية Software. يعمل الاثنان معاً لتنفيذ المهام.",
          "من أهم المكونات: المعالج CPU، الذاكرة RAM، وحدة التخزين Storage، واللوحة الأم Motherboard.",
          "فهم هذه المكونات يساعدك لاحقاً على استيعاب طريقة عمل الأنظمة وتحليل المشكلات الأمنية."
        ]
      },
      {
        title: "المكونات المادية Hardware",
        duration: "15 دقيقة",
        description: "تعرف على القطع الأساسية داخل الحاسوب.",
        content: [
          "Hardware هو الاسم الذي نطلقه على الأجزاء المادية التي يمكن لمسها داخل الحاسوب أو خارجه.",
          "المعالج CPU ينفذ التعليمات والعمليات الحسابية والمنطقية.",
          "ذاكرة RAM تخزن البيانات مؤقتاً أثناء تشغيل البرامج، بينما تحتفظ وحدات SSD وHDD بالبيانات لفترة طويلة.",
          "اللوحة الأم Motherboard تربط المكونات وتسمح لها بالتواصل."
        ]
      },
      {
        title: "البرمجيات وأنظمة التشغيل",
        duration: "14 دقيقة",
        description: "افهم الفرق بين البرامج ونظام التشغيل.",
        content: [
          "Software هو مجموعة البرامج والتعليمات التي تخبر الحاسوب بما يجب فعله.",
          "نظام التشغيل Operating System يدير موارد الجهاز ويقدم بيئة لتشغيل التطبيقات.",
          "من أشهر أنظمة التشغيل Windows وLinux وmacOS.",
          "في الأمن السيبراني ستتعامل باستمرار مع أنظمة التشغيل لفهم السلوك وتحليل المشكلات."
        ]
      }
    ]
  },
  {
    title: "مقدمة إلى الشبكات",
    description: "افهم كيف تتواصل الأجهزة وتتبادل المعلومات.",
    lessons: [
      {
        title: "ما هي شبكة الحاسوب؟",
        duration: "13 دقيقة",
        description: "مفهوم الشبكات وأهميتها.",
        content: [
          "شبكة الحاسوب هي مجموعة أجهزة متصلة ببعضها لتبادل البيانات والموارد.",
          "قد تكون الشبكة صغيرة داخل المنزل أو كبيرة تربط مؤسسات ودولاً مختلفة.",
          "تساعد الشبكات على مشاركة الملفات والطابعات والاتصال بالإنترنت.",
          "فهم الشبكات هو أحد أهم الأسس التي يحتاجها متخصص الأمن السيبراني."
        ]
      },
      {
        title: "أنواع الشبكات LAN وWAN",
        duration: "12 دقيقة",
        description: "تعرف على أنواع الشبكات واستخداماتها.",
        content: [
          "LAN تعني Local Area Network وهي شبكة محلية ضمن مساحة محدودة مثل المنزل أو المدرسة.",
          "WAN تعني Wide Area Network وهي شبكة واسعة تربط مواقع جغرافية متباعدة.",
          "الإنترنت مثال ضخم على شبكة عالمية تربط ملايين الشبكات والأجهزة.",
          "اختيار نوع الشبكة يعتمد على المساحة والاحتياجات وطبيعة الاستخدام."
        ]
      },
      {
        title: "كيف تنتقل البيانات؟",
        duration: "16 دقيقة",
        description: "مقدمة عن إرسال واستقبال البيانات.",
        content: [
          "عندما ترسل رسالة أو تفتح موقعاً، تنتقل البيانات عبر الشبكة بين جهازك والوجهة المطلوبة.",
          "تُقسم البيانات غالباً إلى أجزاء صغيرة تسمى Packets.",
          "تحتوي الحزم على معلومات تساعد في توجيهها إلى وجهتها.",
          "تساعد البروتوكولات الشبكية على تنظيم عملية التواصل بين الأجهزة."
        ]
      }
    ]
  },
  {
    title: "عناوين الشبكات والبروتوكولات",
    description: "تعلم المفاهيم الأساسية التي تقوم عليها الاتصالات.",
    lessons: [
      {
        title: "ما هو عنوان IP؟",
        duration: "15 دقيقة",
        description: "كيف يتم التعرف على الأجهزة داخل الشبكة.",
        content: [
          "عنوان IP هو عنوان منطقي يستخدم لتحديد واجهة جهاز على شبكة تعتمد بروتوكول الإنترنت.",
          "يوجد IPv4 وIPv6، ولكل منهما طريقة مختلفة لتمثيل العناوين.",
          "مثال على عنوان IPv4: 192.168.1.10.",
          "ستحتاج إلى فهم عناوين IP عند دراسة الشبكات وتحليل حركة البيانات."
        ]
      },
      {
        title: "عنوان MAC",
        duration: "11 دقيقة",
        description: "تعرف على العنوان المرتبط بواجهة الشبكة.",
        content: [
          "MAC Address هو معرّف يستخدم على مستوى طبقة ربط البيانات لواجهة الشبكة.",
          "يظهر عادة بصيغة ست مجموعات من الأرقام والحروف بالنظام الست عشري.",
          "يختلف دوره عن عنوان IP، فكل واحد يعمل ضمن مستوى مختلف من الاتصال.",
          "فهم الفرق بينهما مهم لتحليل الشبكات وتشخيص المشكلات."
        ]
      },
      {
        title: "DNS وDHCP",
        duration: "17 دقيقة",
        description: "خدمات أساسية تجعل الشبكات أسهل في الاستخدام.",
        content: [
          "DNS يحول أسماء النطاقات مثل example.com إلى عناوين IP يمكن للأجهزة استخدامها.",
          "DHCP يساعد على توزيع إعدادات الشبكة وعناوين IP تلقائياً على الأجهزة.",
          "بدون هذه الخدمات ستصبح إدارة الشبكات واستخدام الإنترنت أكثر تعقيداً.",
          "ستتعلم لاحقاً كيف تفحص هذه الخدمات وتتعرف على أخطائها."
        ]
      }
    ]
  },
  {
    title: "بنية الشبكات ونموذج OSI",
    description: "افهم الطبقات التي تنظم الاتصال بين الأنظمة.",
    lessons: [
      {
        title: "مقدمة إلى نموذج OSI",
        duration: "15 دقيقة",
        description: "لماذا نقسم الاتصال الشبكي إلى طبقات؟",
        content: [
          "نموذج OSI إطار تعليمي يقسم عملية الاتصال الشبكي إلى سبع طبقات.",
          "يساعد هذا النموذج على فهم وظائف الشبكة وتنظيم عملية استكشاف الأخطاء.",
          "الطبقات هي Physical وData Link وNetwork وTransport وSession وPresentation وApplication.",
          "سنفصل وظيفة كل طبقة في الدروس القادمة."
        ]
      },
      {
        title: "طبقات OSI من الأولى إلى الرابعة",
        duration: "18 دقيقة",
        description: "الطبقات المادية وربط البيانات والشبكة والنقل.",
        content: [
          "Physical مسؤولة عن نقل البتات عبر الوسط المادي.",
          "Data Link تهتم بإطارات البيانات والاتصال ضمن الشبكة المحلية.",
          "Network تتعامل مع التوجيه والعناوين المنطقية.",
          "Transport توفر آليات نقل البيانات بين التطبيقات مثل TCP وUDP."
        ]
      },
      {
        title: "طبقات OSI من الخامسة إلى السابعة",
        duration: "16 دقيقة",
        description: "الطبقات العليا والتعامل مع التطبيقات.",
        content: [
          "Session تهتم بتنظيم جلسات الاتصال.",
          "Presentation تتعامل مع تمثيل البيانات وتنسيقها.",
          "Application تمثل الطبقة الأقرب إلى التطبيقات والخدمات التي يستخدمها المستخدم.",
          "يساعد فهم الطبقات السبع على تحديد مكان المشكلة عند تحليل اتصال شبكي."
        ]
      }
    ]
  },
  {
    title: "أدوات الشبكات الأساسية",
    description: "ابدأ بالتعرف على الأدوات المستخدمة في الفحص والتشخيص.",
    lessons: [
      {
        title: "مقدمة إلى سطر الأوامر",
        duration: "12 دقيقة",
        description: "التعامل الأول مع Terminal وCMD.",
        content: [
          "سطر الأوامر يوفر طريقة للتفاعل مع نظام التشغيل باستخدام النصوص والأوامر.",
          "في Windows يمكنك استخدام CMD أو PowerShell.",
          "في Linux ستستخدم Terminal وأدوات مثل Bash.",
          "سنستخدم الأوامر في مختبرات تعليمية على أجهزتنا وبيئاتنا المصرح بها."
        ]
      },
      {
        title: "أوامر فحص الشبكة",
        duration: "18 دقيقة",
        description: "تعرف على أدوات تشخيص الاتصال.",
        content: [
          "أمر ping يساعد على اختبار إمكانية الوصول إلى وجهة شبكية.",
          "أمر ipconfig في Windows يعرض معلومات إعدادات الشبكة.",
          "أمر tracert يساعد على استعراض المسار الذي تسلكه الحزم.",
          "استخدم هذه الأدوات على جهازك أو شبكة لديك إذن بفحصها."
        ]
      },
      {
        title: "مراجعة واختبار الوحدة",
        duration: "10 دقائق",
        description: "راجع المفاهيم الأساسية قبل الانتقال للمرحلة التالية.",
        content: [
          "راجع الفرق بين Hardware وSoftware.",
          "تأكد من فهم الفرق بين LAN وWAN.",
          "راجع وظائف IP وMAC وDNS وDHCP.",
          "اختبر فهمك لنموذج OSI قبل الانتقال إلى المسار التالي."
        ]
      }
    ]
  }
];

export default function LearnPage() {
 const [activeModule, setActiveModule] = useState(0);
const [activeLesson, setActiveLesson] = useState(0);
const [completed, setCompleted] = useState<string[]>([]);
const [savedLoaded, setSavedLoaded] = useState(false);

useEffect(() => {
  try {
    const saved = localStorage.getItem("sky_completed_lessons");

    if (saved) {
      const parsed = JSON.parse(saved);

      if (Array.isArray(parsed)) {
        setCompleted(
          parsed.filter(
            (item): item is string =>
              typeof item === "string" &&
              /^\d+-\d+$/.test(item) &&
              (() => {
                const [moduleIndex, lessonIndex] = item.split("-").map(Number);
                return (
                  moduleIndex >= 0 &&
                  moduleIndex < modules.length &&
                  lessonIndex >= 0 &&
                  lessonIndex < modules[moduleIndex].lessons.length
                );
              })()
          )
        );
      }
    }
  } catch {
    console.error("تعذر تحميل تقدم الطالب");
  }

  setSavedLoaded(true);
}, []);

useEffect(() => {
  if (!savedLoaded) return;

  localStorage.setItem(
    "sky_completed_lessons",
    JSON.stringify(completed)
  );
}, [completed, savedLoaded]);

  const totalLessons = modules.reduce(
    (sum, module) => sum + module.lessons.length,
    0
  );

  const progress = Math.round((completed.length / totalLessons) * 100);
  const lesson = modules[activeModule].lessons[activeLesson];
  const lessonKey = `${activeModule}-${activeLesson}`;
  const isCompleted = completed.includes(lessonKey);

  function toggleComplete() {
    setCompleted((previous) =>
      previous.includes(lessonKey)
        ? previous.filter((item) => item !== lessonKey)
        : [...previous, lessonKey]
    );
  }

  function nextLesson() {
    if (activeLesson < modules[activeModule].lessons.length - 1) {
      setActiveLesson(activeLesson + 1);
    } else if (activeModule < modules.length - 1) {
      setActiveModule(activeModule + 1);
      setActiveLesson(0);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <main dir="rtl" className="min-h-screen bg-[#f5f9fc] text-[#173650]">
      <header className="sticky top-0 z-20 border-b border-slate-100 bg-white/95 px-5 py-4 backdrop-blur md:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <a href="/" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#13b9eb] text-xl font-black text-white">S</span>
            <span>
              <span className="block text-lg font-black">SKY</span>
              <span className="block text-[9px] font-bold tracking-[2px] text-sky-500">CYBER ACADEMY</span>
            </span>
          </a>
          <a href="/" className="rounded-xl bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-500 transition hover:bg-sky-50 hover:text-sky-600">
            العودة للرئيسية ←
          </a>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 lg:grid-cols-[340px_1fr] md:px-10">
        <aside className="h-fit rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
          <div className="mb-5">
            <span className="rounded-full bg-sky-50 px-3 py-1.5 text-[10px] font-black text-sky-600">المسار الأول</span>
            <h1 className="mt-4 text-xl font-black">أساسيات الحاسوب والشبكات</h1>
            <p className="mt-2 text-xs leading-6 text-slate-400">Computer & Networking Fundamentals</p>
          </div>

          <div className="mb-6 rounded-2xl bg-[#effaff] p-4">
            <div className="mb-2 flex items-center justify-between text-xs font-bold">
              <span>تقدمك في المسار</span>
              <span className="text-sky-600">{progress}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white">
              <div className="h-full rounded-full bg-[#13b9eb] transition-all" style={{ width: `${progress}%` }} />
            </div>
            <p className="mt-2 text-[10px] text-slate-400">{completed.length} من {totalLessons} درس مكتمل</p>
          </div>

          <h2 className="mb-3 text-xs font-black text-slate-400">محتويات المسار</h2>

          <div className="space-y-3">
            {modules.map((module, moduleIndex) => {
              const moduleCompleted = module.lessons.filter((_, lessonIndex) =>
                completed.includes(`${moduleIndex}-${lessonIndex}`)
              ).length;

              const expanded = activeModule === moduleIndex;

              return (
                <div key={module.title} className="overflow-hidden rounded-2xl border border-slate-100">
                  <button
                    onClick={() => {
                      setActiveModule(moduleIndex);
                      setActiveLesson(0);
                    }}
                    className={`w-full p-4 text-right transition ${expanded ? "bg-sky-50" : "bg-white hover:bg-slate-50"}`}
                  >
                    <div className="flex items-start gap-3">
                      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-black ${expanded ? "bg-sky-500 text-white" : "bg-slate-100 text-slate-500"}`}>
                        {String(moduleIndex + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs font-black leading-6">{module.title}</span>
                        <span className="mt-1 block text-[10px] text-slate-400">{module.lessons.length} دروس · {moduleCompleted} مكتمل</span>
                      </span>
                      <span className="text-slate-400">{expanded ? "−" : "+"}</span>
                    </div>
                  </button>

                  {expanded && (
                    <div className="space-y-1 border-t border-slate-100 p-2">
                      {module.lessons.map((item, lessonIndex) => {
                        const key = `${moduleIndex}-${lessonIndex}`;
                        const selected = activeModule === moduleIndex && activeLesson === lessonIndex;

                        return (
                          <button
                            key={item.title}
                            onClick={() => setActiveLesson(lessonIndex)}
                            className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-right transition ${selected ? "bg-[#e8f8fe] text-sky-700" : "text-slate-500 hover:bg-slate-50"}`}
                          >
                            <span className="text-sm">{completed.includes(key) ? "✓" : "▶"}</span>
                            <span className="min-w-0 flex-1 text-xs font-semibold leading-5">{item.title}</span>
                            <span className="text-[9px] text-slate-400">{item.duration}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>

        <section className="min-w-0">
          <div className="mb-6 rounded-3xl bg-gradient-to-l from-[#087fb6] to-[#35c5eb] p-7 text-white md:p-9">
            <p className="mb-3 text-xs font-bold text-white/75">SKY LEARNING EXPERIENCE</p>
            <h2 className="text-2xl font-black leading-relaxed md:text-3xl">كل مهارة جديدة تقربك من الاحتراف.</h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-white/80">تعلم المفاهيم، افهم طريقة عمل التقنيات، وطبّق معرفتك خطوة بخطوة.</p>
          </div>

          <article className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm md:p-9">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-full bg-sky-50 px-3 py-2 text-[10px] font-black text-sky-600">
                الوحدة {activeModule + 1} · الدرس {activeLesson + 1}
              </span>
              <span className="text-xs font-semibold text-slate-400">◷ {lesson.duration}</span>
            </div>

            <h2 className="text-2xl font-black leading-relaxed md:text-3xl">{lesson.title}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-400">{lesson.description}</p>

            <div className="my-8 flex min-h-40 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#e5f8ff] to-[#f2f5ff]">
              <div className="text-center">
                <div className="text-6xl">🌐</div>
                <p className="mt-4 text-xs font-bold tracking-widest text-sky-600">SKY LEARNING</p>
              </div>
            </div>

            <div className="space-y-5">
              <h3 className="border-r-4 border-sky-400 pr-3 text-lg font-black">شرح الدرس</h3>
              {lesson.content.map((paragraph, index) => (
                <div key={index} className="flex gap-3">
                  <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-xs font-black text-sky-600">{index + 1}</span>
                  <p className="text-sm leading-8 text-slate-600">{paragraph}</p>
                </div>
              ))}
            </div>

            <div className="mt-9 rounded-2xl border border-sky-100 bg-[#f1fbff] p-5">
              <p className="text-sm font-black text-sky-800">💡 تذكر</p>
              <p className="mt-2 text-xs leading-7 text-slate-500">لا تتعجل في التعلم. افهم الفكرة أولاً، ثم انتقل إلى التطبيق العملي. كل درس هو خطوة جديدة في رحلتك.</p>
            </div>

            <div className="mt-8 flex flex-col justify-between gap-3 border-t border-slate-100 pt-6 sm:flex-row">
              <button
                onClick={toggleComplete}
                className={`rounded-xl px-6 py-3.5 text-sm font-black transition ${isCompleted ? "border border-emerald-200 bg-emerald-50 text-emerald-700" : "bg-[#13b9eb] text-white hover:bg-[#079dce]"}`}
              >
                {isCompleted ? "✓ تم إكمال الدرس" : "✓ علّم الدرس كمكتمل"}
              </button>
              <button
                onClick={nextLesson}
                disabled={activeModule === modules.length - 1 && activeLesson === modules[activeModule].lessons.length - 1}
                className="rounded-xl bg-slate-100 px-6 py-3.5 text-sm font-bold text-slate-600 transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-40"
              >
                الدرس التالي ←
              </button>
            </div>
          </article>

          <p className="mt-5 text-center text-[10px] text-slate-400">المحتوى التعليمي في هذه النسخة أولي، وسيتم تطوير الشروحات والرسوم والتطبيقات والاختبارات تدريجياً.</p>
        </section>
      </div>
    </main>
  );
}
