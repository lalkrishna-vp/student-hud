import { useEffect, useState } from 'react';
import { Emblem, GhostButton, HudCorners, Icon, Meter, PrimaryButton, Ring } from '../components/ui.jsx';
import { PLAYER } from '../data.js';

function CircuitDeco({ variant = 'full' }) {
  return (
    <>
      <svg className={`circuit circuit-left ${variant}`} viewBox="0 0 190 620" aria-hidden="true">
        <path d="M0 64 H64 L96 96 H144" />
        <path d="M0 148 H46 L72 122 H112 L134 144" />
        <path d="M0 330 H32 L58 304 H96" />
        <path d="M0 496 H70 L96 522 H150" />
        <path d="M0 566 H40 L64 542" />
        <circle cx="148" cy="96" r="4" />
        <circle cx="138" cy="144" r="4" />
        <circle cx="100" cy="304" r="4" />
        <circle cx="154" cy="522" r="4" />
        <circle cx="68" cy="542" r="4" />
        <path d="M100 104 V118 M110 96 V132" />
        <path d="M100 512 V536 M158 522 H174" />
      </svg>
      <svg className={`circuit circuit-right ${variant}`} viewBox="0 0 190 620" aria-hidden="true">
        <path d="M190 72 H128 L100 100 H52" />
        <path d="M190 158 H146 L120 132 H84 L60 156" />
        <path d="M190 342 H156 L130 316 H96" />
        <path d="M190 506 H122 L96 532 H48" />
        <path d="M190 576 H150 L126 552" />
        <circle cx="48" cy="100" r="4" />
        <circle cx="56" cy="156" r="4" />
        <circle cx="92" cy="316" r="4" />
        <circle cx="44" cy="532" r="4" />
        <circle cx="122" cy="552" r="4" />
        <path d="M90 108 V122 M80 100 V136" />
        <path d="M92 522 V546 M40 532 H24" />
      </svg>
    </>
  );
}

function AuthMeta({ left, right, leftAccent = '', rightAccent = '' }) {
  return (
    <>
      <div className="auth-meta auth-meta-left">
        <strong>{left}</strong>
        {leftAccent && <span>{leftAccent}</span>}
      </div>
      <div className="auth-meta auth-meta-right">
        <strong>{right}</strong>
        {rightAccent && <span>{rightAccent}</span>}
      </div>
      <div className="auth-foot auth-foot-left">
        <span>STATUS: CONNECTING...</span>
        <span className="status-squares" aria-hidden="true"><i /><i /><i /><i /><i /></span>
      </div>
      <div className="auth-foot auth-foot-right">
        <span>SECURE LINK ESTABLISHED</span>
        <Icon name="lock" size={13} />
      </div>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*  LOADING                                                                   */
/* -------------------------------------------------------------------------- */

export function LoadingScreen({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) return 100;
        return Math.min(100, +(p + 1.3).toFixed(1));
      });
    }, 34);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (progress >= 100) setReady(true);
  }, [progress]);

  useEffect(() => {
    if (!ready) return undefined;
    const id = setTimeout(onDone, 700);
    return () => clearTimeout(id);
  }, [ready, onDone]);

  useEffect(() => {
    const onKey = () => onDone();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onDone]);

  const pct = Math.round(progress);
  return (
    <div className="auth-screen loading-screen" onClick={onDone} role="button" tabIndex={0} aria-label="Enter the student portal">
      <HudCorners />
      <CircuitDeco variant="faint" />
      <AuthMeta left="STUDENT SYSTEM v1.0" right="SYSTEM BOOT" />
      <div className="load-wrap">
        <div className="load-emblem">
          <span className="orbit orbit-a" />
          <span className="orbit orbit-b" />
          <Emblem size={132} />
        </div>
        <div className="load-watermark" aria-hidden="true">STUDENT SYSTEM</div>
        <h1 className="load-title">INITIALIZING <span>STUDENT SYSTEM</span></h1>
        <p className="load-tag">CONSTANT LEVELLING UI</p>
        <div className="load-bar-wrap">
          <div className="load-bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}>
            <span style={{ width: `${progress}%` }} />
          </div>
        </div>
        <p className={`load-hint ${ready ? 'ready' : ''}`}>
          {ready ? 'ACCESS GRANTED — CLICK TO ENTER' : 'PRESS ANY KEY TO SKIP'}
        </p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  ALERT MESSAGE                                                             */
/* -------------------------------------------------------------------------- */

export function AlertScreen({ onBack, onContinue }) {
  return (
    <div className="auth-screen alert-screen">
      <HudCorners />
      <CircuitDeco variant="faint" />
      <AuthMeta left="SYSTEM ALERT" right="SECURE CHANNEL 02" leftAccent="// ALERT MESSAGE" rightAccent="// ENCRYPTED" />
      <div className="alert-toast" role="status">
        <span className="alert-toast-icon"><Icon name="alert" size={16} /></span>
        <div>
          <strong>ALERT MESSAGE</strong>
          <span>Your player session could not be verified.</span>
        </div>
        <i className="dot dot-red pulse" />
      </div>
      <div className="alert-stage">
        <div className="alert-load-mark" aria-hidden="true"><span /></div>
        <div className="bevel bevel-red alert-card">
          <span className="alert-card-glow" aria-hidden="true" />
          <div className="alert-icon-wrap">
            <span className="alert-ping" />
            <Icon name="alert" size={36} />
          </div>
          <span className="eyebrow red">ALERT MESSAGE // ACCESS PAUSED</span>
          <h1>SESSION NOT VERIFIED</h1>
          <p>
            We could not verify a student ID for this attempt. Enter any ID and password on the login
            screen, or jump straight in as the demo player.
          </p>
          <div className="alert-actions">
            <PrimaryButton icon="login" onClick={onBack}>RETRY LOGIN</PrimaryButton>
            <GhostButton icon="sparkles" onClick={onContinue}>ENTER DEMO PLAYER</GhostButton>
          </div>
          <div className="alert-foot">
            <span><i className="dot dot-red pulse" /> STATUS: CONNECTION HELD</span>
            <span>ERROR CODE: AUTH-042</span>
          </div>
        </div>
        <p className="alert-note">No data was lost. Your progress is safe.</p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  LOGIN                                                                     */
/* -------------------------------------------------------------------------- */

export function LoginScreen({ onLogin, onSignup, onAlert }) {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [phase, setPhase] = useState('idle');
  const [error, setError] = useState('');

  const start = (id, pass, demo = false) => {
    if (phase === 'verifying') return;
    setError('');
    if (!id.trim() && !pass.trim()) {
      setError('Enter a student ID or use the demo access button.');
      onAlert?.();
      return;
    }
    setPhase('verifying');
    window.setTimeout(() => {
      setPhase('idle');
      if (demo) {
        setUserId(PLAYER.id);
        setPassword('player2026');
      }
      onLogin();
    }, demo ? 850 : 1100);
  };

  return (
    <div className="auth-screen login-screen">
      <HudCorners />
      <CircuitDeco />
      <AuthMeta left="STUDENT SYSTEM v1.0" right="SYSTEM BOOT" />
      <div className="login-stage">
        <div className="login-emblem-zone">
          <div className="login-radar" aria-hidden="true">
            <span className="radar-ring r1" /><span className="radar-ring r2" /><span className="radar-ring r3" /><span className="radar-ring r4" />
            <span className="radar-sweep" />
            <span className="radar-node n1" /><span className="radar-node n2" />
          </div>
          <div className="login-emblem"><Emblem size={48} /></div>
          <h1 className="login-title">AUTHENTICATE</h1>
          <p className="login-sub">ACCESS TO SYSTEM REQUIRED</p>
        </div>

        <form className="login-panel" onSubmit={(e) => { e.preventDefault(); start(userId, password); }}>
          <div className="login-fields">
            <label className="field">
              <span className="input-wrap">
                <Icon name="id" size={17} />
                <input
                  type="text"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  placeholder="Enter User ID"
                  autoComplete="username"
                  aria-label="Student ID"
                />
              </span>
            </label>
            <span className="login-link-line" aria-hidden="true"><i /></span>
            <label className="field">
              <span className="input-wrap">
                <Icon name="lock" size={17} />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter Password"
                  autoComplete="current-password"
                  aria-label="Password"
                />
                <button type="button" className="input-action" onClick={() => setShowPass((s) => !s)} aria-label={showPass ? 'Hide password' : 'Show password'}>
                  <Icon name={showPass ? 'eyeOff' : 'eye'} size={17} />
                </button>
              </span>
            </label>
          </div>

          {error && <p className="form-error" role="alert"><Icon name="alert" size={14} /> {error}</p>}

          <div className="login-submit-row">
            <span className="login-arrow" aria-hidden="true"><i /></span>
            <PrimaryButton type="submit" className={`login-submit ${phase === 'verifying' ? 'is-loading' : ''}`} icon={phase === 'verifying' ? 'refresh' : 'login'} disabled={phase === 'verifying'}>
              {phase === 'verifying' ? 'VERIFYING PLAYER...' : 'INITIATE'}
            </PrimaryButton>
          </div>
          {phase === 'verifying' && (
            <div className="verify-bar"><span /></div>
          )}

          <p className="login-links">
            <span>Don&apos;t have an account ? <button type="button" className="link-btn" onClick={onSignup}>CREATE ONE</button></span>
          </p>
          <div className="login-demo-links">
            <button type="button" className="link-btn" onClick={() => start(PLAYER.id, 'player2026', true)}>
              USE DEMO ACCESS
            </button>
            <button type="button" className="link-btn link-muted" onClick={onAlert}>SYSTEM ALERT DEMO</button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  SIGN UP                                                                   */
/* -------------------------------------------------------------------------- */

const SIGNUP_FIELDS = [
  { id: 'name', label: 'Full name', placeholder: 'Full name', icon: 'user', type: 'text', autoComplete: 'name' },
  { id: 'email', label: 'Email', placeholder: 'Enter email', icon: 'mail', type: 'email', autoComplete: 'email' },
  { id: 'username', label: 'Username', placeholder: 'Username', icon: 'user', type: 'text', autoComplete: 'username' },
  { id: 'password', label: 'Password', placeholder: 'Password', icon: 'lock', type: 'password', autoComplete: 'new-password' },
  { id: 'confirm', label: 'Confirm password', placeholder: 'Confirm password', icon: 'lock', type: 'password', autoComplete: 'new-password' },
];

export function SignupScreen({ onSignup, onLogin }) {
  const [values, setValues] = useState({ name: '', email: '', username: '', password: '', confirm: '' });
  const [phase, setPhase] = useState('idle');
  const [error, setError] = useState('');
  const [showPass, setShowPass] = useState(false);

  const set = (id, value) => setValues((v) => ({ ...v, [id]: value }));

  const submit = (e) => {
    e.preventDefault();
    if (phase === 'creating') return;
    if (values.password && values.confirm && values.password !== values.confirm) {
      setError('The two passwords do not match.');
      return;
    }
    setError('');
    setPhase('creating');
    window.setTimeout(() => {
      setPhase('idle');
      onSignup();
    }, 950);
  };

  const fillDemo = () => {
    setValues({ name: 'Meguru Bachira', email: 'meguru@student.edu', username: 'STUD2026-D789', password: 'player2026', confirm: 'player2026' });
    setError('');
  };

  return (
    <div className="auth-screen signup-screen">
      <HudCorners />
      <CircuitDeco variant="faint" />
      <AuthMeta left="STUDENT SYSTEM v1.0" right="SYSTEM BOOT" />
      <div className="signup-stage">
        <div className="signup-head">
          <div className="signup-emblem"><span className="orbit orbit-a" /><Emblem size={62} /></div>
        </div>
        <form className="signup-panel" onSubmit={submit}>
          <h1 className="signup-title">SIGN UP</h1>
          <div className="signup-grid">
            {SIGNUP_FIELDS.map((f) => (
              <label key={f.id} className="field">
                <span className="input-wrap">
                  <Icon name={f.icon} size={16} />
                  <input
                    type={f.type === 'password' && showPass ? 'text' : f.type}
                    value={values[f.id]}
                    onChange={(e) => set(f.id, e.target.value)}
                    placeholder={f.placeholder}
                    autoComplete={f.autoComplete}
                    aria-label={f.label}
                  />
                  {f.id === 'password' && (
                    <button type="button" className="input-action" onClick={() => setShowPass((s) => !s)} aria-label={showPass ? 'Hide password' : 'Show password'}>
                      <Icon name={showPass ? 'eyeOff' : 'eye'} size={16} />
                    </button>
                  )}
                </span>
              </label>
            ))}
          </div>

          {error && <p className="form-error" role="alert"><Icon name="alert" size={14} /> {error}</p>}

          <PrimaryButton type="submit" className={`btn-wide signup-submit ${phase === 'creating' ? 'is-loading' : ''}`} icon={phase === 'creating' ? 'refresh' : 'sparkles'} disabled={phase === 'creating'}>
            {phase === 'creating' ? 'CREATING PLAYER...' : 'CREATE ACCOUNT'}
          </PrimaryButton>
          {phase === 'creating' && <div className="verify-bar"><span /></div>}

          <div className="signup-or"><span>OR</span></div>
          <div className="social-row">
            <button type="button" className="social-btn" onClick={() => fillDemo()} title="Fill demo details" aria-label="Fill demo details">
              <span className="social-g">G</span>
            </button>
            <button type="button" className="social-btn" onClick={() => fillDemo()} title="Fill demo details" aria-label="Facebook (fills demo details)">
              <span className="social-f">f</span>
            </button>
            <button type="button" className="social-btn" onClick={() => fillDemo()} title="Fill demo details" aria-label="Apple (fills demo details)">
              <Icon name="apple" size={18} />
            </button>
          </div>
          <p className="signup-foot">Already have an account ? <button type="button" className="link-btn" onClick={onLogin}>LOG IN</button></p>
        </form>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  SESSION TERMINATED                                                        */
/* -------------------------------------------------------------------------- */

const SESSION_STEPS = [
  { label: 'FOCUS', icon: 'focus', value: 100 },
  { label: 'LEARN', icon: 'book', value: 100 },
  { label: 'IMPROVE', icon: 'activity', value: 76 },
  { label: 'ACHIEVE', icon: 'trophy', value: 42 },
  { label: 'REPEAT', icon: 'repeat', value: 100 },
];

export function SessionScreen({ onLogin, onDashboard }) {
  return (
    <div className="auth-screen session-screen">
      <HudCorners />
      <CircuitDeco variant="faint" />
      <AuthMeta left="STUDENT SYSTEM v1.0" right="SYSTEM BOOT" />
      <div className="session-rail" aria-label="Session progress">
        {SESSION_STEPS.map((s, i) => (
          <div className={`session-step ${i === 0 ? 'done' : ''}`} key={s.label}>
            <span className="session-step-icon"><Icon name={s.icon === 'repeat' ? 'refresh' : s.icon} size={15} /></span>
            <span className="session-step-copy">
              <b>{s.label}</b>
              <span className="session-step-bar"><i style={{ width: `${s.value}%` }} /></span>
            </span>
          </div>
        ))}
      </div>
      <div className="session-stage">
        <span className="session-orbit orbit-a" />
        <span className="session-orbit orbit-b" />
        <span className="session-orb orb-1" /><span className="session-orb orb-2" /><span className="session-orb orb-3" />
        <div className="session-emblem"><Emblem size={118} /></div>
        <h1 className="session-title">SESSION TERMINATED</h1>
        <div className="session-see"><i /> SEE YOU AGAIN PLAYER <i /></div>
        <p className="session-desc">Your progress has been saved.<br />keep learning, keep leveling up !</p>
        <div className="bevel session-stats">
          <div className="session-stat">
            <span className="session-stat-icon"><Icon name="zap" size={22} /></span>
            <span><small>TOTAL XP EARNED</small><b>{PLAYER.xp.toLocaleString()} XP</b></span>
          </div>
          <i className="session-divider" />
          <div className="session-stat">
            <span className="session-stat-icon"><Icon name="stats" size={22} /></span>
            <span><small>LEVEL REACHED</small><b>{PLAYER.level}</b></span>
          </div>
        </div>
        <p className="session-quote">“The grind today is the glory tomorrow.”</p>
        <p className="session-quote-sub">See you on the next quest!</p>
        <div className="session-actions">
          <PrimaryButton icon="login" onClick={onLogin}>LOG BACK IN</PrimaryButton>
          <GhostButton icon="dashboard" onClick={onDashboard}>BACK TO DASHBOARD</GhostButton>
        </div>
      </div>
    </div>
  );
}
