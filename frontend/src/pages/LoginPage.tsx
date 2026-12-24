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
} from 'lucide-react'
import { useAuth } from '../context/useAuth'
import { BlueprintAuthShell } from '../components/auth/BlueprintAuthShell'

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
    <BlueprintAuthShell
      activePage="login"
      subtitle="Your platform for industrial 3-phase induction motor monitoring, interactive 3D digital twin visualization, and real-time Isolation Forest anomaly detection."
      primaryCtaLabel="Start Monitoring"
      onPrimaryCta={focusEmail}
      secondaryCtaLabel="Motor Specs"
    >
      {/* Top Status Bar */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-[2px] bg-[#7A340C]" />
          <span className="font-mono text-[11px] font-bold tracking-[0.06em] text-[#1A0F08] uppercase">
            Operator Access
          </span>
        </div>
        <span className="font-mono text-[10px] font-bold tracking-[0.06em] text-[#166534] bg-[#DCFCE7] border border-[#BBF7D0] px-2.5 py-1 rounded-[6px] uppercase">
          Online
        </span>
      </div>

      {/* Heading */}
      <div className="mb-5">
        <h2 className="font-heading font-extrabold text-[26px] text-[#1A0F08] tracking-[-0.025em] leading-tight">
          Sign In
        </h2>
        <p className="mt-1 text-[11.5px] text-[#5C4332]">
          Access your motor telemetry &amp; 3D digital twin
        </p>
      </div>

      {/* General Error Banner */}
      {errors.general && (
        <div
          role="alert"
          className="mb-3.5 p-2.5 rounded-[7px] bg-[#FEF2F2] border border-[#FECACA] flex items-start gap-2 text-[11.5px] text-[#991B1B]"
        >
          <AlertCircle className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
          <div className="leading-relaxed font-medium">{errors.general}</div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
        {/* Email Field */}
        <div>
          <label
            htmlFor="login-email"
            className="block text-[10.5px] font-bold text-[#1A0F08] uppercase tracking-[0.05em] mb-1.5"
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
              className={`w-full h-[40px] bg-[#F4E4CE] border rounded-[7px] pl-3.5 pr-10 text-[13px] text-[#1A0F08] placeholder-[#8E6F52] transition-colors focus:outline-none focus:bg-[#FFFDF8] ${
                errors.email
                  ? 'border-[#DC2626] focus:ring-2 focus:ring-[#DC2626]/20'
                  : 'border-[#DFC6A6] focus:border-[#7A340C] focus:ring-2 focus:ring-[#7A340C]/15'
              }`}
            />
            <Mail
              className="w-4 h-4 text-[#6E4F35] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.7}
            />
          </div>
          {errors.email && (
            <p className="mt-1 text-[11px] text-[#B91C1C] font-medium flex items-center gap-1">
              <AlertCircle className="w-3 h-3 shrink-0" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        {/* Password Field */}
        <div>
          <label
            htmlFor="login-password"
            className="block text-[10.5px] font-bold text-[#1A0F08] uppercase tracking-[0.05em] mb-1.5"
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
                if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }))
              }}
              placeholder="••••••••••"
              className={`w-full h-[40px] bg-[#F4E4CE] border rounded-[7px] pl-3.5 pr-10 text-[13px] text-[#1A0F08] placeholder-[#5C4332] tracking-wider transition-colors focus:outline-none focus:bg-[#FFFDF8] ${
                errors.password
                  ? 'border-[#DC2626] focus:ring-2 focus:ring-[#DC2626]/20'
                  : 'border-[#DFC6A6] focus:border-[#7A340C] focus:ring-2 focus:ring-[#7A340C]/15'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-[#6E4F35] hover:text-[#1A0F08] p-1.5 transition-colors cursor-pointer"
            >
              {showPassword ? (
                <Eye className="w-4 h-4" strokeWidth={1.7} />
              ) : (
                <EyeOff className="w-4 h-4" strokeWidth={1.7} />
              )}
            </button>
          </div>
          {errors.password && (
            <p className="mt-1 text-[11px] text-[#B91C1C] font-medium flex items-center gap-1">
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
              className="w-3.5 h-3.5 rounded-[3px] border-[#C6A17B] accent-[#7A340C]"
            />
            <span className="text-[11.5px] text-[#4E3828] font-medium">Remember me</span>
            <span className="sr-only">Remember this session</span>
          </label>

          <button
            type="button"
            onClick={() => {
              setForgotEmail(email)
              setForgotSent(false)
              setShowForgotModal(true)
            }}
            className="text-[11.5px] font-semibold text-[#7A340C] hover:text-[#5E2607] hover:underline transition-colors cursor-pointer"
          >
            Forgot Password?
          </button>
        </div>

        {/* Burnt-Brown Primary Submit Button */}
        <button
          type="submit"
          id="login-submit-button"
          disabled={isSubmitting}
          className="w-full h-[42px] rounded-[8px] bg-[#7A340C] hover:bg-[#5E2607] active:bg-[#4A1D04] text-[#FFF8EB] text-[13.5px] font-semibold flex items-center justify-center gap-2 transition-colors shadow-[0_3px_10px_rgba(122,52,12,0.22)] focus:outline-none focus:ring-2 focus:ring-[#7A340C]/35 focus:ring-offset-2 focus:ring-offset-[#FFF8EB] cursor-pointer disabled:opacity-65 disabled:cursor-not-allowed"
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
      <div className="mt-5 text-center text-[11.5px] text-[#4E3828]">
        Don&apos;t have an account?{' '}
        <Link
          to="/register"
          id="link-to-register"
          className="font-bold text-[#7A340C] hover:text-[#5E2607] underline underline-offset-2 transition-colors"
        >
          Create Account
        </Link>
      </div>

      {/* Forgot Password Modal */}
      {showForgotModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A0F08]/55 backdrop-blur-xs p-4"
        >
          <div className="bg-[#FFF9EE] text-[#1A0F08] rounded-[12px] max-w-sm w-full p-6 shadow-2xl border border-[#D4B694] relative">
            <div className="absolute top-0 inset-x-0 h-1 bg-[#7A340C] rounded-t-[12px]" />
            <button
              onClick={() => setShowForgotModal(false)}
              className="absolute top-4 right-4 p-1 text-[#8C6E54] hover:text-[#1A0F08] transition-colors cursor-pointer"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-10 h-10 rounded-[8px] bg-[#F4E4CE] border border-[#DFC6A6] text-[#7A340C] flex items-center justify-center mb-3">
              <Mail className="w-5 h-5" />
            </div>

            <h3 className="font-heading font-bold text-base text-[#1A0F08]">Reset Your Password</h3>
            <p className="text-[12.5px] text-[#5C4332] mt-1 mb-4 leading-relaxed">
              Enter the email address associated with your account. We will simulate sending a
              password reset verification link.
            </p>

            {forgotSent ? (
              <div className="p-3.5 rounded-[8px] bg-[#ECFDF5] border border-[#A7F3D0] text-xs text-[#065F46] flex items-start gap-2 mb-4">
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
                  className="w-full h-[40px] bg-[#F4E4CE] border border-[#DFC6A6] rounded-[7px] px-3.5 text-[13px] text-[#1A0F08] placeholder-[#8E6F52] focus:outline-none focus:bg-[#FFFDF8] focus:border-[#7A340C] focus:ring-2 focus:ring-[#7A340C]/15"
                />
                <button
                  type="submit"
                  className="w-full h-[40px] rounded-[8px] bg-[#7A340C] hover:bg-[#5E2607] text-[#FFF8EB] text-[13px] font-semibold transition-colors cursor-pointer"
                >
                  Send Reset Link
                </button>
              </form>
            )}

            <button
              onClick={() => setShowForgotModal(false)}
              className="w-full mt-2 py-1.5 text-[12px] font-medium text-[#5C4332] hover:text-[#1A0F08] cursor-pointer"
            >
              Back to Sign In
            </button>
          </div>
        </div>
      )}
    </BlueprintAuthShell>
  )
}

export default LoginPage
