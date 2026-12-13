
"use client";

import { useState } from "react";

const courses = [
  {
    number: "01",
    title: "أساسيات الحاسوب والشبكات",
    subtitle: "Computer & Networking Fundamentals",
    description: "ابدأ رحلتك بفهم الحاسوب والشبكات وكيفية انتقال البيانات بين الأجهزة.",
    lessons: 24,
    level: "مبتدئ",
    icon: "🌐",
    color: "bg-sky-100",
    progress: 0,
  },
  {
    number: "02",
    title: "أنظمة التشغيل وLinux",
    subtitle: "Operating Systems & Linux",
    description: "تعلم Linux وKali Linux وسطر الأوامر وإدارة الأنظمة.",
    lessons: 32,
    level: "مبتدئ",
    icon: "💻",
    color: "bg-indigo-100",
    progress: 0,
  },
  {
    number: "03",
    title: "البرمجة والأتمتة",
    subtitle: "Programming & Automation",
    description: "تعلم Python وBash واستخدم البرمجة في عالم الأمن السيبراني.",
    lessons: 28,
    level: "متوسط",
    icon: "⌨️",
    color: "bg-violet-100",
    progress: 0,
  },
  {
    number: "04",
    title: "أمن تطبيقات الويب",
    subtitle: "Web Application Security",
    description: "افهم بنية الويب وتعلم اكتشاف الثغرات ومعالجتها داخل مختبرات آمنة.",
    lessons: 35,
    level: "متوسط",
    icon: "🛡️",
    color: "bg-cyan-100",
    progress: 0,
  },
  {
    number: "05",
    title: "اختبار الاختراق الأخلاقي",
    subtitle: "Ethical Penetration Testing",
    description: "تعرف على منهجيات اختبار الاختراق وتحليل المخاطر وكتابة التقارير.",
    lessons: 40,
    level: "متقدم",
    icon: "🔍",
    color: "bg-amber-100",
    progress: 0,
  },
  {
    number: "06",
    title: "أمن الشبكات اللاسلكية",
    subtitle: "Wireless Security",
    description: "تعلم حماية شبكات Wi-Fi وفهم بروتوكولات الاتصال اللاسلكي.",
    lessons: 22,
    level: "متوسط",
    icon: "📡",
    color: "bg-emerald-100",
    progress: 0,
  },
];

const menu = [
  { label: "الرئيسية", icon: "⌂", id: "home" },
  { label: "المسارات التعليمية", icon: "▤", id: "courses" },
  { label: "الاختبارات", icon: "📝", id: "quiz" },
  { label: "المختبر العملي", icon: "⌘", id: "lab" },
  { label: "التحديات", icon: "⚡", id: "challenges" },
  { label: "إنجازاتي", icon: "🏆", id: "achievements" },
      { label: "من أنا", icon: "👤", id: "about" },
];

export default function Home() {
  const [active, setActive] = useState("home");
  const [search, setSearch] = useState("");
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase()) ||
    course.subtitle.toLowerCase().includes(search.toLowerCase())
  );

  const selectedCourseData = courses.find(
    (course) => course.number === selectedCourse
  );

  const currentTitle =
    menu.find((item) => item.id === active)?.label || "الرئيسية";

  function navigate(itemId: string) {
    setMobileMenu(false);

    if (itemId === "quiz") {
      window.location.href = "/quiz";
      return;
    }

    setActive(itemId);
    setSelectedCourse(null);
  }

function openCourse(courseNumber: string) {
  const routes: Record<string, string> = {
    "01": "/learn",
    "02": "/operating-systems",
    "03": "/programming-automation",
    "04": "/web-application-security",
    "05": "/ethical-hacking",
    "06": "/wireless-security",
  };

  const route = routes[courseNumber];

  if (route) {
    window.location.href = route;
  }
}

  return (
    <main dir="rtl" className="min-h-screen bg-[#f5f9fc] text-[#172d46]">
      <div className="flex min-h-screen">

        {/* Sidebar */}
        <aside className={`${mobileMenu ? "flex" : "hidden"} lg:flex fixed lg:sticky top-0 right-0 z-40 h-screen w-[270px] shrink-0 flex-col border-l border-slate-100 bg-white px-5 py-7`}>
          <div className="mb-10 flex items-center gap-3 px-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#13b9eb] text-xl font-black text-white shadow-lg shadow-sky-200">
              S
            </div>
            <div>
              <h1 className="text-xl font-black tracking-wide text-[#173653]">SKY</h1>
              <p className="text-[10px] font-bold tracking-[2px] text-[#13b9eb]">
                CYBER ACADEMY
              </p>
            </div>
          </div>

          <p className="mb-4 px-3 text-xs font-bold text-slate-400">
            القائمة الرئيسية
          </p>

          <nav className="flex flex-col gap-2">
            {menu.map((item) => (
              <button
                key={item.id}
                onClick={() => navigate(item.id)}
                className={`flex items-center gap-4 rounded-xl px-4 py-3.5 text-right text-sm font-bold transition-all duration-200 ${
                  active === item.id
                    ? "bg-[#e8f8fe] text-[#079dce] shadow-sm"
                    : "text-slate-500 hover:bg-slate-50 hover:text-[#079dce]"
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                {item.label}
                {active === item.id && (
                  <span className="mr-auto h-2 w-2 rounded-full bg-[#13b9eb]" />
                )}
              </button>
            ))}
          </nav>

          <div className="mt-auto rounded-2xl bg-gradient-to-br from-[#e7f8ff] to-[#f0f5ff] p-4">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-xl">
              🚀
            </div>
            <h3 className="mb-2 text-sm font-black">رحلتك تبدأ هنا!</h3>
            <p className="text-xs leading-6 text-slate-500">
              تعلم اليوم مهارة جديدة واقترب أكثر من هدفك.
            </p>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white">
              <div className="h-full w-[5%] rounded-full bg-[#13b9eb]" />
            </div>
          </div>

          <p className="mt-6 text-center text-[10px] font-semibold text-slate-300">
            SKY CYBER ACADEMY © 2026
          </p>
        </aside>

        {/* Main Content */}
        <section className="min-w-0 flex-1">

          {/* Topbar */}
          <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-100 bg-white/90 px-5 backdrop-blur-xl md:px-10">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileMenu(!mobileMenu)}
                className="rounded-xl bg-slate-50 p-2 text-xl lg:hidden"
              >
                ☰
              </button>
              <div>
                <p className="text-xs text-slate-400">SKY Cyber Academy</p>
                <p className="text-sm font-black">{currentTitle}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                aria-label="الإشعارات"
                onClick={() => alert("لا توجد إشعارات جديدة")}
                className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50 text-lg transition hover:bg-sky-50"
              >
                ♧
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#13b9eb]" />
              </button>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#dff5ff] font-black text-[#079dce]">
                S
              </div>
            </div>
          </header>

          <div className="mx-auto max-w-[1450px] px-5 py-8 md:px-10">

            {/* Home */}
            {active === "home" && (
              <>
                <section className="relative mb-8 overflow-hidden rounded-[28px] bg-gradient-to-l from-[#087fb6] via-[#0ca9dc] to-[#45c9ee] p-7 text-white shadow-xl shadow-sky-100 md:p-10">
                  <div className="pointer-events-none absolute -left-12 -top-24 h-72 w-72 rounded-full border-[35px] border-white/10" />
                  <div className="pointer-events-none absolute bottom-[-100px] left-[35%] h-64 w-64 rounded-full bg-white/10 blur-2xl" />

                  <div className="relative z-10 max-w-2xl">
                    <span className="mb-5 inline-flex rounded-full border border-white/30 bg-white/15 px-4 py-2 text-xs font-bold">
                      ✦ أهلاً بك في SKY Cyber Academy
                    </span>
                    <h2 className="mb-4 text-3xl font-black leading-relaxed md:text-4xl">
                      مستقبلك في عالم الأمن السيبراني يبدأ من هنا.
                    </h2>
                    <p className="mb-7 max-w-xl text-sm leading-8 text-white/85 md:text-base">
                      ابدأ من الصفر، تعلم خطوة بخطوة، واكتسب المهارات
                      التي تحتاجها لتصبح متخصصاً في الأمن السيبراني.
                    </p>
                    <button
                      onClick={() => navigate("courses")}
                      className="rounded-xl bg-white px-7 py-3.5 text-sm font-black text-[#078fbe] shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
                    >
                      اكتشف المسارات التعليمية ←
                    </button>
                  </div>

                  <div className="pointer-events-none absolute left-8 top-1/2 hidden -translate-y-1/2 text-[130px] opacity-20 md:block">
                    ◈
                  </div>
                </section>

                {/* Stats */}
                <div className="mb-10 grid grid-cols-2 gap-4 xl:grid-cols-4">
                  {[
                    { title: "المسارات التعليمية", value: "08+", icon: "📚", bg: "bg-sky-50" },
                    { title: "الدروس التعليمية", value: "200+", icon: "🎓", bg: "bg-indigo-50" },
                    { title: "المختبرات العملية", value: "قريباً", icon: "🧪", bg: "bg-emerald-50" },
                    { title: "رحلتك التعليمية", value: "0%", icon: "🚀", bg: "bg-amber-50" },
                  ].map((stat) => (
                    <div key={stat.title} className="rounded-2xl border border-slate-100 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg">
                      <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl text-xl ${stat.bg}`}>
                        {stat.icon}
                      </div>
                      <p className="mb-1 text-xs font-semibold text-slate-400">{stat.title}</p>
                      <p className="text-xl font-black text-[#183650]">{stat.value}</p>
                    </div>
                  ))}
                </div>

                {/* Courses */}
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-black">المسارات التعليمية</h2>
                    <p className="mt-2 text-xs text-slate-400">
                      اختر مسارك وابدأ رحلتك نحو الاحتراف.
                    </p>
                  </div>
                  <button
                    onClick={() => navigate("courses")}
                    className="text-sm font-bold text-[#079dce] hover:underline"
                  >
                    جميع المسارات ←
                  </button>
                </div>

                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {courses.slice(0, 3).map((course) => (
                    <CourseCard
                      key={course.number}
                      course={course}
                     onClick={() => openCourse(course.number)}
                    />
                  ))}
                </div>

                {/* Bottom Banner */}
                <div className="mt-9 flex flex-col items-center justify-between gap-5 rounded-2xl border border-sky-100 bg-[#eefaff] p-6 md:flex-row">
                  <div>
                    <h3 className="font-black">التعلم الحقيقي يبدأ بالتطبيق 🧪</h3>
                    <p className="mt-2 text-xs leading-6 text-slate-500">
                      استعد لتجربة المختبرات والتحديات العملية داخل الأكاديمية.
                    </p>
                  </div>
                  <button
                    onClick={() => navigate("lab")}
                    className="rounded-xl bg-[#13b9eb] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#079dce]"
                  >
                    استكشف المختبر
                  </button>
                </div>
              </>
            )}

            {/* Courses */}
            {active === "courses" && (
              <>
                <div className="mb-7">
                  <h2 className="text-2xl font-black">المسارات التعليمية</h2>
                  <p className="mt-2 text-sm text-slate-400">
                    منهج متدرج يبدأ معك من الأساسيات وصولاً إلى التخصص.
                  </p>
                </div>

                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="ابحث عن مسار تعليمي..."
                  className="mb-7 w-full rounded-xl border border-slate-200 bg-white px-5 py-4 text-sm outline-none transition focus:border-sky-400 focus:ring-4 focus:ring-sky-50"
                />

                {selectedCourseData && (
                  <div className="mb-6 rounded-2xl border border-sky-100 bg-sky-50 p-6">
                    <button
                      onClick={() => setSelectedCourse(null)}
                      className="mb-4 text-sm font-bold text-sky-700"
                    >
                      ← العودة للمسارات
                    </button>

                    <h3 className="text-xl font-black">
                      {selectedCourseData.title}
                    </h3>

                    <p className="mt-2 text-sm text-slate-500">
                      {selectedCourseData.description}
                    </p>

                    {selectedCourseData.number === "01" ? (
                      <button
                        onClick={() => window.location.href = "/learn"}
                        className="mt-5 rounded-xl bg-[#13b9eb] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#079dce]"
                      >
                        ابدأ دروس هذا المسار ←
                      </button>
                    ) : (
                      <p className="mt-4 text-xs text-slate-500">
                        محتوى هذا المسار قيد الإعداد. ستضاف الدروس والاختبارات والمختبرات عند إنتاج المنهج.
                      </p>
                    )}
                  </div>
                )}

                <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                  {filteredCourses.map((course) => (
                    <CourseCard
                      key={course.number}
                      course={course}
                      onClick={() => openCourse(course.number)}
                    />
                  ))}
                </div>

                {filteredCourses.length === 0 && (
                  <p className="rounded-xl bg-white p-8 text-center text-slate-400">
                    لم نجد مسارات مطابقة لبحثك.
                  </p>
                )}
              </>
            )}

            {/* Other Sections */}

{active === "about" && (
  <div className="mx-auto max-w-4xl space-y-6">
    <div className="rounded-3xl border border-sky-100 bg-white p-8 shadow-sm">
      <div className="mb-6 flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-sky-100 text-3xl">
          👤
        </div>
        <div>
          <p className="text-sm font-bold text-sky-500">ABOUT THE CREATOR</p>
          <h2 className="text-3xl font-black text-slate-900">من أنا؟</h2>
          <p className="font-bold text-sky-600">SKY</p>
        </div>
      </div>

      <div className="space-y-5 leading-8 text-slate-600">
        <p>
          مرحباً، أنا <strong className="text-slate-900">SKY</strong>،
          عراقي مهتم بمجال الأمن السيبراني، والاختراق الأخلاقي، والبرمجة.
        </p>
        <p>
          أسعى باستمرار إلى تطوير مهاراتي التقنية، والتعمق في فهم أنظمة
          التشغيل والشبكات والتطبيقات، واكتشاف الثغرات الأمنية والتعرف
          على طرق معالجتها وحماية الأنظمة منها.
        </p>

        <div className="border-t border-sky-100 pt-5">
          <h3 className="mb-3 text-xl font-black text-slate-900">
            لماذا أنشأت SKY Cyber Academy؟
          </h3>
          <p>
            أنشأت هذه الأكاديمية انطلاقاً من شغفي بالتقنية والأمن السيبراني،
            ورغبتي في مشاركة المعرفة وتوفير بيئة تعليمية تساعد المهتمين
            بهذا المجال على التعلم والتطبيق والتطور خطوة بخطوة.
          </p>
          <p className="mt-3">
            أؤمن أن التعلم الحقيقي لا يقتصر على قراءة المعلومات،
            بل يحتاج إلى الممارسة والتجربة المستمرة.
          </p>
        </div>

        <div className="border-t border-sky-100 pt-5">
          <h3 className="mb-3 text-xl font-black text-slate-900">رؤيتي</h3>
          <p>
            أن أساهم في نشر الوعي بالأمن السيبراني، وتسهيل الوصول
            إلى المعرفة التقنية، وتشجيع المتعلمين على بناء مهاراتهم
            بطريقة صحيحة ومسؤولة.
          </p>
        </div>
      </div>

      <div className="mt-7 rounded-2xl bg-sky-50 p-5 text-center">
        <p className="font-black tracking-widest text-sky-600">
          LEARN • PRACTICE • SECURE
        </p>
      </div>
    </div>

    <div className="rounded-3xl border border-sky-100 bg-white p-8 shadow-sm">
      <h3 className="mb-5 text-xl font-black text-slate-900">
        تواصل معي
      </h3>

      <div className="grid gap-4 sm:grid-cols-2">
        <a
          href="mailto:skyal3raqipc@gmail.com"
          className="rounded-2xl bg-sky-50 p-5 transition hover:bg-sky-100"
        >
          <p className="mb-2 text-sm font-bold text-sky-600">EMAIL</p>
          <p className="break-all font-bold text-slate-800">
            skyal3raqipc@gmail.com
          </p>
        </a>

        <a
          href="https://t.me/xl_qp"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-2xl bg-sky-50 p-5 transition hover:bg-sky-100"
        >
          <p className="mb-2 text-sm font-bold text-sky-600">TELEGRAM</p>
          <p className="font-bold text-slate-800">@xl_qp</p>
        </a>
      </div>
    </div>
  </div>
)}

            {active !== "home" && active !== "courses" && active !== "about" && (
              <div className="flex min-h-[450px] flex-col items-center justify-center rounded-3xl border border-slate-100 bg-white p-8 text-center">
                <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-sky-50 text-4xl">
                  {menu.find((item) => item.id === active)?.icon}
                </div>
                <h2 className="text-2xl font-black">{currentTitle}</h2>
                <p className="mt-3 max-w-md text-sm leading-7 text-slate-400">
                  هذا القسم ضمن خطة تطوير SKY Cyber Academy. سيتم بناء محتواه وتجهيز وظائفه التفاعلية في المراحل القادمة.
                </p>
                <button
                  onClick={() => setActive("home")}
                  className="mt-6 rounded-xl bg-[#13b9eb] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#079dce]"
                >
                  العودة للرئيسية
                </button>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}

function CourseCard({
  course,
  onClick,
}: {
  course: typeof courses[number];
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="group overflow-hidden rounded-2xl border border-slate-100 bg-white text-right shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-sky-200 hover:shadow-xl hover:shadow-sky-100/70"
    >
      <div className="p-5">
        <div className="mb-5 flex items-center justify-between">
          <div className={`flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${course.color}`}>
            {course.icon}
          </div>
          <span className="rounded-lg bg-slate-50 px-3 py-1.5 text-[10px] font-bold text-slate-500">
            {course.level}
          </span>
        </div>

        <p className="mb-2 text-[10px] font-bold tracking-wide text-[#13b9eb]">
          TRACK {course.number}
        </p>

        <h3 className="mb-2 text-base font-black leading-7 text-[#183650] group-hover:text-[#079dce]">
          {course.title}
        </h3>

        <p className="mb-3 text-[10px] text-slate-400" dir="ltr">
          {course.subtitle}
        </p>

        <p className="mb-6 min-h-[48px] text-xs leading-6 text-slate-500">
          {course.description}
        </p>

        <div className="mb-3 flex items-center justify-between text-xs">
          <span className="font-semibold text-slate-400">
            {course.lessons} درساً
          </span>
          <span className="font-bold text-[#079dce]">
            {course.number === "01" ? "ابدأ التعلم ←" : "عرض التفاصيل ←"}
          </span>
        </div>

        <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-[#13b9eb]"
            style={{ width: `${course.progress}%` }}
          />
        </div>
      </div>
    </button>
  );
}
