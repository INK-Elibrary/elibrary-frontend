"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import {
  BookOpen,
  Target,
  Eye,
  Heart,
  Users,
  Award,
  Globe,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Zap,
  Star,
  Mail,
  Phone,
  MapPin,
  Cpu,
  GraduationCap,
  Library,
  Facebook,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useTranslations } from "next-intl";

/* ── Data ── */
const values = [
  {
    icon: BookOpen,
    titleKey: "valueOpenTitle",
    descriptionKey: "valueOpenDescription",
    iconBg:
      "bg-[#20659C]/10 text-[#20659C] dark:bg-[#55B9EA]/15 dark:text-[#55B9EA]",
  },
  {
    icon: Globe,
    titleKey: "valueInnovationTitle",
    descriptionKey: "valueInnovationDescription",
    iconBg:
      "bg-[#55B9EA]/15 text-[#20659C] dark:bg-[#55B9EA]/15 dark:text-[#55B9EA]",
  },
  {
    icon: Users,
    titleKey: "valueCommunityTitle",
    descriptionKey: "valueCommunityDescription",
    iconBg:
      "bg-[#DF900A]/10 text-[#DF900A] dark:bg-[#DF900A]/15 dark:text-[#f5b942]",
  },
  {
    icon: Award,
    titleKey: "valueExcellenceTitle",
    descriptionKey: "valueExcellenceDescription",
    iconBg:
      "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400",
  },
];

const degrees = [
  {
    number: "01",
    titleKey: "degreeAssociate",
    descriptionKey: "degreeAssociateDescription",
  },
  {
    number: "02",
    titleKey: "degreeBachelor",
    descriptionKey: "degreeBachelorDescription",
  },
  {
    number: "03",
    titleKey: "degreeMaster",
    descriptionKey: "degreeMasterDescription",
  },
];

const fieldKeys = [
  "fieldComputerScience",
  "fieldLaw",
  "fieldEnglish",
  "fieldPublicAdmin",
  "fieldManagement",
  "fieldMarketing",
  "fieldBanking",
  "fieldEconomics",
  "fieldAccounting",
  "fieldTourism",
];

const missionFeatures = [
  "missionFeatureBooks",
  "missionFeatureCategories",
  "missionFeatureAi",
  "missionFeatureAccess",
  "missionFeatureFree",
];

const visionItems = [
  {
    icon: Globe,
    labelKey: "visionRegional",
    descKey: "visionRegionalDescription",
  },
  { icon: Cpu, labelKey: "visionAi", descKey: "visionAiDescription" },
  {
    icon: Heart,
    labelKey: "visionStudent",
    descKey: "visionStudentDescription",
  },
  {
    icon: Sparkles,
    labelKey: "visionEvolving",
    descKey: "visionEvolvingDescription",
  },
];

const milestones = [
  { year: "2018", eventKey: "milestone2018", icon: Zap },
  { year: "2020", eventKey: "milestone2020", icon: BookOpen },
  { year: "2022", eventKey: "milestone2022", icon: Users },
  { year: "2023", eventKey: "milestone2023", icon: Sparkles },
  { year: "2024", eventKey: "milestone2024", icon: Star },
];

const techStack = [
  { name: "Next.js", logo: "/logos/nextjs.svg" },
  { name: "React", logo: "/logos/react.svg" },
  { name: "TypeScript", logo: "/logos/typescript.svg" },
  { name: "Express.js", logo: "/logos/express.svg" },
  { name: "PostgreSQL", logo: "/logos/postgresql.svg" },
  { name: "Tailwind CSS", logo: "/logos/tailwind.svg" },
  { name: "Docker", logo: "/logos/docker.svg" },
  { name: "Nginx", logo: "/logos/nginx.svg" },
  { name: "Redis", logo: "/logos/redis.svg" },
  { name: "Cloudflare R2", logo: "/logos/cloudflare.svg" },
  { name: "Gemini AI", logo: "/logos/gemini.png" },
];

/* ── Hooks ── */
function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -40px 0px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

function useCounter(target: number, duration = 1800, active = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    const startTime = performance.now();
    const ease = (t: number) => 1 - Math.pow(1 - t, 3);
    function tick(now: number) {
      const progress = Math.min((now - startTime) / duration, 1);
      setCount(Math.floor(ease(progress) * target));
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }, [target, duration, active]);
  return count;
}

/* ── Small components ── */
function Stat({
  value,
  suffix = "",
  label,
  active,
  accent = false,
}: {
  value: number;
  suffix?: string;
  label: string;
  active: boolean;
  accent?: boolean;
}) {
  const count = useCounter(value, 1800, active);
  return (
    <div className="text-center">
      <p
        className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight ${
          accent ? "text-[#DF900A]" : "text-[#20659C] dark:text-[#55B9EA]"
        }`}
      >
        {count.toLocaleString()}
        {suffix}
      </p>
      <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1.5 font-medium">
        {label}
      </p>
    </div>
  );
}

function TechCard({ tech }: { tech: { name: string; logo: string } }) {
  return (
    <div className="flex flex-col items-center gap-2.5 min-w-max select-none">
      <div className="w-14 h-14 sm:w-[72px] sm:h-[72px] rounded-2xl bg-white dark:bg-gray-800/80 border border-gray-100 dark:border-gray-700/80 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 grid place-items-center">
        <img
          alt={tech.name}
          src={tech.logo}
          width={44}
          height={44}
          className="w-8 h-8 sm:w-11 sm:h-11 object-contain"
          draggable={false}
        />
      </div>
      <p className="text-[11px] font-semibold text-gray-500 dark:text-gray-400 whitespace-nowrap">
        {tech.name}
      </p>
    </div>
  );
}

/* ═══════════════════════════════════════════════
   ABOUT PAGE
   ═══════════════════════════════════════════════ */
export default function AboutPage() {
  const t = useTranslations("About");

  const [statsRef, statsInView] = useInView(0.25);
  const [instituteRef, instituteInView] = useInView();
  const [missionVisionRef, missionVisionInView] = useInView();
  const [valuesRef, valuesInView] = useInView();
  const [journeyRef, journeyInView] = useInView();
  const [techRef, techInView] = useInView();
  const [ctaRef, ctaInView] = useInView();

  return (
    <div className="overflow-x-clip">
      {/* ══════════════ 1. HERO ══════════════ */}
      <section className="relative overflow-hidden bg-white dark:bg-gray-950 pt-24 sm:pt-28 pb-14 sm:pb-20">
        {/* Soft background blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 -left-20 w-[260px] h-[260px] sm:w-[420px] sm:h-[420px] rounded-full bg-[#55B9EA]/15 dark:bg-[#0d3a61]/40 blur-[110px]" />
          <div className="absolute top-10 -right-24 w-[240px] h-[240px] sm:w-[380px] sm:h-[380px] rounded-full bg-[#20659C]/10 dark:bg-[#20659C]/20 blur-[110px]" />
          <div className="absolute bottom-0 left-1/3 w-[200px] h-[200px] sm:w-[320px] sm:h-[320px] rounded-full bg-[#DF900A]/10 dark:bg-[#DF900A]/10 blur-[100px]" />
        </div>

        {/* Faint dot grid */}
        <div
          className="absolute inset-0 opacity-[0.2] dark:opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle, #94a3b8 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left column */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <div
                className="opacity-0"
                style={{ animation: "heroReveal 0.6s ease-out 0.05s forwards" }}
              >
                <Badge className="mb-6 bg-[#20659C]/10 text-[#20659C] dark:bg-[#55B9EA]/15 dark:text-[#55B9EA] border-[#20659C]/20 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider gap-1.5 rounded-full">
                  <BookOpen className="w-3.5 h-3.5" />
                  {t("heroEyebrow")}
                </Badge>
              </div>

              <h1
                className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-[#1A1A1A] dark:text-white mb-6 break-words [overflow-wrap:anywhere] text-balance opacity-0"
                style={{
                  animation: "heroReveal 0.65s ease-out 0.18s forwards",
                }}
              >
                <span className="block">{t("heroTitle")}</span>
                <span className="block mt-1 bg-gradient-to-r from-[#20659C] to-[#55B9EA] bg-clip-text text-transparent">
                  {t("heroTitleHighlight")}
                </span>
              </h1>

              <p
                className="text-sm sm:text-lg text-gray-500 dark:text-gray-400 max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8 opacity-0"
                style={{
                  animation: "heroReveal 0.65s ease-out 0.32s forwards",
                }}
              >
                {t("heroDescription")}
              </p>

              <div
                className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start opacity-0"
                style={{
                  animation: "heroReveal 0.65s ease-out 0.45s forwards",
                }}
              >
                <Button
                  size="lg"
                  asChild
                  className="w-full sm:w-auto bg-[#20659C] hover:bg-[#1a5287] text-white shadow-sm hover:shadow-md transition-all rounded-xl px-7 font-semibold gap-2"
                >
                  <Link href="/books">
                    {t("ourLibrary")}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="w-full sm:w-auto border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-xl px-7 font-semibold"
                >
                  <Link href="#institute">{t("exploreInstitute")}</Link>
                </Button>
              </div>
            </div>

            {/* Right column — Institute card */}
            <div
              className="lg:col-span-5 opacity-0"
              style={{ animation: "heroReveal 0.7s ease-out 0.35s forwards" }}
            >
              <div className="relative rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#20659C] to-[#0d3a61] text-white p-6 sm:p-8 shadow-lg overflow-hidden text-left">
                <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-[#55B9EA]/20 blur-[50px] pointer-events-none" />
                <div className="absolute -bottom-12 -left-12 w-40 h-40 rounded-full bg-[#DF900A]/15 blur-[50px] pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <img
                      src="/ink-logo.png"
                      alt="Khmer New Generation Institute"
                      width={80}
                      height={80}
                      className="w-16 h-16 sm:w-20 sm:h-20 object-contain bg-white rounded-2xl p-2 shrink-0 shadow-sm"
                    />
                    <div className="min-w-0">
                      <p className="text-base sm:text-lg font-bold leading-snug">
                        {t("university")}
                      </p>
                      <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-white/75">
                        <MapPin className="w-3.5 h-3.5 text-[#DF900A] shrink-0" />
                        {t("heroCardSubtitle")}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {missionFeatures.slice(0, 4).map((key) => (
                      <div
                        key={key}
                        className="flex items-start gap-2.5 bg-white/10 rounded-xl p-3 text-sm leading-snug backdrop-blur-sm"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#DF900A] shrink-0 mt-0.5" />
                        <span className="text-white/90">{t(key)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ 2. STATS STRIP ══════════════ */}
      <section
        ref={statsRef}
        className="bg-white dark:bg-gray-950 border-y border-gray-100 dark:border-gray-800 py-10 sm:py-12"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8">
          <Stat
            value={15000}
            suffix="+"
            label={t("statsDigitalBooks")}
            active={statsInView}
          />
          <Stat
            value={8500}
            suffix="+"
            label={t("statsActiveStudents")}
            active={statsInView}
            accent
          />
          <Stat
            value={120}
            suffix="+"
            label={t("statsCategories")}
            active={statsInView}
          />
          <div className="text-center">
            <p className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#20659C] dark:text-[#55B9EA]">
              24/7
            </p>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1.5 font-medium">
              {t("statsAccess")}
            </p>
          </div>
        </div>
      </section>

      {/* ══════════════ 3. ABOUT THE INSTITUTE ══════════════ */}
      <section
        id="institute"
        ref={instituteRef}
        className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] dark:bg-gray-900 scroll-mt-24"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div
            className={`text-center mb-10 sm:mb-14 transition-all duration-700 ${
              instituteInView
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            <Badge className="mb-4 bg-[#20659C]/10 text-[#20659C] dark:bg-[#55B9EA]/15 dark:text-[#55B9EA] border-[#20659C]/20 uppercase tracking-wider text-xs font-semibold">
              {t("instituteEyebrow")}
            </Badge>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1A1A1A] dark:text-white tracking-tight text-balance">
              {t("instituteTitle")}
            </h2>
            <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 mt-4 max-w-3xl mx-auto leading-relaxed">
              {t("instituteDescription")}
            </p>
          </div>

          {/* 3-column grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {/* Degree Programs */}
            <div
              className={`bg-white dark:bg-gray-950/70 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 sm:p-7 shadow-sm hover:shadow-md transition-all duration-500 ${
                instituteInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "80ms" }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#20659C]/10 text-[#20659C] dark:bg-[#55B9EA]/15 dark:text-[#55B9EA] flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#1A1A1A] dark:text-white">
                  {t("degreesTitle")}
                </h3>
              </div>

              <div className="space-y-4">
                {degrees.map((degree) => (
                  <div
                    key={degree.number}
                    className="flex items-start gap-3.5 pb-4 border-b border-gray-100 dark:border-gray-800 last:border-0 last:pb-0"
                  >
                    <span className="w-8 h-8 rounded-lg bg-[#20659C]/5 dark:bg-[#55B9EA]/10 text-[#20659C] dark:text-[#55B9EA] border border-[#20659C]/15 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {degree.number}
                    </span>
                    <div>
                      <p className="font-semibold text-[#1A1A1A] dark:text-white text-sm">
                        {t(degree.titleKey)}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5 leading-snug">
                        {t(degree.descriptionKey)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Fields of Study */}
            <div
              className={`bg-white dark:bg-gray-950/70 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 sm:p-7 shadow-sm hover:shadow-md transition-all duration-500 ${
                instituteInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "160ms" }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#DF900A]/10 text-[#DF900A] dark:bg-[#DF900A]/15 dark:text-[#f5b942] flex items-center justify-center shrink-0">
                  <Library className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#1A1A1A] dark:text-white">
                  {t("fieldsTitle")}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {fieldKeys.map((key) => (
                  <span
                    key={key}
                    className="rounded-full px-3 py-1.5 text-xs sm:text-sm font-medium bg-[#20659C]/5 text-[#20659C] dark:bg-[#55B9EA]/10 dark:text-[#55B9EA] border border-[#20659C]/15"
                  >
                    {t(key)}
                  </span>
                ))}
              </div>
            </div>

            {/* Visit & Contact */}
            <div
              className={`md:col-span-2 lg:col-span-1 bg-white dark:bg-gray-950/70 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 sm:p-7 shadow-sm hover:shadow-md transition-all duration-500 flex flex-col ${
                instituteInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "240ms" }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-[#20659C]/10 text-[#20659C] dark:bg-[#55B9EA]/15 dark:text-[#55B9EA] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#1A1A1A] dark:text-white">
                  {t("visitTitle")}
                </h3>
              </div>

              <div className="space-y-3.5 text-sm text-gray-600 dark:text-gray-300 mb-6">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#20659C] dark:text-[#55B9EA] shrink-0 mt-0.5" />
                  <span className="leading-snug">{t("address")}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#20659C] dark:text-[#55B9EA] shrink-0" />
                  <a
                    href="tel:+85577951867"
                    className="hover:text-[#20659C] dark:hover:text-[#55B9EA] transition-colors font-medium"
                  >
                    +855 77 951 867
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#20659C] dark:text-[#55B9EA] shrink-0" />
                  <a
                    href="mailto:soutphakdey@gmail.com"
                    className="hover:text-[#20659C] dark:hover:text-[#55B9EA] transition-colors break-all"
                  >
                    soutphakdey@gmail.com
                  </a>
                </div>
              </div>

              <a
                href="https://www.facebook.com/ink.edu.kh/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 bg-[#1877F2] hover:bg-[#166fe5] text-white font-semibold text-sm rounded-xl px-4 py-2.5 transition-colors mb-4"
              >
                <Facebook className="w-4 h-4" />
                {t("facebook")}
              </a>

              <div className="mt-auto flex items-start gap-2.5 rounded-xl bg-[#DF900A]/5 border border-[#DF900A]/20 p-3.5 text-xs text-gray-600 dark:text-gray-300 leading-relaxed">
                <Award className="w-4 h-4 text-[#DF900A] shrink-0 mt-0.5" />
                <span>{t("scholarshipNote")}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ 4. MISSION & VISION ══════════════ */}
      <section
        ref={missionVisionRef}
        className="py-16 sm:py-20 lg:py-24 bg-white dark:bg-gray-950"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`text-center mb-10 sm:mb-14 transition-all duration-700 ${
              missionVisionInView
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            <Badge className="mb-4 bg-[#DF900A]/10 text-[#DF900A] border-[#DF900A]/20 uppercase tracking-wider text-xs font-semibold">
              {t("missionVisionEyebrow")}
            </Badge>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1A1A1A] dark:text-white tracking-tight text-balance">
              {t("missionVisionTitle")}
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
            {/* Mission Card */}
            <div
              className={`bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-all duration-500 ${
                missionVisionInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "80ms" }}
            >
              <div className="flex items-center gap-3.5 mb-5">
                <div className="w-11 h-11 rounded-xl bg-[#20659C] flex items-center justify-center shadow-sm shrink-0">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#1A1A1A] dark:text-white">
                  {t("mission")}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 leading-relaxed mb-7">
                {t("missionDescription")}
              </p>

              <ul className="space-y-3">
                {missionFeatures.map((key) => (
                  <li key={key} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-[#20659C]/10 dark:bg-[#55B9EA]/15 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#20659C] dark:text-[#55B9EA]" />
                    </div>
                    <span className="text-sm text-gray-600 dark:text-gray-300 leading-snug">
                      {t(key)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Vision Card */}
            <div
              className={`bg-gradient-to-br from-[#FFF8EC] to-[#FFFDF5] dark:from-[#2a1f0a] dark:to-[#1a150a] border border-[#DF900A]/20 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-sm hover:shadow-md transition-all duration-500 ${
                missionVisionInView
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "160ms" }}
            >
              <div className="flex items-center gap-3.5 mb-5">
                <div className="w-11 h-11 rounded-xl bg-[#DF900A] flex items-center justify-center shadow-sm shrink-0">
                  <Eye className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-[#1A1A1A] dark:text-white">
                  {t("vision")}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed mb-7">
                {t("visionDescription")}
              </p>

              <div className="grid grid-cols-1 min-[400px]:grid-cols-2 gap-3">
                {visionItems.map((v) => (
                  <div
                    key={v.labelKey}
                    className="bg-white/90 dark:bg-gray-900/60 rounded-2xl p-4 border border-[#DF900A]/15"
                  >
                    <v.icon className="w-4 h-4 text-[#DF900A] mb-2" />
                    <p className="text-xs font-bold text-[#1A1A1A] dark:text-white mb-0.5">
                      {t(v.labelKey)}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-snug">
                      {t(v.descKey)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ 5. CORE VALUES ══════════════ */}
      <section
        ref={valuesRef}
        className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] dark:bg-gray-900"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`text-center mb-10 sm:mb-14 transition-all duration-700 ${
              valuesInView
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            <Badge className="mb-4 bg-[#20659C]/10 text-[#20659C] dark:bg-[#55B9EA]/15 dark:text-[#55B9EA] border-[#20659C]/20 uppercase tracking-wider text-xs font-semibold">
              {t("valuesEyebrow")}
            </Badge>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1A1A1A] dark:text-white tracking-tight text-balance">
              {t("valuesTitle")}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {values.map((v, i) => (
              <div
                key={v.titleKey}
                className={`text-center sm:text-left bg-white dark:bg-gray-950/70 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 ${
                  valuesInView
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 mx-auto sm:mx-0 ${v.iconBg}`}
                >
                  <v.icon className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-[#1A1A1A] dark:text-white mb-2">
                  {t(v.titleKey)}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  {t(v.descriptionKey)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════ 6. JOURNEY TIMELINE ══════════════ */}
      <section
        ref={journeyRef}
        className="py-16 sm:py-20 lg:py-24 bg-white dark:bg-gray-950"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`text-center mb-10 sm:mb-14 transition-all duration-700 ${
              journeyInView
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            <Badge className="mb-4 bg-[#DF900A]/10 text-[#DF900A] border-[#DF900A]/20 uppercase tracking-wider text-xs font-semibold">
              {t("journey")}
            </Badge>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1A1A1A] dark:text-white tracking-tight text-balance">
              {t("storyTitle")}{" "}
              <span className="bg-gradient-to-r from-[#20659C] to-[#55B9EA] bg-clip-text text-transparent">
                {t("storyHighlight")}
              </span>
            </h2>
            <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 mt-4 max-w-3xl mx-auto leading-relaxed">
              {t("howStartedDescription")}
            </p>
          </div>

          {/* Horizontal on lg, vertical on mobile/tablet */}
          <div className="relative">
            {/* Desktop horizontal line */}
            <div className="hidden lg:block absolute top-6 left-[10%] right-[10%] h-px bg-gray-200 dark:bg-gray-800" />
            {/* Mobile/tablet vertical line */}
            <div className="lg:hidden absolute top-2 bottom-2 left-6 w-px bg-gray-200 dark:bg-gray-800" />

            <ol className="relative grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-6">
              {milestones.map((m, i) => {
                const MIcon = m.icon;
                return (
                  <li
                    key={m.year}
                    className={`relative flex lg:flex-col items-start lg:items-center gap-4 lg:gap-0 lg:text-center transition-all duration-500 ${
                      journeyInView
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-6"
                    }`}
                    style={{ transitionDelay: `${i * 90}ms` }}
                  >
                    <div className="relative z-10 w-12 h-12 shrink-0 rounded-full bg-white dark:bg-gray-950 border-2 border-[#20659C]/25 dark:border-[#55B9EA]/30 text-[#20659C] dark:text-[#55B9EA] flex items-center justify-center shadow-sm lg:mb-4">
                      <MIcon className="w-5 h-5" />
                    </div>
                    <div className="pt-1 lg:pt-0 min-w-0">
                      <p className="text-sm font-bold text-[#DF900A] tracking-wide mb-1">
                        {m.year}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                        {t(m.eventKey)}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* ══════════════ 7. TECH STACK ══════════════ */}
      <section
        ref={techRef}
        className="py-16 sm:py-20 lg:py-24 bg-[#F8FAFC] dark:bg-gray-900 overflow-hidden"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 sm:mb-12">
          <div
            className={`text-center transition-all duration-700 ${
              techInView
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
          >
            <Badge className="mb-4 bg-[#55B9EA]/10 text-[#20659C] dark:text-[#55B9EA] border-[#55B9EA]/20 uppercase tracking-wider text-xs font-semibold">
              {t("stackEyebrow")}
            </Badge>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1A1A1A] dark:text-white tracking-tight text-balance">
              {t("stackTitle")}
            </h2>
            <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 mt-3 max-w-xl mx-auto leading-relaxed">
              {t("stackDescription")}
            </p>
          </div>
        </div>

        <div className="relative w-full overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-24 z-10 bg-gradient-to-r from-[#F8FAFC] dark:from-gray-900 to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-24 z-10 bg-gradient-to-l from-[#F8FAFC] dark:from-gray-900 to-transparent pointer-events-none" />

          <div className="flex gap-8">
            <div
              className="flex shrink-0 gap-8 py-4 animate-marquee"
              style={
                { "--duration": "32s", "--gap": "2rem" } as React.CSSProperties
              }
            >
              {techStack.map((tech) => (
                <TechCard key={tech.name} tech={tech} />
              ))}
            </div>
            <div
              className="flex shrink-0 gap-8 py-4 animate-marquee"
              aria-hidden="true"
              style={
                { "--duration": "32s", "--gap": "2rem" } as React.CSSProperties
              }
            >
              {techStack.map((tech) => (
                <TechCard key={tech.name} tech={tech} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════ 8. CTA ══════════════ */}
      <section
        ref={ctaRef}
        className="py-16 sm:py-20 lg:py-24 bg-white dark:bg-gray-950"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`relative bg-gradient-to-br from-[#20659C] via-[#1a5287] to-[#0d3a61] rounded-2xl sm:rounded-3xl p-8 sm:p-12 lg:p-16 text-center text-white overflow-hidden shadow-lg transition-all duration-700 ${
              ctaInView ? "opacity-100 scale-100" : "opacity-0 scale-95"
            }`}
          >
            <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-[#55B9EA]/20 blur-[80px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-[#DF900A]/15 blur-[80px] pointer-events-none" />
            <div
              className="absolute inset-0 opacity-[0.06] pointer-events-none"
              style={{
                backgroundImage:
                  "radial-gradient(circle, white 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
            />

            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-5">
                <Sparkles className="w-6 h-6 text-[#DF900A]" />
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-balance mb-4">
                {t("ctaTitle")}
              </h2>
              <p className="text-white/75 max-w-lg mx-auto mb-8 text-sm sm:text-base lg:text-lg leading-relaxed">
                {t("ctaDescription")}
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button
                  size="lg"
                  asChild
                  className="w-full sm:w-auto bg-white text-[#20659C] hover:bg-white/90 shadow-md transition-all rounded-xl px-7 gap-2 font-semibold"
                >
                  <Link href="/books">
                    {t("browseLibrary")}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  asChild
                  className="w-full sm:w-auto border-white/25 text-white hover:bg-white/10 bg-transparent rounded-xl px-7 gap-2 font-semibold"
                >
                  <Link href="/contact">
                    <Mail className="w-4 h-4" />
                    {t("contactUs")}
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
