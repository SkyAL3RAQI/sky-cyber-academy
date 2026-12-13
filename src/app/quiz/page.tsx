
"use client";

import { useEffect, useState } from "react";

const questions = [
  {
    question: "ما الوظيفة الأساسية للمعالج CPU؟",
    options: [
      "تخزين الملفات بشكل دائم",
      "تنفيذ التعليمات والعمليات",
      "عرض الصور على الشاشة",
      "توفير اتصال الإنترنت"
    ],
    correct: 1,
    explanation: "المعالج CPU ينفذ التعليمات والعمليات الحسابية والمنطقية داخل الحاسوب."
  },
  {
    question: "أي من التالي يعتبر ذاكرة مؤقتة؟",
    options: ["SSD", "HDD", "RAM", "USB"],
    correct: 2,
    explanation: "ذاكرة RAM تحتفظ بالبيانات مؤقتاً أثناء تشغيل البرامج."
  },
  {
    question: "ماذا تعني LAN؟",
    options: [
      "شبكة محلية",
      "شبكة عالمية",
      "نظام تشغيل",
      "بروتوكول تشفير"
    ],
    correct: 0,
    explanation: "LAN اختصار Local Area Network، وهي شبكة تربط الأجهزة ضمن مساحة محدودة."
  },
  {
    question: "ما وظيفة DNS؟",
    options: [
      "حذف الملفات",
      "تحويل أسماء النطاقات إلى عناوين IP",
      "زيادة سرعة المعالج",
      "توزيع الطاقة على الأجهزة"
    ],
    correct: 1,
    explanation: "DNS يساعد على ترجمة أسماء النطاقات إلى عناوين IP."
  },
  {
    question: "كم عدد طبقات نموذج OSI؟",
    options: ["4 طبقات", "5 طبقات", "6 طبقات", "7 طبقات"],
    correct: 3,
    explanation: "يتكون نموذج OSI من سبع طبقات، من Physical إلى Application."
  }
];

type QuizAttempt = {
  score: number;
  percentage: number;
  date: string;
};

const STORAGE_KEY = "sky_quiz_history";

export default function QuizPage() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [history, setHistory] = useState<QuizAttempt[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const parsed = JSON.parse(saved);

        if (Array.isArray(parsed)) {
          setHistory(parsed);
        }
      }
    } catch {
      console.error("تعذر قراءة سجل الاختبارات.");
    }
  }, []);

  const score = questions.reduce(
    (total, question, index) =>
      total + (answers[index] === question.correct ? 1 : 0),
    0
  );

  const percentage = Math.round((score / questions.length) * 100);
  const allAnswered = Object.keys(answers).length === questions.length;

  function submitQuiz() {
    const newAttempt: QuizAttempt = {
      score,
      percentage,
      date: new Date().toISOString()
    };

    try {
      const updatedHistory = [newAttempt, ...history].slice(0, 20);

      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedHistory));
      setHistory(updatedHistory);
      setSubmitted(true);
    } catch {
      alert("تعذر حفظ النتيجة. تحقق من إعدادات المتصفح.");
      setSubmitted(true);
    }
  }

  function restartQuiz() {
    setAnswers({});
    setSubmitted(false);
  }

  return (
    <main dir="rtl" className="min-h-screen bg-[#f5f9fc] px-5 py-8 text-[#173650] md:px-10">
      <div className="mx-auto max-w-4xl">

        <header className="mb-8 flex items-center justify-between">
          <a href="/" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#13b9eb] text-xl font-black text-white">S</span>
            <span>
              <span className="block text-lg font-black">SKY</span>
              <span className="block text-[9px] font-bold tracking-[2px] text-sky-500">CYBER ACADEMY</span>
            </span>
          </a>
          <a href="/learn" className="rounded-xl bg-white px-4 py-3 text-xs font-bold text-slate-500 shadow-sm hover:text-sky-600">
            العودة للدروس ←
          </a>
        </header>

        <section className="mb-7 overflow-hidden rounded-3xl bg-gradient-to-l from-[#087fb6] to-[#35c5eb] p-7 text-white md:p-9">
          <span className="rounded-full border border-white/30 bg-white/15 px-4 py-2 text-[10px] font-bold">
            SKY KNOWLEDGE CHECK
          </span>
          <h1 className="mt-5 text-3xl font-black">اختبر معلوماتك 🧠</h1>
          <p className="mt-3 text-sm leading-7 text-white/85">
            اختبر فهمك لأساسيات الحاسوب والشبكات واكتشف مستواك.
          </p>
          <div className="mt-6 flex flex-wrap gap-5 text-xs font-bold text-white/90">
            <span>📝 {questions.length} أسئلة</span>
            <span>🎯 اختيار من متعدد</span>
            <span>⚡ تصحيح فوري</span>
          </div>
        </section>

        {history.length > 0 && (
          <section className="mb-7 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-black">📊 سجل إنجازاتك</h2>
                <p className="mt-1 text-xs text-slate-400">
                  نتائجك محفوظة على هذا المتصفح
                </p>
              </div>
              <span className="rounded-xl bg-sky-50 px-3 py-2 text-xs font-black text-sky-600">
                {history.length} محاولة
              </span>
            </div>

            <div className="mt-5 space-y-3">
              {history.map((attempt, index) => (
                <div
                  key={`${attempt.date}-${index}`}
                  className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-4"
                >
                  <div>
                    <p className="text-sm font-bold">
                      {index === 0 ? "آخر محاولة" : `محاولة ${history.length - index}`}
                    </p>
                    <p className="mt-1 text-[10px] text-slate-400">
                      {new Date(attempt.date).toLocaleString("ar-IQ")}
                    </p>
                  </div>
                  <div className="text-left">
                    <p className="text-lg font-black text-sky-600">
                      {attempt.percentage}%
                    </p>
                    <p className="text-[10px] text-slate-400">
                      {attempt.score}/{questions.length} صحيحة
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {!submitted ? (
          <>
            <div className="mb-6 rounded-2xl border border-slate-100 bg-white p-5">
              <div className="mb-3 flex justify-between text-xs font-bold">
                <span>إجابتك على الأسئلة</span>
                <span className="text-sky-600">{Object.keys(answers).length} / {questions.length}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-[#13b9eb] transition-all duration-300"
                  style={{ width: `${(Object.keys(answers).length / questions.length) * 100}%` }}
                />
              </div>
            </div>

            <div className="space-y-5">
              {questions.map((question, index) => (
                <article key={index} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm md:p-7">
                  <div className="mb-5 flex items-center justify-between">
                    <span className="rounded-lg bg-sky-50 px-3 py-2 text-[10px] font-black text-sky-600">
                      السؤال {index + 1}
                    </span>
                    <span className="text-[10px] text-slate-400">سؤال {index + 1} من {questions.length}</span>
                  </div>

                  <h2 className="mb-6 text-base font-black leading-8 md:text-lg">
                    {question.question}
                  </h2>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {question.options.map((option, optionIndex) => {
                      const selected = answers[index] === optionIndex;

                      return (
                        <button
                          key={optionIndex}
                          onClick={() => setAnswers(previous => ({
                            ...previous,
                            [index]: optionIndex
                          }))}
                          className={`flex items-center gap-3 rounded-xl border p-4 text-right text-sm font-semibold transition ${
                            selected
                              ? "border-sky-400 bg-sky-50 text-sky-700 ring-2 ring-sky-100"
                              : "border-slate-100 bg-white text-slate-600 hover:border-sky-200 hover:bg-slate-50"
                          }`}
                        >
                          <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-black ${
                            selected ? "bg-sky-500 text-white" : "bg-slate-100 text-slate-500"
                          }`}>
                            {["أ", "ب", "ج", "د"][optionIndex]}
                          </span>
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </article>
              ))}
            </div>

            <button
              disabled={!allAnswered}
              onClick={submitQuiz}
              className="mt-7 w-full rounded-xl bg-[#13b9eb] px-6 py-4 text-sm font-black text-white shadow-lg shadow-sky-100 transition hover:bg-[#079dce] disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
            >
              تسليم الاختبار وعرض النتيجة
            </button>

            {!allAnswered && (
              <p className="mt-3 text-center text-xs text-slate-400">
                أجب عن جميع الأسئلة حتى تتمكن من تسليم الاختبار.
              </p>
            )}
          </>
        ) : (
          <section className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm md:p-9">
            <div className="py-5 text-center">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-sky-50 text-4xl">
                {percentage >= 80 ? "🏆" : percentage >= 60 ? "🌟" : "💪"}
              </div>
              <p className="mt-6 text-sm font-bold text-slate-400">نتيجتك النهائية</p>
              <h2 className="mt-2 text-5xl font-black text-sky-600">{percentage}%</h2>
              <p className="mt-3 text-sm font-bold">
                {percentage === 100
                  ? "ممتاز! أجبت عن جميع الأسئلة بشكل صحيح."
                  : percentage >= 80
                  ? "أداء رائع! أنت تتقدم بشكل ممتاز."
                  : percentage >= 60
                  ? "عمل جيد! راجع الأخطاء وطوّر مستواك."
                  : "لا تستسلم! راجع الدروس وحاول مرة أخرى."}
              </p>
              <p className="mt-3 text-xs text-slate-400">
                {score} إجابات صحيحة من أصل {questions.length}
              </p>
              <p className="mt-3 text-xs font-bold text-emerald-600">
                ✓ تم حفظ نتيجتك بنجاح
              </p>
            </div>

            <div className="my-7 h-3 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-[#13b9eb] transition-all" style={{ width: `${percentage}%` }} />
            </div>

            <h3 className="mb-4 text-lg font-black">مراجعة الإجابات</h3>
            <div className="space-y-4">
              {questions.map((question, index) => {
                const correct = answers[index] === question.correct;

                return (
                  <div key={index} className={`rounded-2xl border p-5 ${correct ? "border-emerald-100 bg-emerald-50/50" : "border-rose-100 bg-rose-50/50"}`}>
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-black leading-7">{index + 1}. {question.question}</p>
                      <span className={`shrink-0 text-sm font-black ${correct ? "text-emerald-600" : "text-rose-500"}`}>
                        {correct ? "✓ صحيح" : "✕ خطأ"}
                      </span>
                    </div>
                    <p className="mt-3 text-xs leading-7 text-slate-500">
                      إجابتك: {question.options[answers[index]]}
                    </p>
                    {!correct && (
                      <p className="mt-1 text-xs font-bold text-emerald-700">
                        الإجابة الصحيحة: {question.options[question.correct]}
                      </p>
                    )}
                    <p className="mt-3 border-t border-slate-200/70 pt-3 text-xs leading-7 text-slate-500">
                      💡 {question.explanation}
                    </p>
                  </div>
                );
              })}
            </div>

            <button
              onClick={restartQuiz}
              className="mt-7 w-full rounded-xl bg-[#13b9eb] px-6 py-4 text-sm font-black text-white transition hover:bg-[#079dce]"
            >
              ↻ إعادة الاختبار
            </button>
          </section>
        )}

        <p className="mt-8 text-center text-[10px] font-semibold text-slate-300">
          SKY CYBER ACADEMY · LEARN • PRACTICE • SECURE
        </p>
      </div>
    </main>
  );
}
