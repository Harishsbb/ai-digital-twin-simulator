import React, { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Mail,
  Eye,
  EyeOff,
  User,
  AlertCircle,
  Loader2,
  CheckCircle2,
  XCircle,
  X,
  FileText,
  ArrowRight,
  Layers,
  Brain,
  Box,
  Activity,
  Gauge,
  Thermometer,
  Sliders,
} from 'lucide-react'
import { useAuth } from '../context/useAuth'

/** Sharp royal-blue gear/cube emblem matching LoginPage */
const IndustrialTwinMark: React.FC = () => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-7 h-7 shrink-0"
    aria-hidden="true"
  >
    <path
      d="M15.6 2H20.4L21.3 5.5C22.4 5.8 23.4 6.2 24.3 6.8L27.4 4.9L30.8 8.3L28.9 11.4C29.5 12.3 29.9 13.3 30.2 14.4L33.7 15.3V20.1L30.2 21C29.9 22.1 29.5 23.1 28.9 24L30.8 27.1L27.4 30.5L24.3 28.6C23.4 29.2 22.4 29.6 21.3 29.9L20.4 33.4H15.6L14.7 29.9C13.6 29.6 12.6 29.2 11.7 28.6L8.6 30.5L5.2 27.1L7.1 24C6.5 23.1 6.1 22.1 5.8 21L2.3 20.1V15.3L5.8 14.4C6.1 13.3 6.5 12.3 7.1 11.4L5.2 8.3L8.6 4.9L11.7 6.8C12.6 6.2 13.6 5.8 14.7 5.5L15.6 2Z"
      fill="#0F52F2"
    />
    <path d="M18 10L25 14L18 18L11 14L18 10Z" fill="#FFFFFF" />
    <path d="M11 15.6L17.2 19.1V25.8L11 22.3V15.6Z" fill="#DBEAFE" />
    <path d="M25 15.6L18.8 19.1V25.8L25 22.3V15.6Z" fill="#FFFFFF" />
  </svg>
)

/** Crisp golden-yellow L-shaped corner registration brackets framing the register card */
const CornerBrackets: React.FC = () => (
  <>
    <span className="pointer-events-none absolute -top-2.5 -left-2.5 w-3.5 h-3.5 border-t-2 border-l-2 border-[#F2C92E]" />
    <span className="pointer-events-none absolute -top-2.5 -right-2.5 w-3.5 h-3.5 border-t-2 border-r-2 border-[#F2C92E]" />
    <span className="pointer-events-none absolute -bottom-2.5 -left-2.5 w-3.5 h-3.5 border-b-2 border-l-2 border-[#F2C92E]" />
    <span className="pointer-events-none absolute -bottom-2.5 -right-2.5 w-3.5 h-3.5 border-b-2 border-r-2 border-[#F2C92E]" />
  </>
)

type InfoModalType = null | 'features' | 'specs'

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate()
  const { register, isAuthenticated } = useAuth()
  const nameInputRef = useRef<HTMLInputElement>(null)

  // Form state
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [acceptTerms, setAcceptTerms] = useState(false)
  const [showTermsModal, setShowTermsModal] = useState(false)
  const [infoModal, setInfoModal] = useState<InfoModalType>(null)

  const [errors, setErrors] = useState<{
    name?: string
    email?: string
    password?: string
    confirmPassword?: string
    terms?: string
    general?: string
  }>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Redirect if already authenticated
  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/', { replace: true })
    }
  }, [isAuthenticated, navigate])

  const focusName = () => {
    nameInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    setTimeout(() => nameInputRef.current?.focus(), 180)
  }

  // Live password validation checks
  const hasMinLength = password.length >= 8
  const hasLetter = /[a-zA-Z]/.test(password)
  const hasNumber = /[0-9]/.test(password)
  const passwordsMatch = password.length > 0 && password === confirmPassword

  const validate = (): boolean => {
    const newErrors: {
      name?: string
      email?: string
      password?: string
      confirmPassword?: string
      terms?: string
    } = {}

    const trimmedName = name.trim()
    const trimmedEmail = email.trim()

    if (!trimmedName) {
      newErrors.name = 'Full name is required'
    } else if (trimmedName.length < 2) {
      newErrors.name = 'Full name must be at least 2 characters'
    }

    if (!trimmedEmail) {
      newErrors.email = 'Email address is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!password) {
      newErrors.password = 'Password is required'
    } else if (!hasMinLength || !hasLetter || !hasNumber) {
      newErrors.password =
        'Password must be at least 8 characters and contain both letters and numbers'
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = 'Confirm your password'
    } else if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    if (!acceptTerms) {
      newErrors.terms = 'You must accept the terms and conditions to proceed'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)
    setErrors({})

    try {
      await register({
        name: name.trim(),
        email: email.trim(),
        password,
      })
      navigate('/', { replace: true })
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to register. Please try again with a different email address.'
      setErrors({ general: message })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen w-full lg:h-screen lg:overflow-hidden relative bg-[#080F1E] text-white font-sans flex flex-col selection:bg-[#0F52F2] selection:text-white">
      {/* Ambient Full-Bleed Motor Backdrop (gives the right frosted panel rich depth) */}
      <div className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden">
        <img
          src="/industrial_motor_hero.jpg"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover object-center scale-105 blur-[3px] opacity-65"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,12,24,0.58) 0%, rgba(7,14,28,0.42) 50%, rgba(6,12,24,0.72) 100%)',
          }}
        />
      </div>

      {/* Edge-to-Edge Architectural Shell */}
      <div className="relative z-10 flex-1 flex flex-col min-h-0 w-full">
        {/* Top White Architectural Navigation Bar */}
        <header className="h-[56px] sm:h-[58px] bg-white text-[#0E172A] flex items-stretch justify-between border-b border-[#E2E8F0] shrink-0">
          {/* Brand Block */}
          <Link to="/login" className="flex items-center gap-2.5 px-5 sm:px-7 shrink-0">
            <IndustrialTwinMark />
            <span className="font-heading font-bold text-[17px] tracking-[-0.025em] text-[#0E172A] whitespace-nowrap">
              AI Digital Twin
            </span>
          </Link>

          {/* Right Navigation Cells + Royal Blue CTA */}
          <div className="flex items-stretch">
            <nav className="hidden md:flex items-stretch" aria-label="Primary">
              <Link
                to="/login"
                className="px-5 lg:px-6 flex items-center text-[12.5px] font-medium text-[#334155] border-l border-[#E5E7EB] hover:bg-slate-50 hover:text-[#0E172A] transition-colors"
              >
                Login
              </Link>
              <button
                type="button"
                onClick={() => setInfoModal('features')}
                className="px-5 lg:px-6 flex items-center text-[12.5px] font-medium text-[#334155] border-l border-[#E5E7EB] hover:bg-slate-50 hover:text-[#0E172A] transition-colors cursor-pointer"
              >
                Features
              </button>
              <button
                type="button"
                onClick={() => setInfoModal('specs')}
                className="px-5 lg:px-6 flex items-center text-[12.5px] font-medium text-[#334155] border-l border-[#E5E7EB] hover:bg-slate-50 hover:text-[#0E172A] transition-colors cursor-pointer"
              >
                Motor Specs
              </button>
              <button
                type="button"
                onClick={focusName}
                className="relative px-5 lg:px-6 flex items-center text-[12.5px] font-semibold text-[#0E172A] border-l border-[#E5E7EB] hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <span>Register</span>
                {/* Tiny active corner tick matching LoginPage navbar */}
                <span className="absolute right-1.5 bottom-1.5 w-1.5 h-1.5 border-r border-b border-[#0E172A]/60" />
              </button>
            </nav>

            <Link
              to="/login"
              className="px-5 sm:px-7 bg-[#0F52F2] hover:bg-[#0B43CC] text-white flex items-center gap-2 text-[12.5px] font-semibold transition-colors whitespace-nowrap"
            >
              <span>Sign In</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </header>

        {/* Main Two-Column Architectural Grid */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-[minmax(0,1.58fr)_minmax(420px,0.92fr)] min-h-0">
          {/* LEFT COLUMN: Crisp Full-Motor Hero Showcase */}
          <section className="relative flex flex-col justify-between min-h-0 overflow-hidden">
            {/* Dedicated Sharp Motor Photo Framed to Fit Completely Inside Left Column */}
            <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
              <img
                src="/industrial_motor_hero.jpg"
                alt="3-Phase industrial electric induction motor on a precision test bench"
                className="w-full h-full object-cover object-[52%_54%]"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(6,12,24,0.82) 0%, rgba(7,14,28,0.56) 36%, rgba(7,14,28,0.12) 68%, rgba(6,12,24,0.22) 100%)',
                }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(6,12,24,0.28) 0%, rgba(6,12,24,0) 28%, rgba(6,12,24,0.32) 100%)',
                }}
              />
            </div>

            {/* Hero Headline Block */}
            <div className="relative z-10 flex-1 flex flex-col justify-center px-6 sm:px-10 lg:px-12 xl:px-16 py-10 lg:py-6">
              <h1 className="font-heading font-bold text-white text-[36px] sm:text-[48px] xl:text-[60px] leading-[1.03] tracking-[-0.03em] max-w-[600px] drop-shadow-[0_2px_18px_rgba(0,0,0,0.55)]">
                Smart Motors,
                <br />
                Digital Twins
                <br />
                &amp; Real-Time AI!
              </h1>

              <p className="mt-4 sm:mt-5 text-[13.5px] sm:text-[15px] leading-[1.6] text-white/90 max-w-[470px] drop-shadow-[0_1px_12px_rgba(0,0,0,0.65)]">
                Create your operator account to monitor industrial 3-phase induction motors,
                explore the 3D digital twin, and run AI anomaly detection.
              </p>

              {/* Sharp Rectangular CTA Pair (Yellow + White) */}
              <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={focusName}
                  className="h-[42px] sm:h-[44px] px-6 bg-[#F2C92E] hover:bg-[#E0B71F] text-[#0E172A] text-[13px] font-semibold flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Create Account</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <Link
                  to="/login"
                  className="h-[42px] sm:h-[44px] px-6 bg-white hover:bg-slate-100 text-[#0E172A] text-[13px] font-semibold flex items-center transition-colors"
                >
                  Back to Login
                </Link>
              </div>
            </div>

            {/* Bottom-Left 3-Column Hairline Metrics Strip */}
            <div className="relative z-10 grid grid-cols-3 border-t border-white/20 bg-[#060C18]/78 backdrop-blur-md shrink-0 lg:h-[82px]">
              <div className="px-4 sm:px-8 py-3.5 sm:py-4 border-r border-white/20 flex flex-col justify-center">
                <span className="font-mono text-[20px] sm:text-[24px] font-medium text-white leading-none tabular-nums">
                  4
                </span>
                <span className="mt-1.5 text-[11px] sm:text-[12px] text-white/75 leading-snug">
                  Sensor channels
                </span>
              </div>
              <div className="px-4 sm:px-8 py-3.5 sm:py-4 border-r border-white/20 flex flex-col justify-center">
                <span className="font-mono text-[20px] sm:text-[24px] font-medium text-white leading-none tabular-nums">
                  1500
                </span>
                <span className="mt-1.5 text-[11px] sm:text-[12px] text-white/75 leading-snug">
                  Nominal baseline RPM
                </span>
              </div>
              <div className="px-4 sm:px-8 py-3.5 sm:py-4 flex flex-col justify-center">
                <span className="font-mono text-[17px] sm:text-[22px] font-medium text-white leading-none tabular-nums whitespace-nowrap">
                  ISO 10816
                </span>
                <span className="mt-1.5 text-[11px] sm:text-[12px] text-white/75 leading-snug">
                  Vibration standard
                </span>
              </div>
            </div>
          </section>

          {/* RIGHT COLUMN: Translucent Frosted Frame Containing Corner-Bracketed Register Card */}
          <aside className="border-t lg:border-t-0 lg:border-l border-white/20 bg-[#0A1324]/45 backdrop-blur-[12px] flex flex-col justify-between min-h-0">
            <div className="flex-1 flex items-center justify-center px-6 sm:px-8 lg:px-10 py-6 lg:py-4 min-h-0 lg:overflow-y-auto">
              <div className="relative w-full max-w-[404px] my-auto">
                <CornerBrackets />

                {/* Sharp Architectural White Registration Card */}
                <div className="bg-white text-[#0E172A] border border-white/60 shadow-[0_24px_60px_rgba(0,0,0,0.48)] px-5 py-4 sm:px-6 sm:py-5">
                  {/* Top Micro Status Bar */}
                  <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-[#E5E7EB]">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-[#0F52F2]" />
                      <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-[#475569] uppercase">
                        New Operator
                      </span>
                    </div>
                    <span className="font-mono text-[9.5px] font-semibold tracking-[0.1em] text-[#059669] bg-[#ECFDF5] border border-[#A7F3D0] px-2 py-0.5 uppercase">
                      Online
                    </span>
                  </div>

                  {/* Card Heading */}
                  <div className="mb-3">
                    <h2 className="font-heading font-bold text-[22px] text-[#0E172A] tracking-[-0.025em] leading-tight">
                      Create Account
                    </h2>
                    <p className="mt-0.5 text-[11.5px] text-[#64748B]">
                      Register to access motor telemetry &amp; 3D digital twin
                    </p>
                  </div>

                  {/* General Error Banner */}
                  {errors.general && (
                    <div
                      role="alert"
                      className="mb-2.5 p-2.5 bg-[#FEF2F2] border border-[#FECACA] flex items-start gap-2 text-[11px] text-[#991B1B]"
                    >
                      <AlertCircle className="w-3.5 h-3.5 text-[#EF4444] shrink-0 mt-0.5" />
                      <div className="leading-relaxed font-medium">{errors.general}</div>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-2.5" noValidate>
                    {/* Full Name Field */}
                    <div>
                      <label
                        htmlFor="register-name"
                        className="block text-[10.5px] font-semibold text-[#1E293B] uppercase tracking-[0.04em] mb-1"
                      >
                        Full Name
                      </label>
                      <div className="relative">
                        <input
                          ref={nameInputRef}
                          id="register-name"
                          type="text"
                          autoComplete="name"
                          value={name}
                          onChange={(e) => {
                            setName(e.target.value)
                            if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }))
                          }}
                          placeholder="Harish Bavah"
                          className={`w-full h-[36px] bg-[#F8FAFC] border rounded-none pl-3 pr-9 text-[12.5px] text-[#0E172A] placeholder-[#94A3B8] transition-colors focus:outline-none focus:bg-white ${
                            errors.name
                              ? 'border-[#EF4444] focus:ring-1 focus:ring-[#EF4444]'
                              : 'border-[#CBD5E1] focus:border-[#0F52F2] focus:ring-1 focus:ring-[#0F52F2]'
                          }`}
                        />
                        <User
                          className="w-3.5 h-3.5 text-[#94A3B8] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                          strokeWidth={1.7}
                        />
                      </div>
                      {errors.name && (
                        <p className="mt-0.5 text-[10.5px] text-[#DC2626] font-medium flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Email Field */}
                    <div>
                      <label
                        htmlFor="register-email"
                        className="block text-[10.5px] font-semibold text-[#1E293B] uppercase tracking-[0.04em] mb-1"
                      >
                        Email Address
                      </label>
                      <div className="relative">
                        <input
                          id="register-email"
                          type="email"
                          autoComplete="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value)
                            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
                          }}
                          placeholder="operator@digitaltwin.ai"
                          className={`w-full h-[36px] bg-[#F8FAFC] border rounded-none pl-3 pr-9 text-[12.5px] text-[#0E172A] placeholder-[#94A3B8] transition-colors focus:outline-none focus:bg-white ${
                            errors.email
                              ? 'border-[#EF4444] focus:ring-1 focus:ring-[#EF4444]'
                              : 'border-[#CBD5E1] focus:border-[#0F52F2] focus:ring-1 focus:ring-[#0F52F2]'
                          }`}
                        />
                        <Mail
                          className="w-3.5 h-3.5 text-[#94A3B8] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                          strokeWidth={1.7}
                        />
                      </div>
                      {errors.email && (
                        <p className="mt-0.5 text-[10.5px] text-[#DC2626] font-medium flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    {/* Password Field */}
                    <div>
                      <label
                        htmlFor="register-password"
                        className="block text-[10.5px] font-semibold text-[#1E293B] uppercase tracking-[0.04em] mb-1"
                      >
                        Password
                      </label>
                      <div className="relative">
                        <input
                          id="register-password"
                          type={showPassword ? 'text' : 'password'}
                          autoComplete="new-password"
                          value={password}
                          onChange={(e) => {
                            setPassword(e.target.value)
                            if (errors.password) {
                              setErrors((prev) => ({ ...prev, password: undefined }))
                            }
                          }}
                          placeholder="••••••••••"
                          className={`w-full h-[36px] bg-[#F8FAFC] border rounded-none pl-3 pr-9 text-[12.5px] text-[#0E172A] placeholder-[#94A3B8] tracking-wider transition-colors focus:outline-none focus:bg-white ${
                            errors.password
                              ? 'border-[#EF4444] focus:ring-1 focus:ring-[#EF4444]'
                              : 'border-[#CBD5E1] focus:border-[#0F52F2] focus:ring-1 focus:ring-[#0F52F2]'
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#0E172A] p-1 transition-colors cursor-pointer"
                        >
                          {showPassword ? (
                            <Eye className="w-3.5 h-3.5" strokeWidth={1.7} />
                          ) : (
                            <EyeOff className="w-3.5 h-3.5" strokeWidth={1.7} />
                          )}
                        </button>
                      </div>
                      {errors.password && (
                        <p className="mt-0.5 text-[10.5px] text-[#DC2626] font-medium flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          <span>{errors.password}</span>
                        </p>
                      )}
                    </div>

                    {/* Confirm Password Field */}
                    <div>
                      <label
                        htmlFor="register-confirm-password"
                        className="block text-[10.5px] font-semibold text-[#1E293B] uppercase tracking-[0.04em] mb-1"
                      >
                        Confirm Password
                      </label>
                      <div className="relative">
                        <input
                          id="register-confirm-password"
                          type={showConfirmPassword ? 'text' : 'password'}
                          autoComplete="new-password"
                          value={confirmPassword}
                          onChange={(e) => {
                            setConfirmPassword(e.target.value)
                            if (errors.confirmPassword) {
                              setErrors((prev) => ({ ...prev, confirmPassword: undefined }))
                            }
                          }}
                          placeholder="••••••••••"
                          className={`w-full h-[36px] bg-[#F8FAFC] border rounded-none pl-3 pr-9 text-[12.5px] text-[#0E172A] placeholder-[#94A3B8] tracking-wider transition-colors focus:outline-none focus:bg-white ${
                            errors.confirmPassword
                              ? 'border-[#EF4444] focus:ring-1 focus:ring-[#EF4444]'
                              : 'border-[#CBD5E1] focus:border-[#0F52F2] focus:ring-1 focus:ring-[#0F52F2]'
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          aria-label={
                            showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'
                          }
                          className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#0E172A] p-1 transition-colors cursor-pointer"
                        >
                          {showConfirmPassword ? (
                            <Eye className="w-3.5 h-3.5" strokeWidth={1.7} />
                          ) : (
                            <EyeOff className="w-3.5 h-3.5" strokeWidth={1.7} />
                          )}
                        </button>
                      </div>
                      {errors.confirmPassword && (
                        <p className="mt-0.5 text-[10.5px] text-[#DC2626] font-medium flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          <span>{errors.confirmPassword}</span>
                        </p>
                      )}
                    </div>

                    {/* Compact Live Password Checklist */}
                    <div className="p-2 bg-[#F8FAFC] border border-[#E2E8F0] font-mono text-[10px]">
                      <div className="grid grid-cols-2 gap-x-2 gap-y-1">
                        <div
                          className={`flex items-center gap-1 ${
                            hasMinLength ? 'text-[#059669]' : 'text-[#64748B]'
                          }`}
                        >
                          {hasMinLength ? (
                            <CheckCircle2 className="w-3 h-3 text-[#10B981] shrink-0" />
                          ) : (
                            <XCircle className="w-3 h-3 text-[#CBD5E1] shrink-0" />
                          )}
                          <span>8+ characters</span>
                        </div>

                        <div
                          className={`flex items-center gap-1 ${
                            hasLetter ? 'text-[#059669]' : 'text-[#64748B]'
                          }`}
                        >
                          {hasLetter ? (
                            <CheckCircle2 className="w-3 h-3 text-[#10B981] shrink-0" />
                          ) : (
                            <XCircle className="w-3 h-3 text-[#CBD5E1] shrink-0" />
                          )}
                          <span>At least 1 letter</span>
                        </div>

                        <div
                          className={`flex items-center gap-1 ${
                            hasNumber ? 'text-[#059669]' : 'text-[#64748B]'
                          }`}
                        >
                          {hasNumber ? (
                            <CheckCircle2 className="w-3 h-3 text-[#10B981] shrink-0" />
                          ) : (
                            <XCircle className="w-3 h-3 text-[#CBD5E1] shrink-0" />
                          )}
                          <span>At least 1 number</span>
                        </div>

                        <div
                          className={`flex items-center gap-1 ${
                            passwordsMatch ? 'text-[#059669]' : 'text-[#64748B]'
                          }`}
                        >
                          {passwordsMatch ? (
                            <CheckCircle2 className="w-3 h-3 text-[#10B981] shrink-0" />
                          ) : (
                            <XCircle className="w-3 h-3 text-[#CBD5E1] shrink-0" />
                          )}
                          <span>Passwords match</span>
                        </div>
                      </div>
                    </div>

                    {/* Terms and Conditions Checkbox */}
                    <div>
                      <label className="flex items-start gap-2 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          id="register-terms"
                          checked={acceptTerms}
                          onChange={(e) => {
                            setAcceptTerms(e.target.checked)
                            if (errors.terms) setErrors((prev) => ({ ...prev, terms: undefined }))
                          }}
                          className="mt-0.5 w-3.5 h-3.5 rounded-none border-[#CBD5E1] accent-[#0F52F2]"
                        />
                        <span className="text-[11px] text-[#475569] leading-snug">
                          I agree to the{' '}
                          <button
                            type="button"
                            onClick={() => setShowTermsModal(true)}
                            className="font-semibold text-[#0F52F2] hover:text-[#0B43CC] hover:underline cursor-pointer"
                          >
                            Terms of Service
                          </button>{' '}
                          and Privacy Guidelines.
                        </span>
                      </label>
                      {errors.terms && (
                        <p className="mt-0.5 text-[10.5px] text-[#DC2626] font-medium flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          <span>{errors.terms}</span>
                        </p>
                      )}
                    </div>

                    {/* Royal Blue Primary Submit Button */}
                    <button
                      type="submit"
                      id="register-submit-button"
                      disabled={isSubmitting}
                      className="w-full h-[40px] rounded-none bg-[#0F52F2] hover:bg-[#0B43CC] active:bg-[#0937AA] text-white text-[13px] font-semibold flex items-center justify-center gap-2 transition-colors focus:outline-none focus:ring-2 focus:ring-[#0F52F2]/40 focus:ring-offset-2 cursor-pointer disabled:opacity-65 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Creating Account...</span>
                        </>
                      ) : (
                        <>
                          <span>Create Account</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>

                  {/* Footer Link to Login */}
                  <div className="mt-3 pt-3 border-t border-[#E5E7EB] text-center text-[11.5px] text-[#64748B]">
                    Already have an account?{' '}
                    <Link
                      to="/login"
                      id="link-to-login"
                      className="font-semibold text-[#0F52F2] hover:text-[#0B43CC] hover:underline transition-colors"
                    >
                      Sign In
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom-Right Tech Stack Strip */}
            <div className="grid grid-cols-3 border-t border-white/20 bg-white/[0.12] backdrop-blur-md text-white shrink-0 lg:h-[82px]">
              <div className="px-3 py-4 border-r border-white/15 flex items-center justify-center gap-1.5 text-[11.5px] sm:text-[12.5px] font-semibold tracking-tight opacity-95 whitespace-nowrap">
                <Layers className="w-4 h-4 text-[#F2C92E] shrink-0" />
                <span>FastAPI</span>
              </div>
              <div className="px-3 py-4 border-r border-white/15 flex items-center justify-center gap-1.5 text-[11.5px] sm:text-[12.5px] font-semibold tracking-tight opacity-95 whitespace-nowrap">
                <Brain className="w-4 h-4 text-[#F2C92E] shrink-0" />
                <span>Isolation Forest</span>
              </div>
              <div className="px-3 py-4 flex items-center justify-center gap-1.5 text-[11.5px] sm:text-[12.5px] font-semibold tracking-tight opacity-95 whitespace-nowrap">
                <Box className="w-4 h-4 text-[#F2C92E] shrink-0" />
                <span>3D Twin</span>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Terms & Conditions Modal */}
      {showTermsModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-4"
        >
          <div className="bg-white text-[#0E172A] rounded-none max-w-lg w-full p-6 shadow-2xl border border-[#CBD5E1] relative max-h-[85vh] flex flex-col">
            <div className="absolute top-0 inset-x-0 h-1 bg-[#0F52F2]" />
            <button
              onClick={() => setShowTermsModal(false)}
              className="absolute top-4 right-4 p-1 text-[#94A3B8] hover:text-[#0E172A] transition-colors cursor-pointer"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-10 h-10 bg-[#EFF6FF] border border-[#BFDBFE] text-[#0F52F2] flex items-center justify-center mb-3">
              <FileText className="w-5 h-5" />
            </div>

            <h3 className="font-heading font-bold text-base text-[#0E172A]">
              Terms of Service &amp; Data Policy
            </h3>

            <div className="mt-3 overflow-y-auto pr-2 space-y-3 text-xs text-[#475569] leading-relaxed flex-1">
              <p>
                Welcome to the <strong>AI Digital Twin Simulator</strong> platform. By creating an
                account, you acknowledge and agree to the following operator guidelines:
              </p>
              <div className="p-3 bg-[#F8FAFC] border border-[#E2E8F0] space-y-1.5">
                <div className="font-semibold text-[#0E172A]">1. Synthetic Telemetry Scope</div>
                <div>
                  All telemetry, sensor readings, and anomaly detection predictions are generated in
                  simulation mode for evaluation and research purposes.
                </div>
              </div>
              <div className="p-3 bg-[#F8FAFC] border border-[#E2E8F0] space-y-1.5">
                <div className="font-semibold text-[#0E172A]">2. Account Security &amp; JWT Handling</div>
                <div>
                  You are responsible for keeping your credentials confidential. Access tokens are
                  cryptographically signed using JWT standards and expire periodically.
                </div>
              </div>
              <div className="p-3 bg-[#F8FAFC] border border-[#E2E8F0] space-y-1.5">
                <div className="font-semibold text-[#0E172A]">3. What-If Isolation</div>
                <div>
                  Simulation scenarios and What-If experiments created within your session are
                  isolated and do not overwrite production baseline models.
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#E5E7EB] flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setAcceptTerms(true)
                  setShowTermsModal(false)
                }}
                className="px-5 h-[38px] bg-[#0F52F2] hover:bg-[#0B43CC] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                Accept &amp; Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quick Info Modals (Features / Motor Specs) */}
      {infoModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-4"
        >
          <div className="bg-white text-[#0E172A] rounded-none max-w-md w-full p-6 shadow-2xl border border-[#CBD5E1] relative">
            <div className="absolute top-0 inset-x-0 h-1 bg-[#F2C92E]" />
            <button
              onClick={() => setInfoModal(null)}
              className="absolute top-4 right-4 p-1 text-[#94A3B8] hover:text-[#0E172A] transition-colors cursor-pointer"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            {infoModal === 'features' ? (
              <>
                <h3 className="font-heading font-bold text-lg text-[#0E172A]">
                  Platform Capabilities
                </h3>
                <p className="text-[12.5px] text-[#64748B] mt-1 mb-4">
                  Everything included in the AI Digital Twin Simulator workspace.
                </p>
                <div className="space-y-3 text-[12.5px]">
                  <div className="flex items-start gap-3 p-3 border border-[#E2E8F0] bg-[#F8FAFC]">
                    <Activity className="w-4 h-4 text-[#0F52F2] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-[#0E172A]">Real-Time Telemetry Stream</div>
                      <div className="text-[#64748B]">
                        Live WebSocket sensor simulation for temperature, vibration, RPM, and current.
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 border border-[#E2E8F0] bg-[#F8FAFC]">
                    <Box className="w-4 h-4 text-[#0F52F2] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-[#0E172A]">Interactive 3D Digital Twin</div>
                      <div className="text-[#64748B]">
                        Inspect motor components with live thermal mapping and vibration displacement.
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 border border-[#E2E8F0] bg-[#F8FAFC]">
                    <Brain className="w-4 h-4 text-[#0F52F2] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-[#0E172A]">AI Anomaly Detection</div>
                      <div className="text-[#64748B]">
                        Scikit-learn Isolation Forest scoring with severity alerts and history.
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 border border-[#E2E8F0] bg-[#F8FAFC]">
                    <Sliders className="w-4 h-4 text-[#0F52F2] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-[#0E172A]">What-If Simulation</div>
                      <div className="text-[#64748B]">
                        Test isolated fault scenarios safely without affecting live baseline telemetry.
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <h3 className="font-heading font-bold text-lg text-[#0E172A]">
                  Simulated Motor Baseline
                </h3>
                <p className="text-[12.5px] text-[#64748B] mt-1 mb-4">
                  3-phase induction motor nominal operating ranges and alert thresholds.
                </p>
                <div className="border border-[#E2E8F0] divide-y divide-[#E2E8F0] text-[12.5px]">
                  <div className="flex items-center justify-between px-3.5 py-2.5">
                    <span className="flex items-center gap-2 text-[#475569]">
                      <Gauge className="w-4 h-4 text-[#0F52F2]" /> Nominal Speed
                    </span>
                    <span className="font-mono font-semibold text-[#0E172A]">1500 RPM</span>
                  </div>
                  <div className="flex items-center justify-between px-3.5 py-2.5">
                    <span className="flex items-center gap-2 text-[#475569]">
                      <Thermometer className="w-4 h-4 text-[#0F52F2]" /> Thermal Thresholds
                    </span>
                    <span className="font-mono font-semibold text-[#0E172A]">85°C / 105°C</span>
                  </div>
                  <div className="flex items-center justify-between px-3.5 py-2.5">
                    <span className="flex items-center gap-2 text-[#475569]">
                      <Activity className="w-4 h-4 text-[#0F52F2]" /> Vibration (ISO 10816)
                    </span>
                    <span className="font-mono font-semibold text-[#0E172A]">4.5 / 7.1 mm/s</span>
                  </div>
                  <div className="flex items-center justify-between px-3.5 py-2.5">
                    <span className="flex items-center gap-2 text-[#475569]">
                      <Sliders className="w-4 h-4 text-[#0F52F2]" /> Drag Warning Speed
                    </span>
                    <span className="font-mono font-semibold text-[#0E172A]">&lt; 1460 RPM</span>
                  </div>
                </div>
              </>
            )}

            <button
              onClick={() => setInfoModal(null)}
              className="w-full mt-5 h-[40px] bg-[#0F52F2] hover:bg-[#0B43CC] text-white text-[12.5px] font-semibold transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default RegisterPage
