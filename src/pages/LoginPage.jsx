import React, { useState, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import {
    ArrowRight,
    ShieldCheck,
    Sparkles,
    Mail,
    LockKeyhole,
    CheckCircle2,
    Shield,
    Pill,
    UserCog,
    Truck,
    AlertCircle,
    Check,
} from 'lucide-react'

import Logo from '../components/Logo'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import TermsPolicyModal from '../components/modals/TermsPolicyModal'


function PasswordHeart({ visible }) {
    return (
        <svg
            viewBox="0 0 24 24"
            width="19"
            height="19"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={`transition-all duration-300 group-hover:scale-110 ${
                visible
                    ? 'scale-105 text-rose-300'
                    : 'text-white/75 group-hover:text-rose-200'
            }`}
        >
            {visible ? (
                <>
                    <path d="M12 21S3 15.5 3 9.2C3 5.8 5.3 3.5 8.2 3.5c1.8 0 3.1 1 3.8 2.2" />
                    <path d="M12 21s9-5.5 9-11.8c0-3.4-2.3-5.7-5.2-5.7-1.8 0-3.1 1-3.8 2.2" />
                    <path d="M12.3 7.8 10 11l2.1 1-1.5 2.3" />
                </>
            ) : (
                <path d="M20.8 8.8c0 5.2-8.8 11.2-8.8 11.2S3.2 14 3.2 8.8C3.2 5.7 5.3 3.5 8.1 3.5c1.7 0 3.1.9 3.9 2.3.8-1.4 2.2-2.3 3.9-2.3 2.8 0 4.9 2.2 4.9 5.3Z" />
            )}
        </svg>
    )
}


// Index 0 (Administrator) starts at the front center; Staff, Supplier, Pharmacist fan behind it
const roleOptions = [
    {
        value: 'admin',
        label: 'Administrator',
        shortLabel: 'Admin',
        shortDesc: 'Full system control',
        description: 'Manage your healthcare operations',
        icon: Shield,
    },
    {
        value: 'staff',
        label: 'Staff',
        shortLabel: 'Staff',
        shortDesc: 'Daily workspace',
        description: 'Access your assigned workspace',
        icon: UserCog,
    },
    {
        value: 'supplier',
        label: 'Supplier',
        shortLabel: 'Supplier',
        shortDesc: 'Orders & logistics',
        description: 'Manage orders and deliveries',
        icon: Truck,
    },
    {
        value: 'pharmacist',
        label: 'Pharmacist',
        shortLabel: 'Pharmacist',
        shortDesc: 'Stock & dispensing',
        description: 'Manage medicines and inventory',
        icon: Pill,
    },
]


function LoginPage() {
    const navigate = useNavigate()
    const { login } = useAuth()
    const { showToast } = useToast()

    const [showPassword, setShowPassword] = useState(false)
    const [selectedRole, setSelectedRole] = useState('')
    const [roleError, setRoleError] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [rememberMe, setRememberMe] = useState(false)
    const [termsModalOpen, setTermsModalOpen] = useState(false)
    const [termsModalTab, setTermsModalTab] = useState('terms')

    // UI-only state for the stacked card carousel (0 = Administrator in front)
    const [focusedIndex, setFocusedIndex] = useState(0)
    const hoverLockUntilRef = useRef(0)

    const openTerms = (tab = 'terms') => {
        setTermsModalTab(tab)
        setTermsModalOpen(true)
    }

    const handleCardHover = (index) => {
        if (index === focusedIndex) return
        const now = Date.now()
        if (now < hoverLockUntilRef.current) return
        hoverLockUntilRef.current = now + 340
        setFocusedIndex(index)
    }

    const handleCardSelect = (index, roleValue) => {
        setFocusedIndex(index)
        setSelectedRole(roleValue)
        setRoleError('')
    }

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({ mode: 'onBlur' })

    const onSubmit = async (data) => {
        if (!selectedRole) {
            setRoleError('Please select your role')
            return
        }

        setRoleError('')
        setIsLoading(true)

        try {
            const emailInput = (data.email || data.identifier || '').trim()
            await login(emailInput, data.password, selectedRole)
            showToast(`Welcome back! Authenticated as ${selectedRole}`, 'success')
            navigate('/')
        } catch (e) {
            showToast(e.message || 'Login failed. Please verify credentials.', 'error')
        } finally {
            setIsLoading(false)
        }
    }

    const activeRoleObj = roleOptions.find((role) => role.value === selectedRole)

    // Relative position + gentle fan tilt matching the glass coverflow mockup
    const getCardSlotStyle = (index) => {
        const total = roleOptions.length
        const rel = (index - focusedIndex + total) % total

        if (rel === 0) {
            return {
                slot: 'center',
                className: 'z-30 opacity-100',
                style: {
                    transform: 'translateX(0%) translateY(0px) rotate(0deg) scale(1) translateZ(0)',
                },
            }
        }
        if (rel === 3) {
            // Back Left (Pharmacist initially)
            return {
                slot: 'left',
                className: 'z-20 opacity-90 hover:opacity-100',
                style: {
                    transform: 'translateX(-72%) translateY(3px) rotate(-4deg) scale(0.84) translateZ(0)',
                },
            }
        }
        if (rel === 1) {
            // Back Right 1 (Staff initially)
            return {
                slot: 'right',
                className: 'z-20 opacity-90 hover:opacity-100',
                style: {
                    transform: 'translateX(68%) translateY(3px) rotate(4deg) scale(0.84) translateZ(0)',
                },
            }
        }
        // rel === 2: Far Right back card (Supplier initially)
        return {
            slot: 'far-right',
            className: 'z-10 opacity-75 hover:opacity-95',
            style: {
                transform: 'translateX(118%) translateY(6px) rotate(7deg) scale(0.72) translateZ(0)',
            },
        }
    }

    const inputBase = `
        w-full rounded-xl border border-white/30 bg-white/[0.14] px-4 py-2.5
        text-sm font-medium text-white outline-none transition-all duration-300
        placeholder:font-normal placeholder:text-white/60
        hover:border-white/45 hover:bg-white/[0.18]
        focus:border-teal-200/80 focus:bg-white/[0.22]
        focus:ring-4 focus:ring-teal-200/20
        dark:border-teal-200/20 dark:bg-slate-900/35
        dark:placeholder:text-teal-100/45
        dark:hover:border-teal-300/35 dark:hover:bg-slate-900/45
        dark:focus:border-teal-300/70 dark:focus:bg-slate-900/55
        dark:focus:ring-teal-400/20
    `

    const labelBase = `
        mb-1.5 block text-[12px] font-semibold tracking-wide
        text-white/90 dark:text-teal-50/90
    `

    return (
        <main
            className="
                relative flex min-h-screen w-full items-center justify-center
                overflow-x-hidden overflow-y-auto px-4 py-8 sm:px-6
                bg-[radial-gradient(circle_at_12%_12%,#a5e3d1_0%,#47aca0_34%,#126f77_68%,#063547_100%)]
                dark:bg-[radial-gradient(circle_at_12%_12%,#145c59_0%,#0b3b42_38%,#05212c_72%,#020e16_100%)]
                text-white transition-colors duration-500
            "
        >
            <style>{`
                @keyframes fadeUp {
                    from { opacity: 0; transform: translateY(16px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes orbFloatA {
                    0%, 100% { transform: translate(0px, 0px) scale(1); }
                    50% { transform: translate(-8px, -14px) scale(1.03); }
                }
                @keyframes orbFloatB {
                    0%, 100% { transform: translate(0px, 0px) scale(1); }
                    50% { transform: translate(10px, 12px) scale(1.04); }
                }
                @keyframes orbFloatC {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-10px); }
                }
                @keyframes popIn {
                    0% { opacity: 0; transform: scale(0.75); }
                    70% { transform: scale(1.08); }
                    100% { opacity: 1; transform: scale(1); }
                }
                @keyframes gentleShake {
                    0%, 100% { transform: translateX(0); }
                    20%, 60% { transform: translateX(-5px); }
                    40%, 80% { transform: translateX(5px); }
                }
                .animate-fade-up {
                    animation: fadeUp 0.65s cubic-bezier(0.16, 1, 0.3, 1) both;
                }
                .animate-orb-a {
                    animation: orbFloatA 10s ease-in-out infinite;
                }
                .animate-orb-b {
                    animation: orbFloatB 12s ease-in-out infinite;
                }
                .animate-orb-c {
                    animation: orbFloatC 8s ease-in-out infinite;
                }
                .animate-pop-in {
                    animation: popIn 0.28s cubic-bezier(0.16, 1, 0.3, 1) both;
                }
                .animate-shake {
                    animation: gentleShake 0.36s ease-in-out;
                }
            `}</style>

            {/* Ambient far-right floating 3D orb (matches reference composition) */}
            <div className="pointer-events-none fixed inset-0 overflow-hidden">
                <div
                    className="
                        animate-orb-c hidden md:block absolute right-[8%] lg:right-[14%] top-[53%]
                        h-24 w-24 lg:h-28 lg:w-28 rounded-full
                        bg-[radial-gradient(circle_at_30%_28%,#d8ffe9_0%,#6ee7b7_42%,#0e7a78_80%,#06434e_100%)]
                        dark:bg-[radial-gradient(circle_at_30%_28%,#a7f3d0_0%,#2dd4bf_45%,#0b555a_82%,#03242d_100%)]
                        shadow-[0_24px_45px_rgba(3,41,51,0.38)]
                    "
                />
            </div>

            {/* Centered Stage Wrapper (anchors the top-right & bottom-left orbs to the glass card) */}
            <div className="relative z-10 my-auto w-full max-w-[465px]">

                {/* Orb 1: Large sharp 3D sphere peeking behind top-right of the glass card */}
                <div
                    aria-hidden="true"
                    className="
                        animate-orb-a pointer-events-none absolute -right-12 -top-12 sm:-right-16 sm:-top-14
                        z-0 h-44 w-44 sm:h-52 sm:w-52 rounded-full
                        bg-[radial-gradient(circle_at_28%_24%,#e5ffef_0%,#86f1c5_36%,#1aa396_70%,#07515e_100%)]
                        dark:bg-[radial-gradient(circle_at_28%_24%,#a7f3d0_0%,#34d399_38%,#0d6e6e_74%,#042834_100%)]
                        shadow-[0_28px_60px_rgba(4,48,58,0.42)]
                    "
                />

                {/* Orb 2: Soft glowing blurred sphere peeking behind bottom-left of the glass card */}
                <div
                    aria-hidden="true"
                    className="
                        animate-orb-b pointer-events-none absolute -left-14 bottom-12 sm:-left-20 sm:bottom-14
                        z-0 h-40 w-40 sm:h-48 sm:w-48 rounded-full blur-[16px]
                        bg-[radial-gradient(circle_at_35%_30%,#d4ffe8_0%,#6ee7b7_45%,#10857d_85%,transparent_100%)]
                        dark:bg-[radial-gradient(circle_at_35%_30%,#6ee7b7_0%,#14b8a6_45%,#084b52_85%,transparent_100%)]
                        opacity-90
                    "
                />

                {/* =====================================================
                    CENTERED FROSTED GLASS LOGIN CARD
                ====================================================== */}
                <section
                    className="
                        animate-fade-up relative z-10 overflow-hidden
                        rounded-[28px] border border-white/35
                        bg-gradient-to-b from-white/[0.20] via-white/[0.12] to-white/[0.08]
                        px-6 py-6 sm:px-8 sm:py-7
                        shadow-[0_32px_90px_-20px_rgba(3,37,48,0.52),inset_0_1px_1px_rgba(255,255,255,0.45)]
                        backdrop-blur-2xl
                        dark:border-teal-200/20
                        dark:from-slate-900/50 dark:via-slate-900/40 dark:to-slate-950/55
                        dark:shadow-[0_32px_90px_-20px_rgba(0,0,0,0.75),inset_0_1px_1px_rgba(153,246,228,0.22)]
                    "
                >
                    {/* Subtle specular glass highlight along the top edge */}
                    <div className="pointer-events-none absolute inset-x-10 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/70 to-transparent" />

                    {/* Header: Brand + Badge + Heading */}
                    <div className="mb-5 text-center">
                        {/* Remove `bg-white/90 px-3 py-1.5` if your Logo SVG already renders in light/white color */}
                        <div className="mb-3 flex justify-center">
                            <div className="inline-flex items-center justify-center rounded-2xl bg-white/90 px-3.5 py-1.5 shadow-md shadow-teal-950/15 ring-1 ring-white/50 backdrop-blur-md">
                                <Logo size={126} />
                            </div>
                        </div>

                        <div className="
                            mb-3 inline-flex items-center gap-1.5 rounded-full
                            border border-white/25 bg-white/[0.14] px-3.5 py-1
                            text-[10px] font-bold uppercase tracking-[0.18em]
                            text-white/95 shadow-sm backdrop-blur-md
                            dark:border-teal-300/20 dark:bg-teal-400/10 dark:text-teal-100
                        ">
                            <Sparkles size={11} className="text-emerald-200" />
                            SECURE HEALTHCARE PORTAL
                        </div>

                        <h1 className="text-[28px] font-extrabold tracking-tight text-white sm:text-[31px]">
                            Welcome Back
                            <span className="text-emerald-300">.</span>
                        </h1>

                        <p className="mx-auto mt-1 max-w-[300px] text-xs leading-5 text-white/80 sm:text-[12.5px] dark:text-teal-100/75">
                            Sign in to your workspace and take control of your medical inventory.
                        </p>
                    </div>

                    {/* Login Form */}
                    <form
                        onSubmit={handleSubmit(onSubmit)}
                        noValidate
                        className="space-y-3.5"
                    >
                        {/* Username / Email */}
                        <div>
                            <label htmlFor="identifier" className={labelBase}>
                                Username or Email
                            </label>

                            <div className="group relative">
                                <Mail
                                    size={16}
                                    className="
                                        pointer-events-none absolute left-3.5 top-1/2
                                        -translate-y-1/2 text-white/70 transition-colors
                                        duration-200 group-focus-within:text-white
                                    "
                                />

                                <input
                                    id="identifier"
                                    type="text"
                                    autoComplete="username"
                                    placeholder="Enter username or email"
                                    aria-invalid={Boolean(errors.identifier)}
                                    {...register('identifier', {
                                        required: 'Username or email is required',
                                        minLength: {
                                            value: 2,
                                            message: 'Minimum 2 characters',
                                        },
                                    })}
                                    className={`
                                        ${inputBase}
                                        pl-10
                                        ${errors.identifier
                                            ? '!border-rose-300/90 !ring-4 !ring-rose-400/20'
                                            : ''
                                        }
                                    `}
                                />
                            </div>

                            {errors.identifier && (
                                <p className="mt-1 flex items-center gap-1.5 text-[11.5px] font-medium text-rose-200">
                                    <AlertCircle size={12.5} className="shrink-0" />
                                    {errors.identifier.message}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div>
                            <label htmlFor="password" className={labelBase}>
                                Password
                            </label>

                            <div className="group relative">
                                <LockKeyhole
                                    size={16}
                                    className="
                                        pointer-events-none absolute left-3.5 top-1/2
                                        -translate-y-1/2 text-white/70 transition-colors
                                        duration-200 group-focus-within:text-white
                                    "
                                />

                                <input
                                    id="password"
                                    type={showPassword ? 'text' : 'password'}
                                    autoComplete="current-password"
                                    placeholder="Enter your password"
                                    aria-invalid={Boolean(errors.password)}
                                    {...register('password', {
                                        required: 'Password is required',
                                        minLength: {
                                            value: 6,
                                            message: 'Minimum 6 characters',
                                        },
                                    })}
                                    className={`
                                        ${inputBase}
                                        pl-10 pr-11
                                        ${errors.password
                                            ? '!border-rose-300/90 !ring-4 !ring-rose-400/20'
                                            : ''
                                        }
                                    `}
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(value => !value)}
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                    aria-pressed={showPassword}
                                    title={showPassword ? 'Hide password' : 'Show password'}
                                    className="
                                        group absolute inset-y-1 right-1
                                        flex w-9 items-center justify-center
                                        rounded-lg transition-all duration-200
                                        hover:bg-white/15 focus:outline-none
                                        focus:ring-2 focus:ring-white/40
                                    "
                                >
                                    <PasswordHeart visible={showPassword} />
                                </button>
                            </div>

                            {errors.password && (
                                <p className="mt-1 flex items-center gap-1.5 text-[11.5px] font-medium text-rose-200">
                                    <AlertCircle size={12.5} className="shrink-0" />
                                    {errors.password.message}
                                </p>
                            )}
                        </div>

                        {/* ============================================
                            GLASS STACKED COVERFLOW ROLE SELECTOR
                        ============================================ */}
                        <div className="pt-0.5">
                            <div className="mb-1.5 flex items-center justify-between">
                                <span className="text-[12px] font-semibold tracking-wide text-white/90">
                                    Sign in as
                                </span>

                                {activeRoleObj ? (
                                    <span
                                        key={activeRoleObj.value}
                                        className="
                                            animate-pop-in inline-flex items-center gap-1
                                            rounded-full border border-emerald-200/40
                                            bg-emerald-400/20 px-2.5 py-0.5
                                            text-[10.5px] font-bold text-emerald-100
                                            backdrop-blur-md
                                        "
                                    >
                                        <CheckCircle2 size={11} />
                                        {activeRoleObj.label}
                                    </span>
                                ) : (
                                    <span className="text-[10.5px] font-medium text-white/65">
                                        Hover a card · Click to choose
                                    </span>
                                )}
                            </div>

                            {/* Compact Tilted Glass Card Stage */}
                            <div
                                role="radiogroup"
                                aria-label="Select your role"
                                className={`
                                    relative flex h-[126px] items-center justify-center
                                    overflow-x-clip overflow-y-visible
                                    ${roleError ? 'animate-shake' : ''}
                                `}
                            >
                                <div className="relative flex h-full w-full -translate-x-3 items-center justify-center sm:-translate-x-4">
                                    {roleOptions.map((role, index) => {
                                        const Icon = role.icon
                                        const { slot, className: slotClass, style: slotStyle } = getCardSlotStyle(index)
                                        const isFront = slot === 'center'
                                        const isSelected = selectedRole === role.value

                                        return (
                                            <div
                                                key={role.value}
                                                role="radio"
                                                tabIndex={isFront ? 0 : -1}
                                                aria-checked={isSelected}
                                                aria-label={`${role.label}: ${role.description}`}
                                                onMouseEnter={() => handleCardHover(index)}
                                                onClick={() => handleCardSelect(index, role.value)}
                                                onKeyDown={(e) => {
                                                    if (e.key === 'Enter' || e.key === ' ') {
                                                        e.preventDefault()
                                                        handleCardSelect(index, role.value)
                                                    } else if (e.key === 'ArrowRight') {
                                                        e.preventDefault()
                                                        setFocusedIndex((prev) => (prev + 1) % roleOptions.length)
                                                    } else if (e.key === 'ArrowLeft') {
                                                        e.preventDefault()
                                                        setFocusedIndex((prev) => (prev - 1 + roleOptions.length) % roleOptions.length)
                                                    }
                                                }}
                                                style={{
                                                    ...slotStyle,
                                                    transition:
                                                        'transform 440ms cubic-bezier(0.22, 1, 0.36, 1), opacity 320ms ease, box-shadow 320ms ease',
                                                }}
                                                className={`
                                                    absolute h-[112px] w-[114px] cursor-pointer select-none
                                                    overflow-hidden rounded-[18px] backdrop-blur-xl
                                                    sm:h-[116px] sm:w-[122px]
                                                    ${slotClass}
                                                    ${isFront
                                                        ? `
                                                            border border-white/50
                                                            bg-gradient-to-b from-[#0b4a4f]/90 via-[#0d5c5f]/85 to-[#08454a]/95
                                                            shadow-[0_16px_32px_-8px_rgba(2,34,42,0.58),inset_0_1px_1px_rgba(255,255,255,0.45)]
                                                            dark:from-[#08353b]/95 dark:via-[#0b4b50]/90 dark:to-[#052930]/95
                                                        `
                                                        : `
                                                            border border-white/30
                                                            bg-white/[0.16]
                                                            shadow-[0_10px_22px_-6px_rgba(3,40,49,0.28)]
                                                            hover:bg-white/[0.22]
                                                            dark:border-teal-200/20 dark:bg-teal-950/50
                                                        `
                                                    }
                                                    ${isSelected && isFront
                                                        ? 'ring-2 ring-emerald-300/90 ring-offset-2 ring-offset-teal-900/40'
                                                        : ''
                                                    }
                                                    ${roleError && isFront && !selectedRole
                                                        ? 'ring-2 ring-rose-300/90 ring-offset-2 ring-offset-teal-900/40'
                                                        : ''
                                                    }
                                                `}
                                            >
                                                {/* Subtle top glow on active card */}
                                                {isFront && (
                                                    <div className="pointer-events-none absolute -top-6 left-1/2 h-14 w-24 -translate-x-1/2 rounded-full bg-emerald-300/25 blur-xl" />
                                                )}

                                                {/* Back-card peeking content */}
                                                {!isFront && (
                                                    <div
                                                        className={`
                                                            relative z-10 flex h-full flex-col items-center
                                                            justify-center px-2 text-center text-white/90
                                                            ${slot === 'left' ? 'pr-4' : 'pl-4'}
                                                        `}
                                                    >
                                                        <span className="mb-1.5 flex h-7 w-7 items-center justify-center rounded-lg border border-white/25 bg-white/15 backdrop-blur-md">
                                                            <Icon size={13} />
                                                        </span>
                                                        <span className="text-[10.5px] font-bold leading-tight text-white">
                                                            {role.shortLabel}
                                                        </span>
                                                        <span className="mt-0.5 line-clamp-1 text-[8.5px] text-white/70">
                                                            {role.shortDesc}
                                                        </span>
                                                    </div>
                                                )}

                                                {/* Front card active content */}
                                                <div
                                                    className={`
                                                        relative z-10 flex h-full flex-col items-center
                                                        justify-between px-2.5 py-2.5 text-center text-white
                                                        transition-opacity duration-300
                                                        ${isFront ? 'opacity-100' : 'pointer-events-none opacity-0'}
                                                    `}
                                                >
                                                    <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/30 bg-white/15 shadow-inner backdrop-blur-md">
                                                        <Icon size={14} className="text-emerald-200" />
                                                    </div>

                                                    <div className="w-full">
                                                        <h3 className="text-[12px] font-bold leading-tight tracking-tight text-white">
                                                            {role.label}
                                                        </h3>
                                                        <p className="mt-0.5 line-clamp-1 text-[9px] text-teal-100/80">
                                                            {role.shortDesc}
                                                        </p>
                                                    </div>

                                                    <span
                                                        className={`
                                                            inline-flex items-center gap-1 rounded-full
                                                            px-3 py-0.5 text-[9.5px] font-bold
                                                            shadow-sm transition-all duration-300
                                                            ${isSelected
                                                                ? 'bg-white text-teal-900 shadow-emerald-400/30'
                                                                : 'bg-white/90 text-teal-950 hover:bg-white hover:scale-105'
                                                            }
                                                        `}
                                                    >
                                                        {isSelected ? (
                                                            <>
                                                                Selected
                                                                <Check size={10} strokeWidth={3} className="text-teal-700" />
                                                            </>
                                                        ) : (
                                                            'Choose'
                                                        )}
                                                    </span>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>

                            {/* Pagination Dots */}
                            <div className="mt-1.5 flex items-center justify-center gap-1.5">
                                {roleOptions.map((role, index) => {
                                    const isFocused = index === focusedIndex
                                    const isChosen = selectedRole === role.value
                                    return (
                                        <button
                                            key={role.value}
                                            type="button"
                                            onClick={() => setFocusedIndex(index)}
                                            aria-label={`View ${role.label} card`}
                                            className={`
                                                h-1.5 rounded-full transition-all duration-300
                                                ${isFocused
                                                    ? `w-4 ${isChosen ? 'bg-emerald-300' : 'bg-white'}`
                                                    : `w-1.5 ${isChosen ? 'bg-emerald-300/75' : 'bg-white/35 hover:bg-white/60'}`
                                                }
                                            `}
                                        />
                                    )
                                })}
                            </div>

                            {roleError && (
                                <p className="mt-1.5 flex items-center justify-center gap-1.5 text-[11.5px] font-medium text-rose-200">
                                    <AlertCircle size={12.5} className="shrink-0" />
                                    {roleError}
                                </p>
                            )}
                        </div>

                        {/* Remember / Forgot */}
                        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                            <label className="group flex cursor-pointer items-center gap-2 text-xs font-medium text-white/90 transition hover:text-white">
                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={event => setRememberMe(event.target.checked)}
                                    className="
                                        h-3.5 w-3.5 cursor-pointer rounded
                                        border-white/40 bg-white/20 accent-emerald-400
                                        focus:ring-2 focus:ring-emerald-300/40
                                    "
                                />
                                <span>Remember Me</span>
                            </label>

                            <Link
                                to="/forgot-password"
                                className="
                                    text-xs font-semibold text-white/90 transition
                                    hover:text-white hover:underline hover:underline-offset-4
                                "
                            >
                                Forgot Password?
                            </Link>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isLoading}
                            className="
                                group relative flex w-full items-center justify-center gap-2
                                overflow-hidden rounded-xl
                                bg-gradient-to-r from-[#028088] via-[#10a894] to-[#27c98f]
                                px-5 py-3 text-sm font-bold tracking-wide text-white
                                shadow-[0_12px_30px_-8px_rgba(16,185,129,0.55)]
                                ring-1 ring-white/25
                                transition-all duration-300
                                hover:-translate-y-0.5 hover:brightness-105
                                hover:shadow-[0_16px_36px_-8px_rgba(39,201,143,0.65)]
                                active:translate-y-0 active:scale-[0.99]
                                focus:outline-none focus:ring-4 focus:ring-emerald-300/35
                                disabled:cursor-not-allowed disabled:opacity-60
                                disabled:hover:translate-y-0
                            "
                        >
                            {/* Shimmer hover sweep */}
                            <span className="
                                pointer-events-none absolute inset-0 -translate-x-full
                                bg-gradient-to-r from-transparent via-white/25 to-transparent
                                transition-transform duration-700 group-hover:translate-x-full
                            " />

                            {isLoading ? (
                                <>
                                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                    <span>Signing In...</span>
                                </>
                            ) : (
                                <>
                                    <span>Sign In to MediStock</span>
                                    <ArrowRight
                                        size={16}
                                        className="transition-transform duration-300 group-hover:translate-x-1"
                                    />
                                </>
                            )}
                        </button>
                    </form>

                    {/* Register Link */}
                    <div className="mt-4 text-center text-xs text-white/80">
                        Don&apos;t have an account?{' '}
                        <Link
                            to="/register"
                            className="font-bold text-white transition hover:text-emerald-200 hover:underline hover:underline-offset-4"
                        >
                            Create Account
                        </Link>
                    </div>

                    {/* Hairline Glass Divider + Footer */}
                    <div className="mt-4 border-t border-white/15 pt-3.5 text-center">
                        <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-[10.5px] font-medium text-white/75">
                            <button
                                type="button"
                                onClick={() => openTerms('terms')}
                                className="cursor-pointer transition hover:text-white hover:underline"
                            >
                                Terms &amp; Conditions
                            </button>
                            <span className="text-white/40">•</span>
                            <button
                                type="button"
                                onClick={() => openTerms('privacy')}
                                className="cursor-pointer transition hover:text-white hover:underline"
                            >
                                Privacy Policy
                            </button>
                            <span className="text-white/40">•</span>
                            <span>HIPAA &amp; GxP Verified</span>
                        </div>

                        <div className="mt-2 flex items-center justify-center gap-1.5 text-[10.5px] font-medium text-white/70">
                            <ShieldCheck size={13} className="text-emerald-200" />
                            Secure access for healthcare inventory management
                        </div>
                    </div>
                </section>
            </div>

            {/* Terms & Conditions / Privacy Policy Modal */}
            <TermsPolicyModal
                isOpen={termsModalOpen}
                onClose={() => setTermsModalOpen(false)}
                initialTab={termsModalTab}
            />
        </main>
    )
}

export default LoginPage