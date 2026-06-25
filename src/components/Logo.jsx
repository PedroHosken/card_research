import './Logo.css'

// Marca CardioLab: coração com linha de pulso (ECG) — cardiologia + pesquisa.
export function LogoMark({ size = 44, className = '' }) {
  return (
    <span
      className={`logo-mark ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" width="100%" height="100%" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M24 41.5C24 41.5 6 30.5 6 18.6C6 12.7 10.6 8.5 16 8.5C19.6 8.5 22.6 10.5 24 13.4C25.4 10.5 28.4 8.5 32 8.5C37.4 8.5 42 12.7 42 18.6C42 30.5 24 41.5 24 41.5Z"
          fill="url(#logoGrad)"
        />
        <path
          d="M9 24.5H17.5L20.5 18L24.5 30L28 22.5L30.5 24.5H39"
          stroke="#ffffff"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <defs>
          <linearGradient id="logoGrad" x1="6" y1="8.5" x2="42" y2="41.5" gradientUnits="userSpaceOnUse">
            <stop stopColor="#2a9fd6" />
            <stop offset="1" stopColor="#1b86b8" />
          </linearGradient>
        </defs>
      </svg>
    </span>
  )
}

// Wordmark "CARDIO LAB" + lema. variant: 'light' (texto branco) | 'dark'.
export default function Logo({ size = 44, variant = 'light', showMotto = true, className = '' }) {
  return (
    <span className={`logo logo--${variant} ${className}`}>
      <LogoMark size={size} />
      <span className="logo__text">
        <span className="logo__name">
          CARDIO<span className="logo__name-accent">LAB</span>
        </span>
        {showMotto && <span className="logo__motto">qui immutat scientia</span>}
      </span>
    </span>
  )
}
