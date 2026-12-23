import React, { useRef, useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import {
  Mail,
  Eye,
  EyeOff,
  AlertCircle,
  Loader2,
  CheckCircle2,
  X,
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

/** Sharp royal-blue gear/cube emblem echoing the industrial reference mark */
const IndustrialTwinMark: React.FC = () => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-7 h-7 shrink-0"
    aria-hidden="true"
  >
    {/* Gear outer notch ring */}
    <path
      d="M15.6 2H20.4L21.3 5.5C22.4 5.8 23.4 6.2 24.3 6.8L27.4 4.9L30.8 8.3L28.9 11.4C29.5 12.3 29.9 13.3 30.2 14.4L33.7 15.3V20.1L30.2 21C29.9 22.1 29.5 23.1 28.9 24L30.8 27.1L27.4 30.5L24.3 28.6C23.4 29.2 22.4 29.6 21.3 29.9L20.4 33.4H15.6L14.7 29.9C13.6 29.6 12.6 29.2 11.7 28.6L8.6 30.5L5.2 27.1L7.1 24C6.5 23.1 6.1 22.1 5.8 21L2.3 20.1V15.3L5.8 14.4C6.1 13.3 6.5 12.3 7.1 11.4L5.2 8.3L8.6 4.9L11.7 6.8C12.6 6.2 13.6 5.8 14.7 5.5L15.6 2Z"
      fill="#0F52F2"
    />
    {/* Crisp white isometric twin cube inside */}
    <path d="M18 10L25 14L18 18L11 14L18 10Z" fill="#FFFFFF" />
    <path d="M11 15.6L17.2 19.1V25.8L11 22.3V15.6Z" fill="#DBEAFE" />
    <path d="M25 15.6L18.8 19.1V25.8L25 22.3V15.6Z" fill="#FFFFFF" />
  </svg>
)

/** Crisp golden-yellow L-shaped corner registration brackets framing the right login card */
const CornerBrackets: React.FC = () => (
  <>
    <span className="pointer-events-none absolute -top-2.5 -left-2.5 w-3.5 h-3.5 border-t-2 border-l-2 border-[#F2C92E]" />
    <span className="pointer-events-none absolute -top-2.5 -right-2.5 w-3.5 h-3.5 border-t-2 border-r-2 border-[#F2C92E]" />
    <span className="pointer-events-none absolute -bottom-2.5 -left-2.5 w-3.5 h-3.5 border-b-2 border-l-2 border-[#F2C92E]" />
    <span className="pointer-events-none absolute -bottom-2.5 -right-2.5 w-3.5 h-3.5 border-b-2 border-r-2 border-[#F2C92E]" />
  </>
)

type InfoModalType = null | 'features' | 'specs'

export const LoginPage: React.FC = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { login, isAuthenticated } = useAuth()
  const emailInputRef = useRef<HTMLInputElement>(null)

  // Form state
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(true)
  const [errors, setErrors] = useState<{ email?: string; password?: string; general?: string }>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showForgotModal, setShowForgotModal] = useState(false)
  const [forgotEmail, setForgotEmail] = useState('')
  const [forgotSent, setForgotSent] = useState(false)
  const [infoModal, setInfoModal] = useState<InfoModalType>(null)

  // Redirect destination after login
  const from = (location.state as { from?: { pathname: string } })?.from?.pathname || '/'

  // If already authenticated, redirect
  React.useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true })
    }
  }, [isAuthenticated, navigate, from])

  const focusEmail = () => {
    emailInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    setTimeout(() => emailInputRef.current?.focus(), 180)
  }

  const validate = (): boolean => {
    const newErrors: { email?: string; password?: string } = {}
    const trimmedEmail = email.trim()

    if (!trimmedEmail) {
      newErrors.email = 'Email address is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      newErrors.email = 'Please enter a valid email address'
    }

    if (!password) {
      newErrors.password = 'Password is required'
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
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
      await login({
        email: email.trim(),
        password,
        rememberMe,
      })
      navigate(from, { replace: true })
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to sign in. Please verify your credentials and try again.'
      setErrors({ general: message })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!forgotEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(forgotEmail.trim())) {
      return
    }
    setForgotSent(true)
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
          <div className="flex items-center gap-2.5 px-5 sm:px-7 shrink-0">
            <IndustrialTwinMark />
            <span className="font-heading font-bold text-[17px] tracking-[-0.025em] text-[#0E172A] whitespace-nowrap">
              AI Digital Twin
            </span>
          </div>

          {/* Right Navigation Cells + Royal Blue CTA */}
          <div className="flex items-stretch">
            <nav className="hidden md:flex items-stretch" aria-label="Primary">
              <button
                type="button"
                onClick={focusEmail}
                className="relative px-5 lg:px-6 flex items-center text-[12.5px] font-semibold text-[#0E172A] border-l border-[#E5E7EB] hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <span>Login</span>
                {/* Tiny active corner tick matching reference navbar */}
                <span className="absolute right-1.5 bottom-1.5 w-1.5 h-1.5 border-r border-b border-[#0E172A]/60" />
              </button>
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
              <Link
                to="/register"
                className="px-5 lg:px-6 flex items-center text-[12.5px] font-medium text-[#334155] border-l border-[#E5E7EB] hover:bg-slate-50 hover:text-[#0E172A] transition-colors"
              >
                Register
              </Link>
            </nav>

            <Link
              to="/register"
              className="px-5 sm:px-7 bg-[#0F52F2] hover:bg-[#0B43CC] text-white flex items-center gap-2 text-[12.5px] font-semibold transition-colors whitespace-nowrap"
            >
              <span>Create Account</span>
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
              {/* Soft directional scrim: strong behind left text, clear across the motor */}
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
                Your platform for industrial 3-phase induction motor monitoring, interactive 3D
                digital twin visualization, and real-time Isolation Forest anomaly detection.
              </p>

              {/* Sharp Rectangular CTA Pair (Yellow + White) */}
              <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={focusEmail}
                  className="h-[42px] sm:h-[44px] px-6 bg-[#F2C92E] hover:bg-[#E0B71F] text-[#0E172A] text-[13px] font-semibold flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Start Monitoring</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setInfoModal('specs')}
                  className="h-[42px] sm:h-[44px] px-6 bg-white hover:bg-slate-100 text-[#0E172A] text-[13px] font-semibold transition-colors cursor-pointer"
                >
                  Motor Specs
                </button>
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

          {/* RIGHT COLUMN: Translucent Frosted Frame Containing Corner-Bracketed Login Card */}
          <aside className="border-t lg:border-t-0 lg:border-l border-white/20 bg-[#0A1324]/45 backdrop-blur-[12px] flex flex-col justify-between min-h-0">
            <div className="flex-1 flex items-center justify-center px-6 sm:px-8 lg:px-10 py-8 lg:py-5 min-h-0">
              <div className="relative w-full max-w-[392px]">
                <CornerBrackets />

                {/* Sharp Architectural White Login Card */}
                <div className="bg-white text-[#0E172A] border border-white/60 shadow-[0_24px_60px_rgba(0,0,0,0.48)] p-5 sm:p-6">
                  {/* Top Micro Status Bar */}
                  <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#E5E7EB]">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-[#0F52F2]" />
                      <span className="font-mono text-[10.5px] font-semibold tracking-[0.14em] text-[#475569] uppercase">
                        Operator Access
                      </span>
                    </div>
                    <span className="font-mono text-[10px] font-semibold tracking-[0.1em] text-[#059669] bg-[#ECFDF5] border border-[#A7F3D0] px-2 py-0.5 uppercase">
                      Online
                    </span>
                  </div>

                  {/* Card Heading */}
                  <div className="mb-4">
                    <h2 className="font-heading font-bold text-[24px] text-[#0E172A] tracking-[-0.025em] leading-tight">
                      Sign In
                    </h2>
                    <p className="mt-1 text-[12px] text-[#64748B]">
                      Access your motor telemetry &amp; 3D digital twin
                    </p>
                  </div>

                  {/* General Error Banner */}
                  {errors.general && (
                    <div
                      role="alert"
                      className="mb-3.5 p-2.5 bg-[#FEF2F2] border border-[#FECACA] flex items-start gap-2 text-[11.5px] text-[#991B1B]"
                    >
                      <AlertCircle className="w-4 h-4 text-[#EF4444] shrink-0 mt-0.5" />
                      <div className="leading-relaxed font-medium">{errors.general}</div>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
                    {/* Email Field */}
                    <div>
                      <label
                        htmlFor="login-email"
                        className="block text-[11.5px] font-semibold text-[#1E293B] uppercase tracking-[0.04em] mb-1.5"
                      >
                        Email Address
                      </label>
                      <div className="relative">
                        <input
                          ref={emailInputRef}
                          id="login-email"
                          type="email"
                          autoComplete="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value)
                            if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }))
                          }}
                          placeholder="operator@digitaltwin.ai"
                          className={`w-full h-[40px] bg-[#F8FAFC] border rounded-none pl-3.5 pr-10 text-[13px] text-[#0E172A] placeholder-[#94A3B8] transition-colors focus:outline-none focus:bg-white ${
                            errors.email
                              ? 'border-[#EF4444] focus:ring-1 focus:ring-[#EF4444]'
                              : 'border-[#CBD5E1] focus:border-[#0F52F2] focus:ring-1 focus:ring-[#0F52F2]'
                          }`}
                        />
                        <Mail
                          className="w-4 h-4 text-[#94A3B8] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                          strokeWidth={1.7}
                        />
                      </div>
                      {errors.email && (
                        <p className="mt-1 text-[11px] text-[#DC2626] font-medium flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    {/* Password Field */}
                    <div>
                      <label
                        htmlFor="login-password"
                        className="block text-[11.5px] font-semibold text-[#1E293B] uppercase tracking-[0.04em] mb-1.5"
                      >
                        Password
                      </label>
                      <div className="relative">
                        <input
                          id="login-password"
                          type={showPassword ? 'text' : 'password'}
                          autoComplete="current-password"
                          value={password}
                          onChange={(e) => {
                            setPassword(e.target.value)
                            if (errors.password) {
                              setErrors((prev) => ({ ...prev, password: undefined }))
                            }
                          }}
                          placeholder="••••••••••"
                          className={`w-full h-[40px] bg-[#F8FAFC] border rounded-none pl-3.5 pr-10 text-[13px] text-[#0E172A] placeholder-[#94A3B8] tracking-wider transition-colors focus:outline-none focus:bg-white ${
                            errors.password
                              ? 'border-[#EF4444] focus:ring-1 focus:ring-[#EF4444]'
                              : 'border-[#CBD5E1] focus:border-[#0F52F2] focus:ring-1 focus:ring-[#0F52F2]'
                          }`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                          className="absolute right-2 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#0E172A] p-1.5 transition-colors cursor-pointer"
                        >
                          {showPassword ? (
                            <Eye className="w-4 h-4" strokeWidth={1.7} />
                          ) : (
                            <EyeOff className="w-4 h-4" strokeWidth={1.7} />
                          )}
                        </button>
                      </div>
                      {errors.password && (
                        <p className="mt-1 text-[11px] text-[#DC2626] font-medium flex items-center gap-1">
                          <AlertCircle className="w-3 h-3 shrink-0" />
                          <span>{errors.password}</span>
                        </p>
                      )}
                    </div>

                    {/* Remember Me & Forgot Password */}
                    <div className="flex items-center justify-between pt-0.5">
                      <label className="flex items-center gap-2 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                          className="w-3.5 h-3.5 rounded-none border-[#CBD5E1] accent-[#0F52F2]"
                        />
                        <span className="text-[12px] text-[#475569] font-medium">
                          Remember me
                        </span>
                        <span className="sr-only">Remember this session</span>
                      </label>

                      <button
                        type="button"
                        onClick={() => {
                          setForgotEmail(email)
                          setForgotSent(false)
                          setShowForgotModal(true)
                        }}
                        className="text-[12px] font-semibold text-[#0F52F2] hover:text-[#0B43CC] transition-colors cursor-pointer"
                      >
                        Forgot Password?
                      </button>
                    </div>

                    {/* Royal Blue Primary Submit Button */}
                    <button
                      type="submit"
                      id="login-submit-button"
                      disabled={isSubmitting}
                      className="w-full h-[42px] rounded-none bg-[#0F52F2] hover:bg-[#0B43CC] active:bg-[#0937AA] text-white text-[13.5px] font-semibold flex items-center justify-center gap-2 transition-colors focus:outline-none focus:ring-2 focus:ring-[#0F52F2]/40 focus:ring-offset-2 cursor-pointer disabled:opacity-65 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Signing In...</span>
                        </>
                      ) : (
                        <>
                          <span>Sign In</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </form>

                  {/* Footer Link to Register */}
                  <div className="mt-4 pt-3.5 border-t border-[#E5E7EB] text-center text-[12px] text-[#64748B]">
                    Don&apos;t have an account?{' '}
                    <Link
                      to="/register"
                      id="link-to-register"
                      className="font-semibold text-[#0F52F2] hover:text-[#0B43CC] hover:underline transition-colors"
                    >
                      Create Account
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

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-xs p-4"
        >
          <div className="bg-white text-[#0E172A] rounded-none max-w-sm w-full p-6 shadow-2xl border border-[#CBD5E1] relative">
            <div className="absolute top-0 inset-x-0 h-1 bg-[#0F52F2]" />
            <button
              onClick={() => setShowForgotModal(false)}
              className="absolute top-4 right-4 p-1 text-[#94A3B8] hover:text-[#0E172A] transition-colors cursor-pointer"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-10 h-10 bg-[#EFF6FF] border border-[#BFDBFE] text-[#0F52F2] flex items-center justify-center mb-3">
              <Mail className="w-5 h-5" />
            </div>

            <h3 className="font-heading font-bold text-base text-[#0E172A]">Reset Your Password</h3>
            <p className="text-[12.5px] text-[#475569] mt-1 mb-4 leading-relaxed">
              Enter the email address associated with your account. We will simulate sending a
              password reset verification link.
            </p>

            {forgotSent ? (
              <div className="p-3.5 bg-[#ECFDF5] border border-[#A7F3D0] text-xs text-[#065F46] flex items-start gap-2 mb-4">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-[#10B981] mt-0.5" />
                <div>
                  <p className="font-semibold">Reset Link Dispatched</p>
                  <p className="mt-0.5 text-[11px] text-[#047857]">
                    Check <span className="font-bold">{forgotEmail}</span> for password reset
                    instructions.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleForgotSubmit} className="space-y-3">
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="operator@digitaltwin.ai"
                  required
                  className="w-full h-[42px] bg-[#F8FAFC] border border-[#CBD5E1] rounded-none px-3.5 text-[13px] text-[#0E172A] placeholder-[#94A3B8] focus:outline-none focus:border-[#0F52F2] focus:ring-1 focus:ring-[#0F52F2]"
                />
                <button
                  type="submit"
                  className="w-full h-[42px] rounded-none bg-[#0F52F2] hover:bg-[#0B43CC] text-white text-[13px] font-semibold transition-colors cursor-pointer"
                >
                  Send Reset Link
                </button>
              </form>
            )}

            <button
              onClick={() => setShowForgotModal(false)}
              className="w-full mt-2 py-1.5 text-[12px] font-medium text-[#64748B] hover:text-[#0E172A] cursor-pointer"
            >
              Back to Sign In
            </button>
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

export default LoginPage
