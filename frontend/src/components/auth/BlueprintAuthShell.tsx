import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Radio,
  Gauge,
  ShieldCheck,
  Layers,
  Network,
  Box,
  Activity,
  Brain,
  Sliders,
  Thermometer,
  X,
  Check,
} from 'lucide-react'

/** Burnt-sienna industrial gear + isometric twin cube mark */
export const BlueprintBrandMark: React.FC = () => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-8 h-8 shrink-0"
    aria-hidden="true"
  >
    <path
      d="M15.6 2H20.4L21.3 5.5C22.4 5.8 23.4 6.2 24.3 6.8L27.4 4.9L30.8 8.3L28.9 11.4C29.5 12.3 29.9 13.3 30.2 14.4L33.7 15.3V20.1L30.2 21C29.9 22.1 29.5 23.1 28.9 24L30.8 27.1L27.4 30.5L24.3 28.6C23.4 29.2 22.4 29.6 21.3 29.9L20.4 33.4H15.6L14.7 29.9C13.6 29.6 12.6 29.2 11.7 28.6L8.6 30.5L5.2 27.1L7.1 24C6.5 23.1 6.1 22.1 5.8 21L2.3 20.1V15.3L5.8 14.4C6.1 13.3 6.5 12.3 7.1 11.4L5.2 8.3L8.6 4.9L11.7 6.8C12.6 6.2 13.6 5.8 14.7 5.5L15.6 2Z"
      fill="#7A340C"
    />
    <path d="M18 10L24.8 13.9L18 17.8L11.2 13.9L18 10Z" fill="#FFF8EB" />
    <path d="M11.2 15.4L17.2 18.8V25.5L11.2 22.1V15.4Z" fill="#F2DEC2" />
    <path d="M24.8 15.4L18.8 18.8V25.5L24.8 22.1V15.4Z" fill="#FFF8EB" />
  </svg>
)

/** Crisp dark-brown L-shaped corner registration brackets framing the auth card */
const EspressoCornerBrackets: React.FC = () => (
  <>
    <span className="pointer-events-none absolute -top-3 -left-3 w-4 h-4 border-t-[2.5px] border-l-[2.5px] border-[#6E2D08]" />
    <span className="pointer-events-none absolute -top-3 -right-3 w-4 h-4 border-t-[2.5px] border-r-[2.5px] border-[#6E2D08]" />
    <span className="pointer-events-none absolute -bottom-3 -left-3 w-4 h-4 border-b-[2.5px] border-l-[2.5px] border-[#6E2D08]" />
    <span className="pointer-events-none absolute -bottom-3 -right-3 w-4 h-4 border-b-[2.5px] border-r-[2.5px] border-[#6E2D08]" />
  </>
)

interface BlueprintAuthShellProps {
  activePage: 'login' | 'register'
  subtitle: string
  primaryCtaLabel: string
  onPrimaryCta: () => void
  secondaryCtaLabel: string
  secondaryCtaTo?: string
  onSecondaryCta?: () => void
  children: React.ReactNode
}

type InfoModalType = null | 'features' | 'specs'

export const BlueprintAuthShell: React.FC<BlueprintAuthShellProps> = ({
  activePage,
  subtitle,
  primaryCtaLabel,
  onPrimaryCta,
  secondaryCtaLabel,
  secondaryCtaTo,
  onSecondaryCta,
  children,
}) => {
  const [infoModal, setInfoModal] = useState<InfoModalType>(null)

  const handleSecondary = () => {
    if (onSecondaryCta) {
      onSecondaryCta()
    } else {
      setInfoModal('specs')
    }
  }

  return (
    <div
      className="min-h-screen w-full lg:h-screen lg:overflow-hidden relative text-[#1A0F08] font-sans flex flex-col selection:bg-[#7A340C] selection:text-[#FFF8EB]"
      style={{
        backgroundColor: '#F8ECD9',
        backgroundImage:
          'radial-gradient(circle at 48% 36%, #FFF9EE 0%, #F7E8D2 58%, #EFE0C7 100%)',
      }}
    >
      {/* Top Navigation Bar */}
      <header className="h-[60px] px-4 sm:px-6 lg:px-7 flex items-center justify-between shrink-0 relative z-20">
        <Link to="/login" className="flex items-center gap-2.5 shrink-0">
          <BlueprintBrandMark />
          <span className="font-heading font-bold text-[19px] tracking-[-0.025em] text-[#1A0F08] whitespace-nowrap">
            AI Digital Twin
          </span>
        </Link>

        <div className="flex items-center gap-3 sm:gap-5 lg:gap-7">
          <nav className="hidden md:flex items-center gap-5 lg:gap-8" aria-label="Primary">
            <Link
              to="/login"
              className={`text-[13.5px] transition-colors ${
                activePage === 'login'
                  ? 'font-bold text-[#1A0F08]'
                  : 'font-semibold text-[#3C281A] hover:text-[#7A340C]'
              }`}
            >
              Login
            </Link>
            <button
              type="button"
              onClick={() => setInfoModal('features')}
              className="text-[13.5px] font-semibold text-[#3C281A] hover:text-[#7A340C] transition-colors cursor-pointer"
            >
              Features
            </button>
            <button
              type="button"
              onClick={() => setInfoModal('specs')}
              className="text-[13.5px] font-semibold text-[#3C281A] hover:text-[#7A340C] transition-colors cursor-pointer"
            >
              Motor Specs
            </button>
            <Link
              to="/register"
              className={`text-[13.5px] transition-colors ${
                activePage === 'register'
                  ? 'font-bold text-[#1A0F08]'
                  : 'font-semibold text-[#3C281A] hover:text-[#7A340C]'
              }`}
            >
              Register
            </Link>
          </nav>

          <Link
            to={activePage === 'login' ? '/register' : '/login'}
            className="h-[40px] px-5 sm:px-6 rounded-[9px] bg-[#7A340C] hover:bg-[#5E2607] text-[#FFF8EB] flex items-center gap-2 text-[13px] font-semibold transition-colors shadow-[0_2px_8px_rgba(122,52,12,0.22)] whitespace-nowrap"
          >
            <span>{activePage === 'login' ? 'Create Account' : 'Sign In'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      {/* Main Framed Blueprint Canvas */}
      <main className="flex-1 min-h-0 px-4 sm:px-6 lg:px-7 flex flex-col">
        <div
          className="flex-1 min-h-0 rounded-[14px] border border-[#D4B694] relative overflow-hidden flex flex-col lg:grid lg:grid-cols-[26%_1fr_25.5%]"
          style={{
            backgroundColor: '#F6E8D2',
            backgroundImage: `
              radial-gradient(circle at 46% 44%, rgba(255,249,236,0.92) 0%, rgba(246,232,210,0.72) 55%, rgba(235,216,189,0.72) 100%),
              linear-gradient(to right, rgba(168,125,78,0.11) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(168,125,78,0.11) 1px, transparent 1px)
            `,
            backgroundSize: '100% 100%, 26px 26px, 26px 26px',
          }}
        >
          {/* Full-Height Subtle Factory Background Watermark Along Left Edge (from Asset Board ⑤) */}
          <div
            className="hidden lg:block pointer-events-none select-none absolute left-0 inset-y-0 w-[26%] overflow-hidden opacity-[0.25] mix-blend-multiply"
            style={{
              WebkitMaskImage:
                'linear-gradient(to right, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.55) 55%, transparent 100%)',
              maskImage:
                'linear-gradient(to right, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.55) 55%, transparent 100%)',
            }}
          >
            <img
              src="/assets/auth/factory_bg.png"
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover object-left"
            />
          </div>

          {/* 1. LEFT ZONE: Editorial Headline & CTAs */}
          <section className="relative z-20 flex flex-col justify-center px-6 sm:px-8 lg:pl-9 lg:pr-2 py-7 lg:py-6">
            <h1 className="font-heading font-extrabold text-[32px] sm:text-[38px] xl:text-[44px] leading-[1.03] tracking-[-0.03em] text-[#1A0F08]">
              Smart Motors,
              <br />
              Digital Twins &amp;
              <br />
              <span className="text-[#7A340C]">Real-Time AI!</span>
            </h1>

            <div className="w-7 h-[2px] bg-[#7A340C] my-4" />

            <p className="text-[12.5px] xl:text-[13px] leading-[1.58] text-[#4E3828] max-w-[275px]">
              {subtitle}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onPrimaryCta}
                className="h-[40px] px-4 xl:px-5 rounded-[8px] bg-[#7A340C] hover:bg-[#5E2607] text-[#FFF8EB] text-[12.5px] font-semibold flex items-center gap-1.5 transition-colors shadow-[0_2px_8px_rgba(122,52,12,0.2)] cursor-pointer whitespace-nowrap"
              >
                <span>{primaryCtaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              {secondaryCtaTo ? (
                <Link
                  to={secondaryCtaTo}
                  className="h-[40px] px-4 xl:px-5 rounded-[8px] bg-[#FFF8EB]/75 hover:bg-[#FFFDF8] border border-[#967354] text-[#1A0F08] text-[12.5px] font-semibold flex items-center transition-colors whitespace-nowrap"
                >
                  {secondaryCtaLabel}
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={handleSecondary}
                  className="h-[40px] px-4 xl:px-5 rounded-[8px] bg-[#FFF8EB]/75 hover:bg-[#FFFDF8] border border-[#967354] text-[#1A0F08] text-[12.5px] font-semibold flex items-center transition-colors cursor-pointer whitespace-nowrap"
                >
                  {secondaryCtaLabel}
                </button>
              )}
            </div>
          </section>

          {/* 2. CENTER ZONE: Exploded Motor Hero + Floating Cards + Orthographic Views Strip */}
          <section className="relative z-10 flex flex-col justify-end min-h-[290px] sm:min-h-[360px] lg:min-h-0 px-3 sm:px-5 lg:px-2 pb-4 lg:pb-5 pt-2 lg:pt-4">
            {/* Subtle Decorative Drafting Compass Arc Behind Motor (from Asset Board ⑧) */}
            <svg
              viewBox="0 0 400 400"
              className="pointer-events-none select-none absolute left-1/2 top-[43%] -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[370px] xl:w-[440px] h-auto opacity-38"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="200" cy="200" r="158" stroke="#B68A5C" strokeWidth="1" />
              <circle
                cx="200"
                cy="200"
                r="142"
                stroke="#B68A5C"
                strokeWidth="0.7"
                strokeDasharray="6 6"
              />
              <circle
                cx="200"
                cy="200"
                r="172"
                stroke="#B68A5C"
                strokeWidth="3.5"
                strokeDasharray="46 280"
                strokeDashoffset="-15"
              />
            </svg>

            {/* Floating Induction Motor Card (Top-Left of Center Stage) */}
            <div className="hidden sm:flex absolute left-1 lg:-left-3 top-3 lg:top-4 z-20 rounded-[10px] border border-[#D7B996] bg-[#FCF3E3]/92 backdrop-blur-xs px-3 py-2 items-center gap-2.5 shadow-[0_4px_14px_rgba(110,60,20,0.06)]">
              <svg viewBox="0 0 42 28" className="w-10 h-7 shrink-0" fill="none">
                <rect x="14" y="2" width="10" height="5" stroke="#6E4423" strokeWidth="1.05" />
                <rect x="4" y="7" width="6" height="14" rx="2" stroke="#6E4423" strokeWidth="1.05" />
                <rect x="10" y="7" width="19" height="14" stroke="#6E4423" strokeWidth="1.15" />
                <line x1="10" y1="11" x2="29" y2="11" stroke="#9B724C" strokeWidth="0.75" />
                <line x1="10" y1="14" x2="29" y2="14" stroke="#9B724C" strokeWidth="0.75" />
                <line x1="10" y1="17" x2="29" y2="17" stroke="#9B724C" strokeWidth="0.75" />
                <rect x="29" y="12" width="9" height="4" stroke="#6E4423" strokeWidth="1.05" />
                <line x1="8" y1="24" x2="31" y2="24" stroke="#6E4423" strokeWidth="1.05" />
              </svg>
              <div className="leading-[1.3]">
                <div className="text-[10.5px] font-bold text-[#1A0F08]">Induction Motor</div>
                <div className="text-[9.5px] text-[#5C4332]">3-Phase | 1500 RPM</div>
                <div className="text-[9px] font-mono text-[#7A340C]">11 kW | 415 V</div>
              </div>
            </div>

            {/* Floating Motor Health Card (Top-Right of Center Stage) */}
            <div className="hidden sm:block absolute right-1 lg:right-2 top-3 lg:top-4 z-20 rounded-[10px] border border-[#D7B996] bg-[#FCF3E3]/92 backdrop-blur-xs px-3 py-2 w-[150px] xl:w-[162px] shadow-[0_4px_14px_rgba(110,60,20,0.06)]">
              <div className="flex items-center justify-between gap-1.5 mb-1">
                <span className="text-[10px] font-bold text-[#1A0F08]">Motor Health</span>
                <span className="inline-flex items-center gap-0.5 rounded-full bg-[#16A34A] text-white text-[8.5px] font-semibold px-1.5 py-[2px] leading-none">
                  Normal
                  <Check className="w-2.5 h-2.5" strokeWidth={3} />
                </span>
              </div>
              <svg viewBox="0 0 120 26" className="w-full h-[26px]" fill="none">
                <defs>
                  <linearGradient id="healthFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#D97706" stopOpacity="0.34" />
                    <stop offset="100%" stopColor="#D97706" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 19 Q10 17 18 11 T36 14 T54 9 T72 15 T90 8 T108 13 L120 11 L120 26 L0 26 Z"
                  fill="url(#healthFill)"
                />
                <path
                  d="M0 19 Q10 17 18 11 T36 14 T54 9 T72 15 T90 8 T108 13 L120 11"
                  stroke="#C26D1F"
                  strokeWidth="1.3"
                />
              </svg>
            </div>

            {/* Large Centered Exploded Motor PNG (from Asset Board ①) */}
            <div className="relative z-10 flex-1 min-h-0 flex items-center justify-center px-0 lg:px-1 mt-1 sm:mt-4 lg:mt-1 mb-2">
              <div
                className="w-full max-w-[760px] flex items-center justify-center"
                style={{
                  WebkitMaskImage:
                    'radial-gradient(ellipse 98% 96% at 50% 50%, black 83%, transparent 100%)',
                  maskImage:
                    'radial-gradient(ellipse 98% 96% at 50% 50%, black 83%, transparent 100%)',
                }}
              >
                <img
                  src="/assets/auth/exploded_motor.png"
                  alt="Exploded 3-phase industrial electric induction motor with labeled components"
                  className="w-full h-auto max-h-[430px] xl:max-h-[470px] object-contain mix-blend-multiply select-none pointer-events-none"
                />
              </div>
            </div>

            {/* Orthographic Technical Drawings Strip (4 transparent PNG views from Asset Board ③) */}
            <div className="hidden sm:flex justify-center shrink-0 relative z-10 px-2 lg:px-4">
              <div className="w-full max-w-[650px] rounded-[10px] border border-[#D7B996] bg-[#FAF0E0]/75 px-3 py-2 shadow-[0_2px_10px_rgba(110,60,20,0.04)] grid grid-cols-[1fr_1.35fr_0.95fr_1.25fr] items-center">
                <div className="relative flex items-center justify-center px-2">
                  <img
                    src="/assets/auth/blueprint_view_1.png"
                    alt="Motor front end view CAD drawing"
                    className="h-[58px] xl:h-[68px] w-auto object-contain select-none pointer-events-none"
                  />
                  <span className="pointer-events-none absolute right-0 top-1 bottom-1 w-px bg-[#D7B996]" />
                </div>
                <div className="relative flex items-center justify-center px-2">
                  <img
                    src="/assets/auth/blueprint_view_2.png"
                    alt="Motor side elevation CAD drawing"
                    className="h-[58px] xl:h-[68px] w-auto object-contain select-none pointer-events-none"
                  />
                  <span className="pointer-events-none absolute right-0 top-1 bottom-1 w-px bg-[#D7B996]" />
                </div>
                <div className="relative flex items-center justify-center px-2">
                  <img
                    src="/assets/auth/blueprint_view_3.png"
                    alt="Motor rear fan view CAD drawing"
                    className="h-[58px] xl:h-[68px] w-auto object-contain select-none pointer-events-none"
                  />
                  <span className="pointer-events-none absolute right-0 top-1 bottom-1 w-px bg-[#D7B996]" />
                </div>
                <div className="flex items-center justify-center px-2">
                  <img
                    src="/assets/auth/blueprint_view_4.png"
                    alt="Motor cross-section CAD drawing"
                    className="h-[54px] xl:h-[64px] w-auto object-contain select-none pointer-events-none"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* 3. RIGHT ZONE: Framed Operator Access Auth Card with L-Brackets */}
          <aside className="relative z-20 flex items-center justify-center px-5 pb-7 pt-2 lg:py-5 lg:pr-8 lg:pl-4 min-h-0 lg:overflow-y-auto">
            <div className="relative w-full max-w-[330px] xl:max-w-[344px] my-auto">
              <EspressoCornerBrackets />
              <div className="rounded-[10px] border border-[#D4B694] bg-[#FFF8EB]/96 backdrop-blur-xs shadow-[0_14px_40px_rgba(92,42,10,0.08)] p-5 sm:p-6">
                {children}
              </div>
            </div>
          </aside>
        </div>
      </main>

      {/* Unified Bottom Architectural Rounded Pill Bar */}
      <footer className="px-4 sm:px-6 lg:px-7 py-3 shrink-0 relative z-20">
        <div className="rounded-[12px] border border-[#D4B694] bg-[#FFF7E8]/92 px-2 py-2.5 lg:py-0 lg:h-[68px] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 items-center gap-y-2 lg:gap-y-0">
          <div className="relative px-3 lg:px-5 py-1 flex items-center justify-center lg:justify-start gap-3">
            <Radio className="w-6 h-6 text-[#7A340C] shrink-0" strokeWidth={1.9} />
            <div className="leading-tight">
              <div className="font-mono font-bold text-[16px] text-[#1A0F08] tabular-nums">4</div>
              <div className="text-[11px] text-[#5C4332] whitespace-nowrap">Sensor Channels</div>
            </div>
            <span className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 h-8 w-px bg-[#D7B996]" />
          </div>

          <div className="relative px-3 lg:px-5 py-1 flex items-center justify-center lg:justify-start gap-3">
            <Gauge className="w-6 h-6 text-[#7A340C] shrink-0" strokeWidth={1.9} />
            <div className="leading-tight">
              <div className="font-mono font-bold text-[16px] text-[#1A0F08] tabular-nums">
                1500
              </div>
              <div className="text-[11px] text-[#5C4332] whitespace-nowrap">
                Nominal Baseline RPM
              </div>
            </div>
            <span className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 h-8 w-px bg-[#D7B996]" />
          </div>

          <div className="relative px-3 lg:px-5 py-1 flex items-center justify-center lg:justify-start gap-3">
            <ShieldCheck className="w-6 h-6 text-[#7A340C] shrink-0" strokeWidth={1.9} />
            <div className="leading-tight">
              <div className="font-mono font-bold text-[15px] text-[#1A0F08] whitespace-nowrap">
                ISO 10816
              </div>
              <div className="text-[11px] text-[#5C4332] whitespace-nowrap">Vibration Standard</div>
            </div>
            <span className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 h-8 w-px bg-[#D7B996]" />
          </div>

          <div className="relative px-3 lg:px-5 py-1 flex items-center justify-center gap-2.5 text-[13.5px] font-bold text-[#1A0F08]">
            <Layers className="w-5 h-5 text-[#7A340C] shrink-0" strokeWidth={1.9} />
            <span>FastAPI</span>
            <span className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 h-8 w-px bg-[#D7B996]" />
          </div>

          <div className="relative px-3 lg:px-5 py-1 flex items-center justify-center gap-2.5 text-[13.5px] font-bold text-[#1A0F08]">
            <Network className="w-5 h-5 text-[#7A340C] shrink-0" strokeWidth={1.9} />
            <span className="whitespace-nowrap">Isolation Forest</span>
            <span className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 h-8 w-px bg-[#D7B996]" />
          </div>

          <div className="px-3 lg:px-5 py-1 flex items-center justify-center gap-2.5 text-[13.5px] font-bold text-[#1A0F08]">
            <Box className="w-5 h-5 text-[#7A340C] shrink-0" strokeWidth={1.9} />
            <span>3D Twin</span>
          </div>
        </div>
      </footer>

      {/* Features / Motor Specs Info Modals */}
      {infoModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A0F08]/55 backdrop-blur-xs p-4"
        >
          <div className="bg-[#FFF9EE] text-[#1A0F08] rounded-[12px] max-w-md w-full p-6 shadow-2xl border border-[#D4B694] relative">
            <div className="absolute top-0 inset-x-0 h-1 bg-[#7A340C] rounded-t-[12px]" />
            <button
              onClick={() => setInfoModal(null)}
              className="absolute top-4 right-4 p-1 text-[#8C6E54] hover:text-[#1A0F08] transition-colors cursor-pointer"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            {infoModal === 'features' ? (
              <>
                <h3 className="font-heading font-bold text-lg text-[#1A0F08]">
                  Platform Capabilities
                </h3>
                <p className="text-[12.5px] text-[#5C4332] mt-1 mb-4">
                  Everything included in the AI Digital Twin Simulator workspace.
                </p>
                <div className="space-y-2.5 text-[12.5px]">
                  <div className="flex items-start gap-3 p-3 rounded-[8px] border border-[#DFC4A6] bg-[#F7EBD8]">
                    <Activity className="w-4 h-4 text-[#7A340C] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-[#1A0F08]">Real-Time Telemetry Stream</div>
                      <div className="text-[#5C4332]">
                        Live WebSocket sensor simulation for temperature, vibration, RPM, and current.
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-[8px] border border-[#DFC4A6] bg-[#F7EBD8]">
                    <Box className="w-4 h-4 text-[#7A340C] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-[#1A0F08]">Interactive 3D Digital Twin</div>
                      <div className="text-[#5C4332]">
                        Inspect motor components with live thermal mapping and vibration displacement.
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-[8px] border border-[#DFC4A6] bg-[#F7EBD8]">
                    <Brain className="w-4 h-4 text-[#7A340C] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-[#1A0F08]">AI Anomaly Detection</div>
                      <div className="text-[#5C4332]">
                        Scikit-learn Isolation Forest scoring with severity alerts and history.
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-[8px] border border-[#DFC4A6] bg-[#F7EBD8]">
                    <Sliders className="w-4 h-4 text-[#7A340C] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold text-[#1A0F08]">What-If Simulation</div>
                      <div className="text-[#5C4332]">
                        Test isolated fault scenarios safely without affecting live baseline telemetry.
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <h3 className="font-heading font-bold text-lg text-[#1A0F08]">
                  Simulated Motor Baseline
                </h3>
                <p className="text-[12.5px] text-[#5C4332] mt-1 mb-4">
                  3-phase induction motor nominal operating ranges and alert thresholds.
                </p>
                <div className="rounded-[8px] border border-[#DFC4A6] bg-[#F7EBD8] divide-y divide-[#DFC4A6] text-[12.5px]">
                  <div className="flex items-center justify-between px-3.5 py-2.5">
                    <span className="flex items-center gap-2 text-[#5C4332]">
                      <Gauge className="w-4 h-4 text-[#7A340C]" /> Nominal Speed
                    </span>
                    <span className="font-mono font-semibold text-[#1A0F08]">1500 RPM</span>
                  </div>
                  <div className="flex items-center justify-between px-3.5 py-2.5">
                    <span className="flex items-center gap-2 text-[#5C4332]">
                      <Thermometer className="w-4 h-4 text-[#7A340C]" /> Thermal Thresholds
                    </span>
                    <span className="font-mono font-semibold text-[#1A0F08]">85°C / 105°C</span>
                  </div>
                  <div className="flex items-center justify-between px-3.5 py-2.5">
                    <span className="flex items-center gap-2 text-[#5C4332]">
                      <Activity className="w-4 h-4 text-[#7A340C]" /> Vibration (ISO 10816)
                    </span>
                    <span className="font-mono font-semibold text-[#1A0F08]">4.5 / 7.1 mm/s</span>
                  </div>
                  <div className="flex items-center justify-between px-3.5 py-2.5">
                    <span className="flex items-center gap-2 text-[#5C4332]">
                      <Sliders className="w-4 h-4 text-[#7A340C]" /> Drag Warning Speed
                    </span>
                    <span className="font-mono font-semibold text-[#1A0F08]">&lt; 1460 RPM</span>
                  </div>
                </div>
              </>
            )}

            <button
              onClick={() => setInfoModal(null)}
              className="w-full mt-5 h-[40px] rounded-[8px] bg-[#7A340C] hover:bg-[#5E2607] text-[#FFF8EB] text-[12.5px] font-semibold transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default BlueprintAuthShell
