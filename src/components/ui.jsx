import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity, AlertTriangle, Apple, ArrowRight, ArrowUpRight, Atom, Award, Backpack, BarChart3,
  Bell, BookOpen, Brain, CalendarDays, Check, ChevronLeft, ChevronRight, CircleHelp,
  ClipboardCheck, Clock3, Code2, Crosshair, Eye, EyeOff, FileDown, FileText, Flag,
  Flame, FlaskConical, Globe, GraduationCap, History, IdCard, KeyRound, Landmark,
  Layers, LayoutDashboard, LockKeyhole, LogIn, Mail, Maximize2, Medal, Monitor, Moon,
  Palette, Power, RefreshCw, Search, Send, Settings, ShieldCheck, Sigma, Smartphone,
  Skull, Sparkles, Star, Sun, Sunrise, Swords, Target, Timer, Trophy, User, UserRound,
  Volume2, Wifi, WifiOff, X, Zap,
} from 'lucide-react';
import { NAV_ITEMS, PLAYER, TOPBAR_TAGLINES } from '../data.js';

const ICONS = {
  activity: Activity, alert: AlertTriangle, apple: Apple, arrowRight: ArrowRight, arrowUpRight: ArrowUpRight,
  atom: Atom, award: Award, backpack: Backpack, dashboard: LayoutDashboard, stats: BarChart3,
  bell: Bell, book: BookOpen, brain: Brain, calendar: CalendarDays, check: Check,
  chevronLeft: ChevronLeft, chevronRight: ChevronRight, help: CircleHelp,
  clipboard: ClipboardCheck, clock: Clock3, code: Code2, focus: Crosshair, eye: Eye,
  eyeOff: EyeOff, pdf: FileDown, file: FileText, missions: Flag, flame: Flame,
  flask: FlaskConical, globe: Globe, exams: GraduationCap, history: History, id: IdCard,
  key: KeyRound, landmark: Landmark, layers: Layers, lock: LockKeyhole, login: LogIn,
  mail: Mail, maximize: Maximize2, medal: Medal, monitor: Monitor, moon: Moon,
  palette: Palette, power: Power, profile: UserRound, refresh: RefreshCw, repeat: RefreshCw, search: Search,
  send: Send, settings: Settings, shield: ShieldCheck, sigma: Sigma, skull: Skull,
  smartphone: Smartphone, sparkles: Sparkles, star: Star, sun: Sun, sunrise: Sunrise,
  swords: Swords, target: Target, timer: Timer, trophy: Trophy, user: User, volume: Volume2,
  wifi: Wifi, wifiOff: WifiOff, x: X, zap: Zap, subjects: BookOpen, quests: Swords,
  attainment: Trophy, inventory: Backpack,
};

export function Icon({ name, size = 20, strokeWidth = 1.8, className = '' }) {
  const Cmp = ICONS[name] || Sparkles;
  return <Cmp size={size} strokeWidth={strokeWidth} className={className} aria-hidden="true" />;
}

export function Bevel({ children, className = '', tone = '', as: Tag = 'div', ...rest }) {
  return (
    <Tag className={`bevel ${tone ? `bevel-${tone}` : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}

export function useCountUp(target, duration = 1000, delay = 120) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let raf;
    let start;
    const tick = (now) => {
      if (start === undefined) start = now + delay;
      const p = Math.min(1, Math.max(0, (now - start) / duration));
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, delay]);
  return value;
}

export function useCountdown(initialSeconds) {
  const [left, setLeft] = useState(initialSeconds);
  useEffect(() => {
    const id = setInterval(() => setLeft((s) => (s > 0 ? s - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, []);
  return useMemo(() => {
    const d = Math.floor(left / 86400);
    const h = Math.floor((left % 86400) / 3600);
    const m = Math.floor((left % 3600) / 60);
    const s = left % 60;
    return { d, h, m, s, pad: (n) => String(n).padStart(2, '0') };
  }, [left]);
}

export function Ring({ value, size = 104, stroke = 8, tone = 'cyan', children, className = '', track = true, glow = true }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setShown(true), 140);
    return () => clearTimeout(id);
  }, []);
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = shown ? circ * (1 - Math.max(0, Math.min(100, value)) / 100) : circ;
  return (
    <div className={`ring tone-${tone} ${className}`} style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        {track && <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(94, 150, 200, .16)" strokeWidth={stroke} />}
        <circle
          className={`ring-value ${glow ? 'ring-glow' : ''}`}
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: 'stroke-dashoffset 1.5s cubic-bezier(.22, 1, .36, 1)' }}
        />
      </svg>
      <div className="ring-content">{children}</div>
    </div>
  );
}

export function Meter({ value, tone = 'cyan', height = 8, ticks = true, className = '', delay = 0 }) {
  return (
    <div
      className={`meter tone-${tone} ${ticks ? 'meter-ticks' : ''} ${className}`}
      style={{ '--w': `${Math.max(0, Math.min(100, value))}%`, '--h': `${height}px`, '--delay': `${delay}ms` }}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(value)}
    >
      <span className="meter-fill" />
    </div>
  );
}

export function HudCorners() {
  return (
    <div className="hud-corners" aria-hidden="true">
      <i /><i /><i /><i />
    </div>
  );
}

export function Emblem({ size = 84, className = '' }) {
  return (
    <svg className={`emblem ${className}`} width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <linearGradient id="emblemGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e8fbff" />
          <stop offset="0.45" stopColor="#67e8f9" />
          <stop offset="1" stopColor="#0ea5e9" />
        </linearGradient>
        <filter id="emblemGlow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="2.6" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g filter="url(#emblemGlow)">
        <path d="M60 108 L16 50 L31 54 L22 32 L41 49 L48 35 L60 60 Z" fill="url(#emblemGrad)" />
        <path d="M60 108 L104 50 L89 54 L98 32 L79 49 L72 35 L60 60 Z" fill="url(#emblemGrad)" />
        <path d="M60 101 L43 74 L51 77 L60 91 L69 77 L77 74 Z" fill="#b9f5ff" />
        <path d="M60 24 L66 34 L60 42 L54 34 Z" fill="#b9f5ff" opacity=".9" />
      </g>
    </svg>
  );
}

export function Brand({ compact = false, sub = 'CONSTANT LEVELING UI', title = 'STUDENT SYSTEM' }) {
  return (
    <div className={`brand ${compact ? 'brand-compact' : ''}`}>
      <span className="brand-mark">
        <Emblem size={compact ? 30 : 38} />
      </span>
      {!compact && (
        <span className="brand-copy">
          <strong>{title}</strong>
          <small>{sub}</small>
        </span>
      )}
    </div>
  );
}

export function ProfileChip({ onProfile, mini = false }) {
  return (
    <div
      className={`profile-chip ${mini ? 'profile-chip-mini' : ''}`}
      role="button"
      tabIndex={0}
      onClick={onProfile}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onProfile?.()}
      aria-label="Open player profile"
    >
      <span className="profile-chip-avatar">
        <img src={`${import.meta.env.BASE_URL}avatar.jpg`} alt="" />
      </span>
      <span className="profile-chip-info">
        <strong>{PLAYER.name}</strong>
        <span>Player ID : {PLAYER.id}</span>
      </span>
      <span className="profile-chip-level">
        <span className="micro">LEVEL</span>
        <b>Lv. {PLAYER.level}</b>
        <span className="profile-chip-xp">
          <Meter value={(PLAYER.xp / PLAYER.xpMax) * 100} height={5} tone="cyan" ticks={false} />
          <small>XP: {PLAYER.xp}/{PLAYER.xpMax}</small>
        </span>
      </span>
    </div>
  );
}

export function Sidebar({ current, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <Brand />
      </div>
      <nav className="sidebar-nav" aria-label="Main navigation">
        {NAV_ITEMS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            className={`nav-item ${current === item.id ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
            title={item.label}
            style={{ '--i': i }}
          >
            <Icon name={item.icon} size={18} />
            <span>{item.label}</span>
            {current === item.id && <i className="nav-pip" />}
          </button>
        ))}
      </nav>
    </aside>
  );
}

export function AppShell({ current, onNavigate, children }) {
  const tagline = TOPBAR_TAGLINES[current];
  return (
    <div className="app-shell">
      <Sidebar current={current} onNavigate={onNavigate} />
      <div className="app-main">
        <header className="app-topbar">
          {tagline ? (
            <div className="topbar-tagline">
              <strong>{tagline[0]}</strong>
              {tagline[1] && <span>{tagline[1]}</span>}
            </div>
          ) : <div className="topbar-context" aria-hidden="true" />}
          <div className="topbar-right">
            <button type="button" className="icon-btn bell-btn" onClick={() => onNavigate('notifications')} aria-label="Open notifications">
              <Icon name="bell" size={19} />
              <span className="bell-dot">3</span>
            </button>
            <button type="button" className="icon-btn gear-btn" onClick={() => onNavigate('settings')} aria-label="Open settings">
              <Icon name="settings" size={19} />
            </button>
            <ProfileChip onProfile={() => onNavigate('profile')} />
          </div>
        </header>
        <nav className="mobile-nav" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`mobile-nav-item ${current === item.id ? 'active' : ''}`}
              onClick={() => onNavigate(item.id)}
              aria-current={current === item.id ? 'page' : undefined}
            >
              <Icon name={item.icon} size={16} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
        <main className="screen-content" key={current}>{children}</main>
      </div>
    </div>
  );
}

export function AuthTopBar({ title, onBack, backLabel = 'BACK TO DASHBOARD', leftLabel = 'STUDENT SYSTEM v1.0' }) {
  return (
    <header className="auth-topbar">
      <span className="status-inline"><i className="dot dot-green pulse" /> {leftLabel}</span>
      <div className="auth-title">
        <span className="tri">›››</span> {title} <span className="tri">‹‹‹</span>
      </div>
      <button type="button" className="auth-back" onClick={onBack}>
        <span className="tri">‹‹</span> {backLabel}
      </button>
    </header>
  );
}

export function ScreenHeader({ eyebrow, title, subtitle, right }) {
  return (
    <div className="screen-head">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 className="page-title">{title}</h1>
        {subtitle && <p className="page-sub">{subtitle}</p>}
      </div>
      {right && <div className="screen-head-right">{right}</div>}
    </div>
  );
}

export function SectionLabel({ children, right }) {
  return (
    <div className="section-label">
      <span>{children}</span>
      {right}
    </div>
  );
}

export function GhostButton({ children, onClick, icon, className = '', type = 'button', ...rest }) {
  return (
    <button type={type} className={`btn btn-ghost ${className}`} onClick={onClick} {...rest}>
      {icon && <Icon name={icon} size={16} />}
      <span>{children}</span>
    </button>
  );
}

export function PrimaryButton({ children, onClick, icon, iconRight, className = '', type = 'button', tone = 'cyan', ...rest }) {
  return (
    <button type={type} className={`btn btn-primary tone-${tone} ${className}`} onClick={onClick} {...rest}>
      {icon && <Icon name={icon} size={17} />}
      <span>{children}</span>
      {iconRight && <Icon name={iconRight} size={17} />}
    </button>
  );
}

export function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={`toggle ${checked ? 'on' : ''}`}
      onClick={() => onChange(!checked)}
    >
      <span className="toggle-knob" />
    </button>
  );
}

export function EmptyState({ icon = 'sparkles', title, text }) {
  return (
    <div className="empty-state">
      <span className="empty-icon"><Icon name={icon} size={28} /></span>
      <strong>{title}</strong>
      <p>{text}</p>
    </div>
  );
}

export function useCountdownReset(initialSeconds) {
  const ref = useRef(initialSeconds);
  return useCountdown(ref.current);
}
