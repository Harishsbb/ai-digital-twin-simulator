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
} from 'lucide-react'
import { useAuth } from '../context/useAuth'
import { BlueprintAuthShell } from '../components/auth/BlueprintAuthShell'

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
    <BlueprintAuthShell
      activePage="register"
      subtitle="Create your operator account to monitor industrial 3-phase induction motors, explore the 3D digital twin, and run AI anomaly detection."
      primaryCtaLabel="Create Account"
      onPrimaryCta={focusName}
      secondaryCtaLabel="Back to Login"
      secondaryCtaTo="/login"
    >
      {/* Top Status Bar */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-[2px] bg-[#7A340C]" />
          <span className="font-mono text-[10.5px] font-bold tracking-[0.06em] text-[#1A0F08] uppercase">
            New Operator
          </span>
        </div>
        <span className="font-mono text-[9.5px] font-bold tracking-[0.06em] text-[#166534] bg-[#DCFCE7] border border-[#BBF7D0] px-2.5 py-0.5 rounded-[6px] uppercase">
          Online
        </span>
      </div>

      {/* Heading */}
      <div className="mb-3">
        <h2 className="font-heading font-extrabold text-[23px] text-[#1A0F08] tracking-[-0.025em] leading-tight">
          Create Account
        </h2>
        <p className="mt-0.5 text-[11px] text-[#5C4332]">
          Register to access motor telemetry &amp; 3D digital twin
        </p>
      </div>

      {/* General Error Banner */}
      {errors.general && (
        <div
          role="alert"
          className="mb-2.5 p-2 rounded-[7px] bg-[#FEF2F2] border border-[#FECACA] flex items-start gap-2 text-[11px] text-[#991B1B]"
        >
          <AlertCircle className="w-3.5 h-3.5 text-[#DC2626] shrink-0 mt-0.5" />
          <div className="leading-relaxed font-medium">{errors.general}</div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-2.5" noValidate>
        {/* Full Name */}
        <div>
          <label
            htmlFor="register-name"
            className="block text-[10px] font-bold text-[#1A0F08] uppercase tracking-[0.05em] mb-1"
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
              className={`w-full h-[35px] bg-[#F4E4CE] border rounded-[7px] pl-3 pr-9 text-[12.5px] text-[#1A0F08] placeholder-[#8E6F52] transition-colors focus:outline-none focus:bg-[#FFFDF8] ${
                errors.name
                  ? 'border-[#DC2626] focus:ring-2 focus:ring-[#DC2626]/20'
                  : 'border-[#DFC6A6] focus:border-[#7A340C] focus:ring-2 focus:ring-[#7A340C]/15'
              }`}
            />
            <User
              className="w-3.5 h-3.5 text-[#6E4F35] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.7}
            />
          </div>
          {errors.name && (
            <p className="mt-0.5 text-[10.5px] text-[#B91C1C] font-medium flex items-center gap-1">
              <AlertCircle className="w-3 h-3 shrink-0" />
              <span>{errors.name}</span>
            </p>
          )}
        </div>

        {/* Email Address */}
        <div>
          <label
            htmlFor="register-email"
            className="block text-[10px] font-bold text-[#1A0F08] uppercase tracking-[0.05em] mb-1"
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
              className={`w-full h-[35px] bg-[#F4E4CE] border rounded-[7px] pl-3 pr-9 text-[12.5px] text-[#1A0F08] placeholder-[#8E6F52] transition-colors focus:outline-none focus:bg-[#FFFDF8] ${
                errors.email
                  ? 'border-[#DC2626] focus:ring-2 focus:ring-[#DC2626]/20'
                  : 'border-[#DFC6A6] focus:border-[#7A340C] focus:ring-2 focus:ring-[#7A340C]/15'
              }`}
            />
            <Mail
              className="w-3.5 h-3.5 text-[#6E4F35] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.7}
            />
          </div>
          {errors.email && (
            <p className="mt-0.5 text-[10.5px] text-[#B91C1C] font-medium flex items-center gap-1">
              <AlertCircle className="w-3 h-3 shrink-0" />
              <span>{errors.email}</span>
            </p>
          )}
        </div>

        {/* Password */}
        <div>
          <label
            htmlFor="register-password"
            className="block text-[10px] font-bold text-[#1A0F08] uppercase tracking-[0.05em] mb-1"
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
                if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }))
              }}
              placeholder="••••••••••"
              className={`w-full h-[35px] bg-[#F4E4CE] border rounded-[7px] pl-3 pr-9 text-[12.5px] text-[#1A0F08] placeholder-[#5C4332] tracking-wider transition-colors focus:outline-none focus:bg-[#FFFDF8] ${
                errors.password
                  ? 'border-[#DC2626] focus:ring-2 focus:ring-[#DC2626]/20'
                  : 'border-[#DFC6A6] focus:border-[#7A340C] focus:ring-2 focus:ring-[#7A340C]/15'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[#6E4F35] hover:text-[#1A0F08] p-1 transition-colors cursor-pointer"
            >
              {showPassword ? (
                <Eye className="w-3.5 h-3.5" strokeWidth={1.7} />
              ) : (
                <EyeOff className="w-3.5 h-3.5" strokeWidth={1.7} />
              )}
            </button>
          </div>
          {errors.password && (
            <p className="mt-0.5 text-[10.5px] text-[#B91C1C] font-medium flex items-center gap-1">
              <AlertCircle className="w-3 h-3 shrink-0" />
              <span>{errors.password}</span>
            </p>
          )}
        </div>

        {/* Confirm Password */}
        <div>
          <label
            htmlFor="register-confirm-password"
            className="block text-[10px] font-bold text-[#1A0F08] uppercase tracking-[0.05em] mb-1"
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
              className={`w-full h-[35px] bg-[#F4E4CE] border rounded-[7px] pl-3 pr-9 text-[12.5px] text-[#1A0F08] placeholder-[#5C4332] tracking-wider transition-colors focus:outline-none focus:bg-[#FFFDF8] ${
                errors.confirmPassword
                  ? 'border-[#DC2626] focus:ring-2 focus:ring-[#DC2626]/20'
                  : 'border-[#DFC6A6] focus:border-[#7A340C] focus:ring-2 focus:ring-[#7A340C]/15'
              }`}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[#6E4F35] hover:text-[#1A0F08] p-1 transition-colors cursor-pointer"
            >
              {showConfirmPassword ? (
                <Eye className="w-3.5 h-3.5" strokeWidth={1.7} />
              ) : (
                <EyeOff className="w-3.5 h-3.5" strokeWidth={1.7} />
              )}
            </button>
          </div>
          {errors.confirmPassword && (
            <p className="mt-0.5 text-[10.5px] text-[#B91C1C] font-medium flex items-center gap-1">
              <AlertCircle className="w-3 h-3 shrink-0" />
              <span>{errors.confirmPassword}</span>
            </p>
          )}
        </div>

        {/* Compact Live Password Checklist */}
        <div className="p-2 rounded-[7px] bg-[#F7EBDA] border border-[#E2CCB0] font-mono text-[9.5px]">
          <div className="grid grid-cols-2 gap-x-2 gap-y-1">
            <div
              className={`flex items-center gap-1 ${
                hasMinLength ? 'text-[#166534]' : 'text-[#6E533B]'
              }`}
            >
              {hasMinLength ? (
                <CheckCircle2 className="w-3 h-3 text-[#16A34A] shrink-0" />
              ) : (
                <XCircle className="w-3 h-3 text-[#C9AC8B] shrink-0" />
              )}
              <span>8+ characters</span>
            </div>

            <div
              className={`flex items-center gap-1 ${
                hasLetter ? 'text-[#166534]' : 'text-[#6E533B]'
              }`}
            >
              {hasLetter ? (
                <CheckCircle2 className="w-3 h-3 text-[#16A34A] shrink-0" />
              ) : (
                <XCircle className="w-3 h-3 text-[#C9AC8B] shrink-0" />
              )}
              <span>At least 1 letter</span>
            </div>

            <div
              className={`flex items-center gap-1 ${
                hasNumber ? 'text-[#166534]' : 'text-[#6E533B]'
              }`}
            >
              {hasNumber ? (
                <CheckCircle2 className="w-3 h-3 text-[#16A34A] shrink-0" />
              ) : (
                <XCircle className="w-3 h-3 text-[#C9AC8B] shrink-0" />
              )}
              <span>At least 1 number</span>
            </div>

            <div
              className={`flex items-center gap-1 ${
                passwordsMatch ? 'text-[#166534]' : 'text-[#6E533B]'
              }`}
            >
              {passwordsMatch ? (
                <CheckCircle2 className="w-3 h-3 text-[#16A34A] shrink-0" />
              ) : (
                <XCircle className="w-3 h-3 text-[#C9AC8B] shrink-0" />
              )}
              <span>Passwords match</span>
            </div>
          </div>
        </div>

        {/* Terms Checkbox */}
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
              className="mt-0.5 w-3.5 h-3.5 rounded-[3px] border-[#C6A17B] accent-[#7A340C]"
            />
            <span className="text-[10.5px] text-[#4E3828] leading-snug">
              I agree to the{' '}
              <button
                type="button"
                onClick={() => setShowTermsModal(true)}
                className="font-semibold text-[#7A340C] hover:text-[#5E2607] hover:underline cursor-pointer"
              >
                Terms of Service
              </button>{' '}
              and Privacy Guidelines.
            </span>
          </label>
          {errors.terms && (
            <p className="mt-0.5 text-[10.5px] text-[#B91C1C] font-medium flex items-center gap-1">
              <AlertCircle className="w-3 h-3 shrink-0" />
              <span>{errors.terms}</span>
            </p>
          )}
        </div>

        {/* Primary Submit Button */}
        <button
          type="submit"
          id="register-submit-button"
          disabled={isSubmitting}
          className="w-full h-[38px] rounded-[8px] bg-[#7A340C] hover:bg-[#5E2607] active:bg-[#4A1D04] text-[#FFF8EB] text-[13px] font-semibold flex items-center justify-center gap-2 transition-colors shadow-[0_3px_10px_rgba(122,52,12,0.22)] focus:outline-none focus:ring-2 focus:ring-[#7A340C]/35 focus:ring-offset-2 focus:ring-offset-[#FFF8EB] cursor-pointer disabled:opacity-65 disabled:cursor-not-allowed"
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
      <div className="mt-3.5 text-center text-[11px] text-[#4E3828]">
        Already have an account?{' '}
        <Link
          to="/login"
          id="link-to-login"
          className="font-bold text-[#7A340C] hover:text-[#5E2607] underline underline-offset-2 transition-colors"
        >
          Sign In
        </Link>
      </div>

      {/* Terms & Conditions Modal */}
      {showTermsModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A0F08]/55 backdrop-blur-xs p-4"
        >
          <div className="bg-[#FFF9EE] text-[#1A0F08] rounded-[12px] max-w-lg w-full p-6 shadow-2xl border border-[#D4B694] relative max-h-[85vh] flex flex-col">
            <div className="absolute top-0 inset-x-0 h-1 bg-[#7A340C] rounded-t-[12px]" />
            <button
              onClick={() => setShowTermsModal(false)}
              className="absolute top-4 right-4 p-1 text-[#8C6E54] hover:text-[#1A0F08] transition-colors cursor-pointer"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-10 h-10 rounded-[8px] bg-[#F4E4CE] border border-[#DFC6A6] text-[#7A340C] flex items-center justify-center mb-3">
              <FileText className="w-5 h-5" />
            </div>

            <h3 className="font-heading font-bold text-base text-[#1A0F08]">
              Terms of Service &amp; Data Policy
            </h3>

            <div className="mt-3 overflow-y-auto pr-2 space-y-3 text-xs text-[#5C4332] leading-relaxed flex-1">
              <p>
                Welcome to the <strong>AI Digital Twin Simulator</strong> platform. By creating an
                account, you acknowledge and agree to the following operator guidelines:
              </p>
              <div className="p-3 rounded-[8px] bg-[#F7EBD8] border border-[#DFC4A6] space-y-1.5">
                <div className="font-semibold text-[#1A0F08]">1. Synthetic Telemetry Scope</div>
                <div>
                  All telemetry, sensor readings, and anomaly detection predictions are generated in
                  simulation mode for evaluation and research purposes.
                </div>
              </div>
              <div className="p-3 rounded-[8px] bg-[#F7EBD8] border border-[#DFC4A6] space-y-1.5">
                <div className="font-semibold text-[#1A0F08]">
                  2. Account Security &amp; JWT Handling
                </div>
                <div>
                  You are responsible for keeping your credentials confidential. Access tokens are
                  cryptographically signed using JWT standards and expire periodically.
                </div>
              </div>
              <div className="p-3 rounded-[8px] bg-[#F7EBD8] border border-[#DFC4A6] space-y-1.5">
                <div className="font-semibold text-[#1A0F08]">3. What-If Isolation</div>
                <div>
                  Simulation scenarios and What-If experiments created within your session are
                  isolated and do not overwrite production baseline models.
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[#E7D4BC] flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setAcceptTerms(true)
                  setShowTermsModal(false)
                }}
                className="px-5 h-[38px] rounded-[8px] bg-[#7A340C] hover:bg-[#5E2607] text-[#FFF8EB] text-xs font-semibold transition-colors cursor-pointer"
              >
                Accept &amp; Close
              </button>
            </div>
          </div>
        </div>
      )}
    </BlueprintAuthShell>
  )
}

export default RegisterPage
