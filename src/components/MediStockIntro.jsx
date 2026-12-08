import React, { useEffect, useState } from 'react';
import { ShieldCheck, Sparkles } from 'lucide-react';

const BRAND_TEXT = 'MediStock';
const TAGLINE_TEXT = 'Smart Medical Inventory';

const HEART_PATH =
    'M 100 148 C 100 148 26 104 26 56 C 26 30 46 14 70 14 C 85 14 96 22 100 32 C 104 22 115 14 130 14 C 154 14 174 30 174 56 C 174 104 100 148 100 148 Z';

const LIFELINE_PATH =
    'M 26 82 L 58 82 L 66 70 L 74 96 L 85 48 L 97 112 L 108 64 L 116 82 L 128 82 L 135 72 L 142 82 L 174 82';

const MediStockIntro = ({ onComplete }) => {
    const [progress, setProgress] = useState(0);
    const [exiting, setExiting] = useState(false);

    // Cute rounded fonts (self-contained, no index.html change needed)
    useEffect(() => {
        const id = 'medistock-cute-fonts';
        if (document.getElementById(id)) return;
        const link = document.createElement('link');
        link.id = id;
        link.rel = 'stylesheet';
        link.href =
            'https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Quicksand:wght@500;600;700&display=swap';
        document.head.appendChild(link);
    }, []);

    useEffect(() => {
        const start = performance.now();
        const duration = 2600;
        let frame;

        const animate = (now) => {
            const elapsed = now - start;
            const value = Math.min((elapsed / duration) * 100, 100);

            setProgress(value);

            if (value < 100) {
                frame = requestAnimationFrame(animate);
            }
        };

        frame = requestAnimationFrame(animate);

        const exitTimer = setTimeout(() => {
            setExiting(true);
        }, 2850);

        const completeTimer = setTimeout(() => {
            onComplete?.();
        }, 3450);

        return () => {
            cancelAnimationFrame(frame);
            clearTimeout(exitTimer);
            clearTimeout(completeTimer);
        };
    }, [onComplete]);

    // Live dynamic typing synced to loading progress
    const brandCharCount = Math.min(
        BRAND_TEXT.length,
        Math.floor(Math.max(0, (progress - 2) / 52) * BRAND_TEXT.length)
    );
    const typedBrand = BRAND_TEXT.slice(0, brandCharCount);
    const brandDone = brandCharCount >= BRAND_TEXT.length;

    const taglineCharCount = Math.min(
        TAGLINE_TEXT.length,
        Math.floor(Math.max(0, (progress - 54) / 42) * TAGLINE_TEXT.length)
    );
    const typedTagline = TAGLINE_TEXT.slice(0, taglineCharCount);

    const mediPart = typedBrand.slice(0, 4);
    const stockPart = typedBrand.slice(4);

    // Subtle rising fill height inside the heart (from y=150 up to y=14)
    const heartFillY = 150 - (progress / 100) * 136;

    return (
        <div
            className={`
                fixed inset-0 z-[99999] flex min-h-screen w-full
                items-center justify-center overflow-hidden px-4 py-8
                bg-[radial-gradient(circle_at_14%_14%,#fff1f5_0%,#f5eefe_38%,#e8ebff_72%,#dce4ff_100%)]
                text-slate-800
                dark:bg-[radial-gradient(circle_at_14%_14%,#311129_0%,#1c1130_40%,#0f1126_74%,#070814_100%)]
                dark:text-white
                transition-all duration-700 ease-in-out
                ${exiting
                    ? 'pointer-events-none scale-[1.03] opacity-0 blur-[2px]'
                    : 'scale-100 opacity-100'
                }
            `}
            style={{ fontFamily: "'Quicksand', 'Fredoka', sans-serif" }}
        >
            <style>{`
                @keyframes cardEnter {
                    0% { opacity: 0; transform: translateY(20px) scale(0.96); }
                    100% { opacity: 1; transform: translateY(0) scale(1); }
                }

                @keyframes heartBeat {
                    0%, 100% { transform: scale(1); }
                    14% { transform: scale(1.06); }
                    28% { transform: scale(1); }
                    42% { transform: scale(1.04); }
                    60% { transform: scale(1); }
                }

                @keyframes auraPulse {
                    0%, 100% { transform: scale(0.92); opacity: 0.45; }
                    50% { transform: scale(1.14); opacity: 0.85; }
                }

                @keyframes caretBlink {
                    0%, 49% { opacity: 1; }
                    50%, 100% { opacity: 0; }
                }

                @keyframes orbFloatA {
                    0%, 100% { transform: translate(0px, 0px) scale(1); }
                    50% { transform: translate(-8px, -14px) scale(1.04); }
                }
                @keyframes orbFloatB {
                    0%, 100% { transform: translate(0px, 0px) scale(1); }
                    50% { transform: translate(10px, 12px) scale(1.05); }
                }
                @keyframes orbFloatC {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-10px); }
                }

                @keyframes bubbleUp {
                    0%   { transform: translateY(0) scale(.6); opacity: 0; }
                    20%  { opacity: .6; }
                    100% { transform: translateY(-110vh) scale(1.05); opacity: 0; }
                }

                .intro-card   { animation: cardEnter 700ms cubic-bezier(.16,1,.3,1) both; }
                .intro-heart  { animation: heartBeat 1.5s ease-in-out infinite; }
                .intro-aura   { animation: auraPulse 2.2s ease-in-out infinite; }
                .intro-caret  { animation: caretBlink 0.72s step-end infinite; }
                .intro-orb-a  { animation: orbFloatA 10s ease-in-out infinite; }
                .intro-orb-b  { animation: orbFloatB 12s ease-in-out infinite; }
                .intro-orb-c  { animation: orbFloatC 8s ease-in-out infinite; }
                .intro-bubble { animation: bubbleUp linear infinite; }

                @media (prefers-reduced-motion: reduce) {
                    .intro-card, .intro-heart, .intro-aura, .intro-caret,
                    .intro-orb-a, .intro-orb-b, .intro-orb-c, .intro-bubble {
                        animation: none !important;
                    }
                    .intro-bubble { opacity: 0 !important; }
                }
            `}</style>

            {/* Ambient subtle floating bubbles & far-right orb */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden">
                {Array.from({ length: 12 }).map((_, i) => (
                    <span
                        key={i}
                        className="
                            intro-bubble absolute -bottom-6 rounded-full
                            border border-rose-300/50 bg-white/55
                            dark:border-rose-300/20 dark:bg-rose-300/10
                        "
                        style={{
                            left: `${(i * 41 + 7) % 100}%`,
                            width: 7 + ((i * 5) % 14),
                            height: 7 + ((i * 5) % 14),
                            animationDuration: `${10 + ((i * 3) % 7)}s`,
                            animationDelay: `-${(i * 1.7) % 10}s`,
                        }}
                    />
                ))}

                {/* Far-right floating 3D rose-violet sphere */}
                <div
                    className="
                        intro-orb-c hidden md:block absolute right-[8%] lg:right-[14%] top-[53%]
                        h-24 w-24 lg:h-28 lg:w-28 rounded-full
                        bg-[radial-gradient(circle_at_30%_28%,#fff0f6_0%,#fda4af_42%,#db2777_82%,#881337_100%)]
                        dark:bg-[radial-gradient(circle_at_30%_28%,#fecdd3_0%,#f43f5e_46%,#881337_84%,#3b0724_100%)]
                        shadow-[0_24px_45px_rgba(159,18,57,0.28)]
                        dark:shadow-[0_24px_45px_rgba(0,0,0,0.55)]
                    "
                />
            </div>

            {/* Centered Stage Wrapper */}
            <div className="relative z-10 w-full max-w-[465px]">

                {/* Orb 1: Large sharp 3D sphere peeking behind top-right */}
                <div
                    aria-hidden="true"
                    className="
                        intro-orb-a pointer-events-none absolute -right-12 -top-12 sm:-right-16 sm:-top-14
                        z-0 h-44 w-44 sm:h-52 sm:w-52 rounded-full
                        bg-[radial-gradient(circle_at_28%_24%,#fff5f8_0%,#f9a8d4_36%,#c084fc_72%,#6d28d9_100%)]
                        dark:bg-[radial-gradient(circle_at_28%_24%,#fbcfe8_0%,#ec4899_40%,#7e22ce_76%,#2e1065_100%)]
                        shadow-[0_28px_60px_rgba(126,34,206,0.25)]
                        dark:shadow-[0_28px_60px_rgba(0,0,0,0.6)]
                    "
                />

                {/* Orb 2: Soft glowing blurred sphere peeking behind bottom-left */}
                <div
                    aria-hidden="true"
                    className="
                        intro-orb-b pointer-events-none absolute -left-14 bottom-10 sm:-left-20 sm:bottom-12
                        z-0 h-40 w-40 sm:h-48 sm:w-48 rounded-full blur-[18px]
                        bg-[radial-gradient(circle_at_35%_30%,#ffe4e6_0%,#fda4af_46%,#a78bfa_85%,transparent_100%)]
                        dark:bg-[radial-gradient(circle_at_35%_30%,#fb7185_0%,#db2777_46%,#5b21b6_85%,transparent_100%)]
                        opacity-85
                    "
                />

                {/* =====================================================
                    CENTERED FROSTED GLASS INTRO CARD
                ====================================================== */}
                <section
                    className="
                        intro-card relative z-10 flex flex-col items-center overflow-hidden
                        rounded-[28px] border border-white/80
                        bg-gradient-to-b from-white/75 via-white/60 to-white/45
                        px-6 py-9 text-center sm:px-10 sm:py-11
                        shadow-[0_32px_90px_-20px_rgba(136,19,55,0.18),inset_0_1px_1px_rgba(255,255,255,0.9)]
                        backdrop-blur-2xl
                        dark:border-rose-200/15
                        dark:from-slate-900/65 dark:via-slate-900/50 dark:to-slate-950/65
                        dark:shadow-[0_32px_90px_-20px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(253,164,175,0.2)]
                    "
                >
                    {/* Specular glass top highlight */}
                    <div className="pointer-events-none absolute inset-x-10 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent dark:via-rose-200/50" />

                    {/* Top status pill */}
                    <div className="
                        mb-6 inline-flex items-center gap-1.5 rounded-full
                        border border-rose-200/80 bg-white/70 px-3.5 py-1
                        text-[10px] font-bold uppercase tracking-[0.18em]
                        text-rose-700 shadow-sm backdrop-blur-md
                        dark:border-rose-300/20 dark:bg-rose-400/10 dark:text-rose-200
                    ">
                        <Sparkles size={11} className="text-rose-500 dark:text-rose-300" />
                        CARE IN EVERY HEARTBEAT
                    </div>

                    {/* =================================================
                        HEART WITH DYNAMIC ECG LIFELINE LOADER
                    ================================================== */}
                    <div
                        className="relative mb-5 flex items-center justify-center"
                        role="progressbar"
                        aria-valuenow={Math.round(progress)}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-label="Loading MediStock workspace"
                    >
                        {/* Pulsing ambient aura behind the heart */}
                        <div
                            aria-hidden="true"
                            className="
                                intro-aura pointer-events-none absolute h-36 w-36 rounded-full
                                bg-[radial-gradient(circle,rgba(244,63,94,0.26)_0%,rgba(168,85,247,0.12)_55%,transparent_75%)]
                                dark:bg-[radial-gradient(circle,rgba(244,63,94,0.38)_0%,rgba(192,132,252,0.16)_55%,transparent_75%)]
                                blur-xl
                            "
                        />

                        <svg
                            viewBox="0 0 200 165"
                            className="intro-heart relative h-36 w-44 overflow-visible sm:h-40 sm:w-48"
                        >
                            <defs>
                                <clipPath id="medistockHeartClip">
                                    <path d={HEART_PATH} />
                                </clipPath>

                                <linearGradient id="heartFillGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.34" />
                                    <stop offset="55%" stopColor="#ec4899" stopOpacity="0.22" />
                                    <stop offset="100%" stopColor="#a855f7" stopOpacity="0.16" />
                                </linearGradient>

                                <linearGradient id="heartStrokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#fb7185" />
                                    <stop offset="55%" stopColor="#ec4899" />
                                    <stop offset="100%" stopColor="#a855f7" />
                                </linearGradient>

                                <linearGradient id="lifelineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#f43f5e" />
                                    <stop offset="50%" stopColor="#ec4899" />
                                    <stop offset="100%" stopColor="#c084fc" />
                                </linearGradient>

                                <filter id="lifelineGlow" x="-25%" y="-25%" width="150%" height="150%">
                                    <feGaussianBlur stdDeviation="2.8" result="blur" />
                                    <feMerge>
                                        <feMergeNode in="blur" />
                                        <feMergeNode in="SourceGraphic" />
                                    </feMerge>
                                </filter>
                            </defs>

                            {/* Subtle frosted base inside heart */}
                            <path
                                d={HEART_PATH}
                                className="fill-white/55 dark:fill-rose-950/35"
                            />

                            {/* Rising soft life-fill synced to progress */}
                            <g clipPath="url(#medistockHeartClip)">
                                <rect
                                    x="20"
                                    y={heartFillY}
                                    width="160"
                                    height="150"
                                    fill="url(#heartFillGrad)"
                                />

                                {/* Faint ECG guide track inside heart */}
                                <path
                                    d={LIFELINE_PATH}
                                    fill="none"
                                    strokeWidth="3.2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="stroke-rose-400/25 dark:stroke-rose-200/20"
                                />

                                {/* Active dynamic ECG lifeline (loading line) */}
                                <path
                                    d={LIFELINE_PATH}
                                    pathLength="100"
                                    fill="none"
                                    stroke="url(#lifelineGrad)"
                                    strokeWidth="4"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    filter="url(#lifelineGlow)"
                                    strokeDasharray="100"
                                    strokeDashoffset={100 - progress}
                                />

                                {/* Luminous spark tip riding the front of the lifeline */}
                                {progress > 1 && (
                                    <path
                                        d={LIFELINE_PATH}
                                        pathLength="100"
                                        fill="none"
                                        stroke="#ffffff"
                                        strokeWidth="6.5"
                                        strokeLinecap="round"
                                        filter="url(#lifelineGlow)"
                                        strokeDasharray="0.8 150"
                                        strokeDashoffset={0.8 - progress}
                                    />
                                )}
                            </g>

                            {/* Crisp outer heart contour */}
                            <path
                                d={HEART_PATH}
                                fill="none"
                                stroke="url(#heartStrokeGrad)"
                                strokeWidth="3.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />

                            {/* Cute specular shine highlight on top-left lobe */}
                            <path
                                d="M 48 44 C 50 32 60 25 71 25"
                                fill="none"
                                stroke="white"
                                strokeWidth="3"
                                strokeLinecap="round"
                                className="opacity-80 dark:opacity-45"
                            />
                        </svg>
                    </div>

                    {/* =================================================
                        LIVE DYNAMIC TYPING BRAND NAME (CUTE FONT)
                    ================================================== */}
                    <h1
                        aria-label="MediStock"
                        className="
                            flex min-h-[54px] items-center justify-center whitespace-nowrap
                            text-[42px] font-bold leading-none tracking-[-0.5px]
                            sm:min-h-[66px] sm:text-[54px]
                        "
                        style={{ fontFamily: "'Fredoka', 'Quicksand', sans-serif" }}
                    >
                        <span className="text-slate-800 dark:text-white">
                            {mediPart}
                        </span>
                        <span className="bg-gradient-to-r from-rose-500 via-pink-500 to-violet-500 bg-clip-text text-transparent dark:from-rose-300 dark:via-pink-300 dark:to-violet-300">
                            {stockPart}
                        </span>

                        {!brandDone && (
                            <span
                                aria-hidden="true"
                                className="
                                    intro-caret ml-1 inline-block h-[38px] w-[4px]
                                    rounded-full bg-gradient-to-b from-rose-500 to-violet-500
                                    sm:h-[48px]
                                    dark:from-rose-300 dark:to-violet-300
                                "
                            />
                        )}
                    </h1>

                    {/* Live Dynamic Typing Subtitle */}
                    <div className="mt-2.5 flex min-h-[24px] items-center justify-center gap-2.5">
                        <span className="h-[1.5px] w-6 rounded-full bg-gradient-to-r from-transparent to-rose-400/80 dark:to-rose-300/60" />
                        <p className="text-[11px] font-bold uppercase tracking-[2.8px] text-slate-600 sm:text-xs dark:text-rose-100/80">
                            {typedTagline}
                            {brandDone && (
                                <span
                                    aria-hidden="true"
                                    className="
                                        intro-caret ml-1 inline-block h-[13px] w-[2.5px]
                                        translate-y-[2px] rounded-full bg-rose-500
                                        dark:bg-rose-300
                                    "
                                />
                            )}
                        </p>
                        <span className="h-[1.5px] w-6 rounded-full bg-gradient-to-l from-transparent to-violet-400/80 dark:to-violet-300/60" />
                    </div>

                    {/* Live Progress Pill Readout */}
                    <div className="
                        mt-7 inline-flex items-center gap-2 rounded-full
                        border border-rose-200/70 bg-white/65 px-4 py-1.5
                        shadow-sm backdrop-blur-md
                        dark:border-rose-300/20 dark:bg-white/[0.06]
                    ">
                        <span className="relative flex h-2 w-2">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75" />
                            <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-500 dark:bg-rose-300" />
                        </span>
                        <span className="tabular-nums text-[10.5px] font-bold tracking-[1.8px] text-slate-600 dark:text-rose-100/85">
                            {progress < 100
                                ? `PREPARING WORKSPACE · ${Math.round(progress)}%`
                                : 'WORKSPACE READY'}
                        </span>
                    </div>

                    {/* Hairline Divider + Footer */}
                    <div className="mt-8 w-full border-t border-slate-900/10 pt-4 dark:border-white/10">
                        <div className="flex items-center justify-center gap-1.5 text-[10.5px] font-semibold tracking-[1.5px] text-slate-500 dark:text-rose-100/60">
                            <ShieldCheck size={13} className="text-rose-500 dark:text-rose-300" />
                            <span>MEDISTOCK • HEALTHCARE MANAGEMENT</span>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default MediStockIntro;