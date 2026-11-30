"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CalendarDays,
  Camera,
  CircleHelp,
  Compass,
  Languages,
  Menu,
  Music2,
  Plane,
  X,
} from "lucide-react";

const navigation = [
  { label: "자세히 보기", href: "#details", icon: Compass },
  { label: "About 타클로반", href: "#about", icon: Compass },
  { label: "일정", href: "#schedule", icon: CalendarDays },
  { label: "준비물", href: "#packing", icon: CalendarDays },
  { label: "언어 배우기", href: "#language", icon: Languages },
  { label: "Q&A", href: "#qna", icon: CircleHelp },
  { label: "선교 갤러리", href: "#gallery", icon: Camera },
  { label: "CCM 플레이리스트", href: "#music", icon: Music2 },
];

const launchDate: string | null = null;

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState("tropical");

  const dDay = useMemo(() => {
    if (!launchDate) return "출국일 설정 전";
    const now = new Date();
    const target = new Date(`${launchDate}T00:00:00+08:00`);
    const todayInPhilippines = new Date(
      new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Manila",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      }).format(now) + "T00:00:00+08:00",
    );
    const diff = Math.round(
      (target.getTime() - todayInPhilippines.getTime()) / 86_400_000,
    );
    return diff > 0 ? `D-${diff}` : diff === 0 ? "D-DAY" : `D+${Math.abs(diff)}`;
  }, []);

  const themes: Record<string, Record<string, string>> = {
    tropical: {
      main: "#2A5A3B",
      secondary: "#5B8C5A",
      accent: "#F4B41A",
      background: "#F9F7F1",
    },
    ocean: {
      main: "#1B4965",
      secondary: "#62B6CB",
      accent: "#FE6D73",
      background: "#EEF5DB",
    },
    youth: {
      main: "#FFB703",
      secondary: "#FB8500",
      accent: "#023047",
      background: "#FAFAFA",
    },
    pastel: {
      main: "#FFB7B2",
      secondary: "#E0C3FC",
      accent: "#FFD1DC",
      background: "#FFF9F9",
    },
  };

  function changeTheme(nextTheme: string) {
    setTheme(nextTheme);
    const palette = themes[nextTheme];
    if (!palette) return;
    document.documentElement.style.setProperty("--theme-main", palette.main);
    document.documentElement.style.setProperty("--theme-secondary", palette.secondary);
    document.documentElement.style.setProperty("--theme-accent", palette.accent);
    document.documentElement.style.setProperty("--theme-background", palette.background);
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_75%_15%,rgba(244,180,26,0.28),transparent_34%),linear-gradient(135deg,#d8e5ce_0%,#f9f7f1_48%,#e7d8bd_100%)]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(20,40,25,0.08),transparent_42%,rgba(20,40,25,0.18))]" />

      <header className="page-shell flex items-center justify-between py-6">
        <button
          type="button"
          aria-label="메뉴 열기"
          onClick={() => setMenuOpen(true)}
          className="glass-panel inline-flex h-12 w-12 items-center justify-center rounded-2xl text-[var(--theme-main)] transition hover:-translate-y-0.5"
        >
          <Menu size={22} />
        </button>
        <div className="text-sm font-semibold tracking-[0.22em] text-[var(--theme-main)]">
          TACLOBAN MISSION
        </div>
        <a
          href="#flights"
          aria-label="비행 정보"
          className="glass-panel inline-flex h-12 w-12 items-center justify-center rounded-2xl text-[var(--theme-main)]"
        >
          <Plane size={21} />
        </a>
      </header>

      <section className="page-shell flex min-h-[76vh] flex-col items-center justify-center py-16 text-center">
        <p className="mb-5 rounded-full border border-white/60 bg-white/35 px-4 py-2 text-xs font-semibold tracking-[0.2em] text-[var(--theme-main)] backdrop-blur-md">
          PHILIPPINES · TACLOBAN
        </p>
        <h1 className="max-w-4xl text-5xl font-semibold leading-[1.12] tracking-tight text-[var(--theme-main)] sm:text-7xl md:text-8xl">
          타클로반
          <br />
          단기 선교
        </h1>
        <p className="mt-7 max-w-xl text-base leading-8 text-stone-700 sm:text-lg">
          사랑을 나누고, 함께 섬기며,
          <br className="sm:hidden" /> 하나님의 마음을 배우는 여정
        </p>

        <div className="mt-10 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <a
            href="#details"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[var(--theme-main)] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-black/10 transition hover:-translate-y-0.5"
          >
            자세히 보기 <ArrowRight size={17} />
          </a>
          <a
            href="#apply"
            className="glass-panel inline-flex min-h-12 items-center justify-center rounded-full px-7 py-3 text-sm font-semibold text-[var(--theme-main)] transition hover:-translate-y-0.5"
          >
            선교 신청하기
          </a>
        </div>

        <div className="glass-panel mt-16 rounded-[28px] px-9 py-5">
          <p className="text-xs font-medium tracking-[0.2em] text-stone-500">DEPARTURE COUNTDOWN</p>
          <p className="mt-2 text-4xl font-semibold tracking-tight text-[var(--theme-main)]">{dDay}</p>
          <p className="mt-1 text-xs text-stone-500">출국일까지</p>
        </div>
      </section>

      <section className="page-shell grid gap-4 pb-16 sm:grid-cols-2 lg:grid-cols-3">
        {[
          ["선교 정보", "날짜와 장소, 선교에 필요한 정보를 확인하세요.", "#details"],
          ["선교 일정", "하루의 일정을 시간대별로 확인하세요.", "#schedule"],
          ["함께 준비하기", "준비물과 현지 언어 표현을 확인하세요.", "#packing"],
        ].map(([title, description, href]) => (
          <a key={title} href={href} className="glass-panel rounded-3xl p-6 transition hover:-translate-y-1">
            <h2 className="text-lg font-semibold text-[var(--theme-main)]">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-stone-600">{description}</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--theme-main)]">
              살펴보기 <ArrowRight size={15} />
            </span>
          </a>
        ))}
      </section>

      <footer className="page-shell flex flex-col items-center justify-between gap-4 border-t border-stone-900/10 py-8 text-xs text-stone-500 sm:flex-row">
        <span>© Tacloban Mission Project</span>
        <div className="flex items-center gap-2" aria-label="테마 선택">
          <span>테마</span>
          {Object.keys(themes).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => changeTheme(item)}
              aria-label={`${item} 테마 선택`}
              aria-pressed={theme === item}
              className={`h-5 w-5 rounded-full border-2 ${theme === item ? "border-stone-700" : "border-white"}`}
              style={{ backgroundColor: themes[item]?.main }}
            />
          ))}
        </div>
      </footer>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.button
              type="button"
              aria-label="메뉴 닫기"
              className="fixed inset-0 z-40 cursor-default bg-black/20 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label="사이트 메뉴"
              className="glass-panel fixed inset-y-0 left-0 z-50 flex w-[min(86vw,380px)] flex-col rounded-r-[30px] border-l-0 p-6"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 280, damping: 30 }}
            >
              <div className="mb-8 flex items-center justify-between">
                <div>
                  <p className="text-xs tracking-[0.2em] text-stone-500">TACLOBAN</p>
                  <p className="mt-1 text-xl font-semibold text-[var(--theme-main)]">선교 메뉴</p>
                </div>
                <button
                  type="button"
                  aria-label="메뉴 닫기"
                  onClick={() => setMenuOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/45"
                >
                  <X size={20} />
                </button>
              </div>
              <nav className="flex flex-col gap-1">
                {navigation.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-12 items-center gap-3 rounded-2xl px-4 text-sm font-medium text-stone-700 transition hover:bg-white/45 hover:text-[var(--theme-main)]"
                  >
                    <Icon size={18} />
                    {label}
                    <ArrowRight className="ml-auto opacity-40" size={15} />
                  </a>
                ))}
                <a
                  href="#admin"
                  onClick={() => setMenuOpen(false)}
                  className="mt-4 flex min-h-12 items-center gap-3 rounded-2xl border-t border-white/50 px-4 pt-3 text-sm font-semibold text-[var(--theme-main)]"
                >
                  관리자
                  <ArrowRight className="ml-auto" size={15} />
                </a>
              </nav>
              <p className="mt-auto pt-8 text-xs leading-5 text-stone-500">
                함께 준비하고, 함께 섬기는 타클로반 선교의 여정
              </p>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}
