import { useEffect, useMemo, useState } from 'react';
import {
  Bevel, EmptyState, GhostButton, Icon, Meter, PrimaryButton, Ring, ScreenHeader,
  SectionLabel, Toggle, useCountUp, useCountdown,
} from '../components/ui.jsx';
import {
  ATTENDANCE_HISTORY, BADGES, CHART_DATA, CHART_LABELS, CHART_LAST, DASHBOARD_STATS, FOCUS_TIPS,
  MISSIONS, NOTES, NOTIFICATIONS, PDFS, PLAYER, QUESTS, QUEST_BONUS, SUBJECTS,
} from '../data.js';

/* -------------------------------------------------------------------------- */
/*  DASHBOARD                                                                 */
/* -------------------------------------------------------------------------- */

function GrowthChart({ range }) {
  const data = CHART_DATA[range];
  const labels = CHART_LABELS[range];
  const W = 640;
  const H = 224;
  const pad = { l: 36, r: 16, t: 20, b: 30 };
  const max = 10000;
  const x = (i) => pad.l + (i * (W - pad.l - pad.r)) / (data.length - 1);
  const y = (v) => pad.t + (1 - v / max) * (H - pad.t - pad.b);
  const tickLabel = (v) => (v === 0 ? '0' : `${v / 1000}K`);
  const pts = data.map((v, i) => [x(i), y(v)]);
  const line = pts.map(([px, py], i) => `${i ? 'L' : 'M'}${px.toFixed(1)} ${py.toFixed(1)}`).join(' ');
  const area = `${line} L${pts[pts.length - 1][0].toFixed(1)} ${H - pad.b} L${pts[0][0].toFixed(1)} ${H - pad.b} Z`;
  return (
    <svg key={range} viewBox={`0 0 ${W} ${H}`} className="growth-chart" role="img" aria-label={`${range} performance growth chart`}>
      <defs>
        <linearGradient id="growthArea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#22d3ee" stopOpacity=".46" />
          <stop offset=".65" stopColor="#0ea5e9" stopOpacity=".12" />
          <stop offset="1" stopColor="#0ea5e9" stopOpacity="0" />
        </linearGradient>
        <filter id="growthGlow" x="-20%" y="-40%" width="140%" height="180%">
          <feGaussianBlur stdDeviation="3.2" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      {[0, 2000, 4000, 6000, 8000, 10000].map((v) => (
        <g key={v}>
          <line x1={pad.l} x2={W - pad.r} y1={y(v)} y2={y(v)} className="chart-grid-line" />
          <text x={pad.l - 9} y={y(v) + 3.5} textAnchor="end" className="chart-axis-text">{tickLabel(v)}</text>
        </g>
      ))}
      {labels.map((lab, i) => (
        <text key={`${range}-${lab}`} x={x(i)} y={H - 8} textAnchor="middle" className="chart-axis-text x">{lab}</text>
      ))}
      <path d={area} fill="url(#growthArea)" className="growth-area" />
      <path d={line} fill="none" stroke="#67e8f9" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" filter="url(#growthGlow)" className="growth-line" />
      {pts.map(([px, py], i) => (
        <g key={`${range}-p-${i}`} className="growth-dot" style={{ '--i': i }}>
          <circle cx={px} cy={py} r="6.5" fill="rgba(34,211,238,.18)" className="dot-pulse" />
          <circle cx={px} cy={py} r="3.4" fill="#061320" stroke="#a5f3fc" strokeWidth="2" />
        </g>
      ))}
    </svg>
  );
}

export function DashboardScreen({ onNavigate, notify }) {
  const [range, setRange] = useState('WEEKLY');
  const xp = useCountUp(PLAYER.xp, 1400);
  const level = useCountUp(PLAYER.level, 900);
  const att = useCountUp(PLAYER.attendance, 1400);
  const cd = useCountdown(5 * 86400 + 14 * 3600 + 32 * 60 + 38);
  const growth = { WEEKLY: '+24%', MONTHLY: '+31%', SEMESTER: '+46%' }[range];
  const xpProgress = (PLAYER.xp / PLAYER.xpMax) * 100;

  return (
    <>
      <ScreenHeader
        eyebrow="WELCOME BACK,"
        title={<span className="title-accent">{PLAYER.name}</span>}
        subtitle="Keep pushing your limits, Player."
        right={(
          <div className="header-level">
            <Ring value={xpProgress} size={96} stroke={8} tone="cyan">
              <span className="header-level-ring"><small>LV.</small><b>{level}</b></span>
            </Ring>
            <div className="header-level-copy">
              <span className="eyebrow">PLAYER LEVEL</span>
              <b>Lv. {level} <small>/ 30</small></b>
              <Meter value={xpProgress} height={7} tone="cyan" />
              <span className="header-level-xp"><b>XP: {xp.toLocaleString()}</b> / {PLAYER.xpMax.toLocaleString()}</span>
            </div>
          </div>
        )}
      />

      <div className="dash-grid">
        <button type="button" className="bevel dash-card quest-mini span-4" onClick={() => onNavigate('quests')}>
          <div className="dash-card-top">
            <span className="eyebrow"><Icon name="swords" size={14} /> NEXT QUEST</span>
            <span className="chip chip-cyan">0 / 1</span>
          </div>
          <div className="quest-icon-row">
            <span className="quest-icon"><Icon name="sigma" size={28} /></span>
            <div>
              <h3>Complete Maths Assignment</h3>
              <p>Quadratic Equations • Chapter 04</p>
            </div>
          </div>
          <div className="quest-mini-foot">
            <span className="days-left"><Icon name="clock" size={14} /> 2 DAYS LEFT</span>
            <span className="text-link">OPEN QUEST <Icon name="arrowRight" size={15} /></span>
          </div>
          <span className="card-scan" aria-hidden="true" />
        </button>

        <button type="button" className="bevel dash-card exam-mini span-4 tone-red" onClick={() => onNavigate('exams')}>
          <div className="dash-card-top">
            <span className="eyebrow red"><Icon name="exams" size={14} /> UPCOMING EXAM</span>
            <span className="chip chip-red"><i className="dot dot-red pulse" /> BOSS</span>
          </div>
          <div className="quest-icon-row">
            <span className="quest-icon red"><Icon name="alert" size={27} /></span>
            <div>
              <h3>Mid Sem Exam Mathematics</h3>
              <p>Marks: 50 • Duration: 3 hours</p>
            </div>
          </div>
          <div className="exam-mini-foot">
            <span className="countdown-inline">
              <b>{cd.pad(cd.d)}</b><small>D</small><i>:</i><b>{cd.pad(cd.h)}</b><small>H</small><i>:</i><b>{cd.pad(cd.m)}</b><small>M</small>
            </span>
            <span className="text-link red">PREPARE <Icon name="arrowRight" size={15} /></span>
          </div>
        </button>

        <Bevel className="chart-panel span-8">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">PERFORMANCE</span>
              <h3>OVERVIEW</h3>
            </div>
            <div className="chart-head-right">
              <span className="growth-badge"><Icon name="activity" size={14} /> GROWTH {growth}</span>
              <div className="seg-tabs" role="tablist" aria-label="Chart range">
                {['WEEKLY', 'MONTHLY', 'SEMESTER'].map((r) => (
                  <button key={r} type="button" role="tab" aria-selected={range === r} className={range === r ? 'active' : ''} onClick={() => setRange(r)}>{r}</button>
                ))}
              </div>
            </div>
          </div>
          <div className="chart-body">
            <div className="chart-summary chart-point">
              <div><small>CURRENT XP</small><b>{CHART_LAST[range][0]}</b></div>
              <div><small>LAST UPDATED</small><b>{CHART_LAST[range][1]}</b></div>
            </div>
            <GrowthChart range={range} />
          </div>
        </Bevel>

        <div className="dash-side span-4">
          <Bevel className="dash-metrics">
            <div className="dash-metric">
              <span className="metric-icon tone-cyan"><Icon name="zap" size={19} /></span>
              <div><small>TOTAL XP</small><b>{xp.toLocaleString()}</b><span className="metric-up"><i className="dot dot-green" /> 15% from last week</span></div>
            </div>
            <div className="dash-metric">
              <Ring value={PLAYER.attendance} size={46} stroke={5} tone="green">
                <span className="ring-mini-text">{att}%</span>
              </Ring>
              <div><small>ATTENDANCE</small><b>{att}%</b><span className="metric-up"><i className="dot dot-green" /> 7% from last week</span></div>
            </div>
            <div className="dash-metric">
              <span className="metric-icon tone-purple"><Icon name="shield" size={19} /></span>
              <div><small>CURRENT RANK</small><b>{PLAYER.rank}</b><span className="metric-up"><i className="dot dot-purple" /> {PLAYER.topPercent}</span></div>
            </div>
          </Bevel>

          <Bevel className="recent-attainment">
            <div className="attain-mini-top">
              <span className="attain-mini-icon"><Icon name="award" size={28} /></span>
              <div>
                <span className="eyebrow">RECENT ATTAINMENT</span>
                <h3>CONSISTENT LEARNER</h3>
                <p>7 days of consistent study streak !</p>
              </div>
            </div>
            <GhostButton iconRight="arrowRight" onClick={() => onNavigate('attainment')} className="btn-full">VIEW ALL</GhostButton>
          </Bevel>

          <button
            type="button"
            className="bevel dash-session-card"
            onClick={() => { notify('Focus session started. 45 minutes on the clock.', 'green'); onNavigate('quests'); }}
          >
            <span className="session-card-icon"><Icon name="timer" size={22} /></span>
            <span><small>FOCUS MODE</small><b>START A 45-MIN SESSION</b></span>
            <Icon name="arrowRight" size={18} />
          </button>
        </div>
      </div>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*  STATS PANEL                                                               */
/* -------------------------------------------------------------------------- */

function StatRow({ stat, index }) {
  const value = useCountUp(stat.value, 1200, 160 + index * 120);
  return (
    <Bevel className={`stat-row tone-${stat.tone}`} style={{ '--i': index }}>
      <div className="stat-row-icon"><Icon name={stat.icon} size={28} /></div>
      <div className="stat-row-main">
        <div className="stat-row-head">
          <div>
            <h3>{stat.label}</h3>
            <span>({stat.short})</span>
          </div>
          <div className="stat-row-value">{value}<small>/ 100</small></div>
        </div>
        <p>{stat.blurb}</p>
        <div className="stat-bar-row">
          <span>0</span>
          <div className="stat-bar-wrap">
            <Meter value={stat.value} height={12} tone={stat.tone} delay={index * 120} />
            <div className="stat-bar-scale">{[50, 100].map((n) => <i key={n}>{n}</i>)}</div>
          </div>
          <span>100</span>
        </div>
      </div>
      <Ring value={stat.value} size={88} stroke={7} tone={stat.tone}>
        <Icon name={stat.icon} size={26} />
      </Ring>
    </Bevel>
  );
}

export function StatsScreen({ onNavigate, notify }) {
  const total = DASHBOARD_STATS.reduce((sum, s) => sum + s.value, 0);
  const totalCount = useCountUp(total, 1300);
  return (
    <>
      <ScreenHeader
        eyebrow="OVERVIEW---"
        title="STATS PANEL"
        right={(
          <div className="head-stat">
            <span className="head-stat-icon"><Icon name="activity" size={24} /></span>
            <div><small>TOTAL POWER</small><b>{totalCount}<span> / 300</span></b></div>
          </div>
        )}
      />
      <div className="stats-list">
        {DASHBOARD_STATS.map((stat, i) => <StatRow stat={stat} index={i} key={stat.id} />)}
      </div>
      <div className="tips-grid">
        {FOCUS_TIPS.map((tip) => (
          <Bevel className="tip-card" key={tip.title}>
            <span className="tip-icon"><Icon name={tip.icon} size={20} /></span>
            <div><strong>{tip.title}</strong><p>{tip.text}</p></div>
          </Bevel>
        ))}
      </div>
      <div className="page-actions">
        <GhostButton icon="target" onClick={() => onNavigate('subjects')}>VIEW SUBJECT MASTERY</GhostButton>
        <PrimaryButton iconRight="arrowRight" onClick={() => { notify('Training plan updated: 2 focus blocks added for tomorrow.', 'cyan'); onNavigate('quests'); }}>START TODAY&apos;S TRAINING</PrimaryButton>
      </div>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*  SUBJECTS                                                                  */
/* -------------------------------------------------------------------------- */

export function SubjectsScreen({ onNavigate, notify }) {
  const [selected, setSelected] = useState('mathematics');
  const active = SUBJECTS.find((s) => s.id === selected);
  const choose = (s) => {
    setSelected(s.id);
    notify(`${s.name} is now your focus subject.`, s.tone === 'red' ? 'amber' : s.tone);
  };
  return (
    <>
      <ScreenHeader
        eyebrow="KNOWLEDGE TREE"
        title="SUBJECT SKILLS"
      />
      <div className="subject-grid">
        {SUBJECTS.map((s, i) => {
          const pct = Math.round((s.xp / s.xpMax) * 100);
          return (
            <button
              type="button"
              key={s.id}
              className={`bevel subject-card tone-${s.tone} ${selected === s.id ? 'selected' : ''}`}
              onClick={() => choose(s)}
              aria-pressed={selected === s.id}
              style={{ '--i': i }}
            >
              <div className="subject-top">
                <span className="subject-icon"><Icon name={s.icon} size={30} /></span>
                <h3>{s.name}</h3>
              </div>
              <div className="subject-mastery-row">
                <span>LEVEL {s.level}</span>
                <b>{s.xp.toLocaleString()} / {s.xpMax.toLocaleString()} XP</b>
              </div>
              <Meter value={pct} height={9} tone={s.tone} delay={i * 80} />
              <span className="card-scan" aria-hidden="true" />
            </button>
          );
        })}
      </div>

      <Bevel className={`focus-strip tone-${active.tone}`}>
        <div className="focus-strip-main">
          <span className="focus-strip-icon"><Icon name={active.icon} size={28} /></span>
          <div>
            <span className="eyebrow">FOCUS SUBJECT // {active.name}</span>
            <h3>LEVEL {active.level} • {active.xp.toLocaleString()} / {active.xpMax.toLocaleString()} XP</h3>
            <p>Next level: earn <b>{(active.xpMax - active.xp).toLocaleString()} XP</b> more in {active.name.charAt(0) + active.name.slice(1).toLowerCase()} to reach Level {active.level + 1}.</p>
          </div>
        </div>
        <div className="focus-strip-side">
          <Ring value={Math.round((active.xp / active.xpMax) * 100)} size={78} stroke={6} tone={active.tone}><span className="ring-mini-text">{Math.round((active.xp / active.xpMax) * 100)}%</span></Ring>
          <div className="focus-strip-actions">
            <PrimaryButton icon="swords" onClick={() => onNavigate('quests')}>OPEN QUESTS</PrimaryButton>
            <GhostButton icon="inventory" onClick={() => onNavigate('inventory')}>VIEW NOTES</GhostButton>
          </div>
        </div>
        <span className="card-scan" aria-hidden="true" />
      </Bevel>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*  DAILY QUESTS                                                              */
/* -------------------------------------------------------------------------- */

export function QuestsScreen({ onNavigate, notify }) {
  const [done, setDone] = useState({ attend: true, submit: false, revise: false, practice: false });
  const cd = useCountdown(14 * 3600 + 32 * 60 + 45);
  const completeCount = QUESTS.filter((q) => done[q.id]).length;
  const allDone = completeCount === QUESTS.length;
  const earned = QUESTS.reduce((sum, q) => sum + (done[q.id] ? q.reward : 0), 0);
  const totalReward = QUESTS.reduce((sum, q) => sum + q.reward, 0);

  const toggle = (q) => {
    const next = { ...done, [q.id]: !done[q.id] };
    setDone(next);
    const nextAll = QUESTS.every((item) => next[item.id]);
    if (nextAll) notify(`All daily quests complete! +${QUEST_BONUS} bonus XP claimed.`, 'green');
    else if (next[q.id]) notify(`${q.title} completed. +${q.reward} XP`, 'cyan');
    else notify(`${q.title} reopened. -${q.reward} XP`, 'amber');
  };

  return (
    <>
      <ScreenHeader
        eyebrow="TODAY'S QUESTS"
        title="DAILY QUESTS"
        subtitle="COMPLETE YOUR DAILY QUEST TO EARN XP AND REWARDS."
      />
      <Bevel className="quest-progress-panel">
        <div className="panel-heading">
          <div><span className="eyebrow">TODAY&apos;S PROGRESS</span><h3>{completeCount} OF {QUESTS.length} QUESTS COMPLETE</h3></div>
          <span className={`chip ${allDone ? 'chip-green' : 'chip-cyan'}`}><i className={`dot ${allDone ? 'dot-green' : 'dot-cyan'} pulse`} /> {allDone ? 'DAILY CLEAR' : 'IN PROGRESS'}</span>
        </div>
        <Meter value={(completeCount / QUESTS.length) * 100} height={9} tone={allDone ? 'green' : 'cyan'} />
      </Bevel>

      <div className="quest-list">
        {QUESTS.map((q, i) => {
          const checked = !!done[q.id];
          return (
            <button
              type="button"
              key={q.id}
              className={`bevel quest-row ${checked ? 'done' : ''}`}
              onClick={() => toggle(q)}
              aria-pressed={checked}
              style={{ '--i': i }}
            >
              <span className={`quest-check ${checked ? 'checked' : ''}`}>{checked && <Icon name="check" size={18} strokeWidth={3} />}</span>
              <span className="quest-row-icon"><Icon name={q.icon} size={25} /></span>
              <span className="quest-row-copy">
                <strong>{q.title}</strong>
                <small>{q.desc}</small>
              </span>
              <span className="quest-xp"><Icon name="zap" size={14} /> +{q.reward} XP</span>
              <span className={`quest-status ${checked ? 'complete' : q.id === 'submit' ? 'progress' : 'pending'}`}>
                <i className="dot" /> {checked ? 'COMPLETED' : q.id === 'submit' ? 'IN PROGRESS' : 'PENDING'}
              </span>
              <Icon name="chevronRight" size={18} className="row-chevron" />
            </button>
          );
        })}
      </div>

      <Bevel className={`quest-console tone-${allDone ? 'green' : 'cyan'}`}>
        <div className="console-block">
          <span className="console-icon"><Icon name="zap" size={22} /></span>
          <div><small>DAILY QUEST XP</small><b>{earned} <span>/ {totalReward} XP</span></b></div>
        </div>
        <i className="console-divider" />
        <div className="console-block">
          <span className="console-icon"><Icon name="clock" size={22} /></span>
          <div><small>RESET IN</small><b className="timer-digits">{cd.pad(cd.h)} : {cd.pad(cd.m)} : {cd.pad(cd.s)}</b></div>
        </div>
        <i className="console-divider" />
        <div className="console-block">
          <span className="console-icon"><Icon name={allDone ? 'check' : 'sparkles'} size={22} /></span>
          <div><small>COMPLETE ALL QUESTS</small><b className={allDone ? 'green-text' : ''}>+{QUEST_BONUS} XP <span>{allDone ? 'CLAIMED' : 'BONUS REWARD'}</span></b></div>
        </div>
        <PrimaryButton icon="subjects" onClick={() => onNavigate('subjects')}>PRACTICE A SUBJECT</PrimaryButton>
      </Bevel>

      <div className="page-footnote inside">
        <span><i className="dot dot-cyan" /> QUESTS RESET EVERY DAY AT MIDNIGHT</span>
        <span>WEEKLY MISSIONS: <button type="button" className="link-btn" onClick={() => onNavigate('missions')}>VIEW 4 ACTIVE MISSIONS →</button></span>
      </div>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*  WEEKLY MISSIONS                                                           */
/* -------------------------------------------------------------------------- */

export function MissionsScreen({ onNavigate, notify }) {
  const [pinned, setPinned] = useState('attend-all');
  const totalCurrent = MISSIONS.reduce((s, m) => s + m.current, 0);
  const totalTarget = MISSIONS.reduce((s, m) => s + m.target, 0);
  const pin = (m) => {
    setPinned(m.id);
    notify(`${m.title} pinned to your mission log.`, m.tone);
  };
  return (
    <>
      <ScreenHeader
        eyebrow="WEEKLY GOALS"
        title="WEEKLY MISSIONS"
        right={(
          <div className="head-stat tone-purple">
            <span className="head-stat-icon"><Icon name="trophy" size={24} /></span>
            <div><small>WEEKLY REWARD</small><b>+{MISSIONS.reduce((s, m) => s + m.xp, 0).toLocaleString()} <span>XP</span></b></div>
          </div>
        )}
      />
      <Bevel className="mission-summary">
        <div className="mission-summary-copy">
          <span className="eyebrow">WEEKLY PROGRESS</span>
          <h3>{totalCurrent} <span>/ {totalTarget} TASKS COMPLETE</span></h3>
        </div>
        <div className="mission-summary-bar">
          <Meter value={(totalCurrent / totalTarget) * 100} height={10} tone="purple" />
        </div>
        <span className="chip chip-purple"><i className="dot dot-purple pulse" /> RESETS SUNDAY 11:59 PM</span>
      </Bevel>

      <div className="mission-list">
        {MISSIONS.map((m, i) => {
          const pct = Math.round((m.current / m.target) * 100);
          const isPinned = pinned === m.id;
          return (
            <Bevel className={`mission-row tone-${m.tone} ${isPinned ? 'pinned' : ''}`} key={m.id} style={{ '--i': i }}>
              <span className="mission-icon"><Icon name={m.icon} size={27} /></span>
              <div className="mission-main">
                <div className="mission-title-row">
                  <h3>{m.title}</h3>
                  {isPinned && <span className="chip chip-cyan pin-chip"><Icon name="target" size={12} /> TRACKING</span>}
                </div>
                <p>{m.desc}</p>
                <div className="mission-bar-row">
                  <Meter value={pct} height={8} tone={m.tone} delay={i * 100} />
                  <span className="mission-ratio"><b>{m.current}</b> / {m.target} <em>{m.unit}</em></span>
                </div>
              </div>
              <div className="mission-days"><small>DEAD LINE</small><b>{m.deadline}</b><span>{m.daysLeft} DAYS LEFT</span></div>
              <div className="mission-xp"><Icon name="zap" size={15} /><b>+{m.xp} XP</b><small>REWARD</small></div>
              <button type="button" className="mission-track" onClick={() => pin(m)} aria-label={`Track ${m.title}`}>
                <Icon name={isPinned ? 'check' : 'target'} size={18} />
              </button>
            </Bevel>
          );
        })}
      </div>

      <Bevel className="mission-foot-banner">
        <div><span className="eyebrow">MISSION CRATE</span><h3>FINISH ALL 4 MISSIONS THIS WEEK TO OPEN THE LEGENDARY CRATE</h3></div>
        <div className="mission-foot-actions">
          <GhostButton icon="exams" onClick={() => onNavigate('exams')}>VIEW EXAMS</GhostButton>
          <PrimaryButton icon="quests" onClick={() => onNavigate('quests')}>OPEN DAILY QUESTS</PrimaryButton>
        </div>
      </Bevel>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*  EXAM SCREEN                                                               */
/* -------------------------------------------------------------------------- */

export function ExamScreen({ onNavigate, notify }) {
  const [modal, setModal] = useState(false);
  const cd = useCountdown(3 * 86400 + 12 * 3600 + 45 * 60 + 18);

  const startPrep = () => {
    setModal(false);
    notify('Battle plan saved. Quest “Complete Maths Assignment” added to your route.', 'red');
    onNavigate('quests');
  };

  return (
    <>
      <ScreenHeader
        eyebrow="BOSS ARENA // MID SEM"
        title="EXAM SCREEN"
        subtitle="A boss challenge has appeared. Raise your recommended power before the gate opens."
        right={<span className="chip chip-red head-chip"><Icon name="alert" size={15} /> <i className="dot dot-red pulse" /> EXAM DETECTED</span>}
      />

      <div className="exam-grid">
        <Bevel className="exam-intel">
          <div className="panel-heading">
            <div><span className="eyebrow">PREP CHECK</span><h3>RECOMMENDED POWER</h3></div>
            <span className="intel-icon"><Icon name="shield" size={24} /></span>
          </div>
          <p className="intel-sub">Reach these stats to enter the arena with a clear advantage.</p>
          {[
            { label: 'INTELLIGENCE', need: '80+', have: 82, icon: 'brain', tone: 'cyan' },
            { label: 'CONSISTENCY', need: '75+', have: 76, icon: 'target', tone: 'green' },
            { label: 'DISCIPLINE', need: '70+', have: 91, icon: 'shield', tone: 'yellow' },
          ].map((row) => (
            <div className={`intel-row tone-${row.tone}`} key={row.label}>
              <div className="intel-row-top">
                <span><Icon name={row.icon} size={17} /> {row.label}</span>
                <b>{row.have}<small> / NEED {row.need}</small></b>
              </div>
              <Meter value={(row.have / 100) * 100} height={7} tone={row.tone} />
            </div>
          ))}
          <div className="intel-warning">
            <Icon name="alert" size={17} />
            <span>All stats meet the recommended power. Revise <b>Quadratic Equations</b> and keep every stat above its line before the gate opens.</span>
          </div>
          <div className="intel-tip">
            <span className="eyebrow">BOSS WEAKNESS</span>
            <p><Icon name="sigma" size={16} /> Algebra • Word Problems • Trigonometry</p>
          </div>
        </Bevel>

        <Bevel className="boss-card tone-red">
          <div className="boss-card-top">
            <span className="boss-kicker"><Icon name="alert" size={16} /> MID SEM // EXAM DETECTED</span>
            <span className="boss-live"><i className="dot dot-red pulse" /> LIVE EVENT</span>
          </div>
          <h2>A BOSS CHALLENGE HAS APPEARED</h2>
          <div className="boss-stage">
            <span className="boss-ring r1" /><span className="boss-ring r2" /><span className="boss-ring r3" />
            <div className="boss-portrait">
              <Icon name="skull" size={82} strokeWidth={1.35} />
            </div>
            <span className="boss-portrait-tag">MID SEM<br /><b>MATHEMATICS</b></span>
          </div>
          <div className="boss-difficulty">
            <span>DIFFICULTY: <b>LEGENDARY</b></span>
            <span className="boss-stars" aria-label="Difficulty 5 out of 5">{[0, 1, 2, 3, 4].map((n) => <Icon key={n} name="star" size={16} />)}</span>
          </div>
          <div className="boss-timer-label">BATTLE STARTS IN</div>
          <div className="boss-timer">
            {[[cd.pad(cd.d), 'DAYS'], [cd.pad(cd.h), 'HRS'], [cd.pad(cd.m), 'MIN'], [cd.pad(cd.s), 'SEC']].map(([val, unit], i) => (
              <span className="timer-unit" key={unit}>
                <b>{val}</b><small>{unit}</small>{i < 3 && <i>:</i>}
              </span>
            ))}
          </div>
          <PrimaryButton tone="red" icon="swords" iconRight="arrowRight" className="boss-cta" onClick={() => setModal(true)}>
            PREPARE FOR BATTLE
          </PrimaryButton>
          <p className="boss-foot-note"><Icon name="shield" size={13} /> DEFEAT THE BOSS TO CLAIM REWARDS • 500 XP + BADGE</p>
        </Bevel>

        <Bevel className="boss-info">
          <div className="panel-heading">
            <div><span className="eyebrow">MISSION BRIEF</span><h3>BOSS INFO</h3></div>
            <span className="intel-icon red"><Icon name="exams" size={24} /></span>
          </div>
          <dl className="boss-facts">
            {[
              ['BOSS', 'MID SEM EXAM'],
              ['SUBJECT', 'MATHEMATICS'],
              ['DATE', 'MON • 09:00 AM'],
              ['DURATION', '3 HOURS'],
              ['TOTAL MARKS', '50 MARKS'],
              ['ROOM', 'HALL B-12'],
            ].map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
          <div className="boss-reward">
            <span className="eyebrow">VICTORY REWARDS</span>
            <div className="reward-row"><span><Icon name="zap" size={16} /> +500 XP</span><span><Icon name="award" size={16} /> TOP GRADER BADGE</span></div>
          </div>
          <button type="button" className="quick-row" onClick={() => onNavigate('subjects')}>
            <span><Icon name="subjects" size={17} /> REVIEW SUBJECT SKILLS</span><Icon name="chevronRight" size={16} />
          </button>
        </Bevel>
      </div>

      <div className="page-footnote inside">
        <span><i className="dot dot-red pulse" /> BOSS GATE OPENS IN {cd.d}D {cd.h}H {cd.m}M</span>
        <span>NO EXTRA TIME WILL BE GIVEN AFTER THE TIMER ENDS</span>
      </div>

      {modal && (
        <div className="modal-backdrop" role="presentation" onClick={() => setModal(false)}>
          <div className="bevel modal-card tone-red" role="dialog" aria-modal="true" aria-labelledby="battle-plan-title" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setModal(false)} aria-label="Close battle plan"><Icon name="x" size={18} /></button>
            <span className="modal-icon"><Icon name="swords" size={30} /></span>
            <span className="eyebrow red">BOSS PREP // BATTLE PLAN</span>
            <h2 id="battle-plan-title">BATTLE PLAN READY</h2>
            <p>Your route to the boss is set. Finish the Maths assignment and revise two chapters before the gate opens.</p>
            <div className="modal-steps">
              <div><span>01</span><b>Complete Maths Assignment</b><small>+70 XP • due in 2 days</small></div>
              <div><span>02</span><b>Revise Quadratic Equations</b><small>Chapter 04 • 45 min focus block</small></div>
              <div><span>03</span><b>Take a practice set</b><small>20 questions • target 80%+</small></div>
            </div>
            <div className="modal-actions">
              <PrimaryButton tone="red" icon="swords" onClick={startPrep}>START PREP NOW</PrimaryButton>
              <GhostButton onClick={() => setModal(false)}>NOT YET</GhostButton>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*  ATTAINMENT                                                                */
/* -------------------------------------------------------------------------- */

export function AttainmentScreen({ notify }) {
  const [selected, setSelected] = useState('consistent');
  const active = BADGES.find((b) => b.id === selected);
  const totalXp = BADGES.reduce((sum, b) => sum + b.xp, 0);
  const pick = (b) => {
    setSelected(b.id);
    notify(`${b.title} badge selected. +${b.xp} XP earned.`, b.tone === 'orange' ? 'amber' : b.tone);
  };
  return (
    <>
      <ScreenHeader
        eyebrow="HALL OF ACHIEVEMENTS"
        title="ATTAINMENT"
        right={(
          <div className="head-stat tone-amber">
            <span className="head-stat-icon"><Icon name="award" size={24} /></span>
            <div><small>BADGES UNLOCKED</small><b>8 <span>/ 12</span></b></div>
          </div>
        )}
      />
      <div className="attain-summary">
        <div className="attain-summary-bar">
          <div className="attain-summary-head"><span className="eyebrow">SEASON PROGRESS</span><span><b>8</b> OF 12 BADGES • <b>{totalXp.toLocaleString()} XP</b> FROM BADGES</span></div>
          <Meter value={66.6} height={9} tone="amber" />
        </div>
        <div className="attain-next">
          <span className="eyebrow">NEXT BADGE</span>
          <b>FOCUS MASTER</b>
          <small>Finish 5 focus sessions in one week. <u>3 / 5 done</u></small>
        </div>
      </div>

      <div className="badge-grid">
        {BADGES.map((b, i) => (
          <button
            type="button"
            key={b.id}
            className={`bevel badge-card tone-${b.tone} ${selected === b.id ? 'selected' : ''}`}
            onClick={() => pick(b)}
            aria-pressed={selected === b.id}
            style={{ '--i': i }}
          >
            <span className="badge-hex"><Icon name={b.icon} size={28} /></span>
            <h3>{b.title}</h3>
            <p>{b.desc}</p>
            <div className="badge-foot">
              <span className="badge-xp"><Icon name="zap" size={13} /> +{b.xp} XP</span>
            </div>
            <span className="card-scan" aria-hidden="true" />
          </button>
        ))}
      </div>

      <Bevel className={`badge-detail tone-${active.tone}`}>
        <span className="badge-detail-icon"><Icon name={active.icon} size={36} /></span>
        <div className="badge-detail-copy">
          <span className="eyebrow">BADGE DETAIL // UNLOCKED</span>
          <h3>{active.title}</h3>
          <p>{active.desc} <b>+{active.xp} XP</b> has been added to your season total.</p>
        </div>
        <div className="badge-detail-actions">
          <span className="badge-detail-date">EARNED<br /><b>THIS WEEK</b></span>
          <GhostButton icon="sparkles" onClick={() => notify(`${active.title} added to your showcase.`, 'amber')}>FEATURE ON PROFILE</GhostButton>
        </div>
        <span className="card-scan" aria-hidden="true" />
      </Bevel>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*  INVENTORY                                                                 */
/* -------------------------------------------------------------------------- */

export function InventoryScreen({ notify }) {
  const [selected, setSelected] = useState(NOTES[0]);
  const [pinned, setPinned] = useState(false);
  const pick = (item) => {
    setSelected(item);
    setPinned(item.id === selected.id ? pinned : false);
  };
  const section = (label, sub, items, itemTone) => (
    <div className="inventory-section">
      <SectionLabel right={<span>{items.length} ITEMS</span>}>{label} <small>// {sub}</small></SectionLabel>
      <div className="inventory-grid">
        {items.map((item, i) => (
          <button
            type="button"
            key={item.id}
            className={`bevel item-card tone-${item.tone} ${selected.id === item.id ? 'selected' : ''}`}
            onClick={() => pick(item)}
            aria-pressed={selected.id === item.id}
            style={{ '--i': i }}
          >
            <span className="item-tag">{item.icon === 'pdf' ? 'PDF' : 'NOTE'}</span>
            <span className="item-icon"><Icon name={item.icon} size={30} /></span>
            <strong>{item.title}</strong>
            <span className="item-state">{selected.id === item.id ? 'SELECTED' : 'VIEW ITEM'}</span>
            <span className="card-scan" aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <ScreenHeader
        eyebrow="STUDY PACK // COLLECTED RESOURCES"
        title="INVENTORY"
        subtitle="Notes and resources collected on your journey. Equip them before your next quest."
        right={<span className="chip chip-cyan head-chip"><Icon name="inventory" size={15} /> 8 ITEMS • 2 SETS</span>}
      />
      <div className="inventory-layout">
        <div className="inventory-main">
          {section('NOTES', 'QUICK REVISION', NOTES)}
          {section('PDF', 'PRACTICE & ASSIGNMENTS', PDFS)}
        </div>
        <Bevel className={`inventory-detail tone-${selected.tone}`}>
          <span className="eyebrow">ITEM SELECTED</span>
          <div className="inventory-detail-icon"><Icon name={selected.icon} size={54} /></div>
          <h3>{selected.title}</h3>
          <p className="inventory-detail-meta">{selected.meta} • {selected.icon === 'pdf' ? 'PRACTICE FILE' : 'REVISION NOTE'}</p>
          <p className="inventory-detail-desc">
            {selected.icon === 'pdf'
              ? 'A practice file from your course pack. Open it to train the matching subject skill before the exam.'
              : 'A compact revision note from your course pack. Skim it before class or during a focus block.'}
          </p>
          <div className="inventory-detail-stats">
            <div><small>SUBJECT</small><b>{selected.icon === 'pdf' ? 'MATHEMATICS' : 'ALL SUBJECTS'}</b></div>
            <div><small>RARITY</small><b>{selected.icon === 'pdf' ? 'RARE' : 'UNCOMMON'}</b></div>
          </div>
          <div className="inventory-detail-actions">
            <PrimaryButton icon="eye" onClick={() => notify(`Opening “${selected.title}” in the demo viewer.`, selected.tone === 'red' ? 'red' : selected.tone)}>OPEN RESOURCE</PrimaryButton>
            <GhostButton icon={pinned ? 'check' : 'star'} onClick={() => { setPinned((p) => !p); notify(pinned ? 'Item removed from quick access.' : 'Item pinned to quick access.', 'cyan'); }}>
              {pinned ? 'PINNED' : 'PIN TO QUICK ACCESS'}
            </GhostButton>
          </div>
          <div className="inventory-tip"><Icon name="sparkles" size={15} /> Tip: pair a note with a practice PDF for +10% revision XP.</div>
        </Bevel>
      </div>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*  SETTINGS                                                                  */
/* -------------------------------------------------------------------------- */

const PREF_ROWS = [
  { id: 'push', title: 'Push Notification', desc: 'Get important alerts and updates', icon: 'bell' },
  { id: 'daily', title: 'Daily Reminder', desc: 'Get reminded about classes and tasks', icon: 'calendar' },
  { id: 'task', title: 'Task Reminder', desc: 'Receive reminder for pending tasks', icon: 'clipboard' },
  { id: 'dnd', title: 'Do Not Disturb', desc: 'Silence all notification', icon: 'moon' },
  { id: 'showProfile', title: 'Show profile to others', desc: 'allow other player to view your profile', icon: 'eye' },
];

export function SettingsScreen({ onLogin, onSession, notify }) {
  const [prefs, setPrefs] = useState({ push: true, daily: true, task: false, dnd: false, showProfile: true });
  const [twoFactor, setTwoFactor] = useState(true);
  const [theme, setTheme] = useState('dark');

  const changePref = (row, value) => {
    setPrefs((p) => ({ ...p, [row.id]: value }));
    notify(`${row.title} ${value ? 'enabled' : 'disabled'}.`, value ? 'green' : 'amber');
  };

  return (
    <>
      <ScreenHeader
        eyebrow="PLAYER CONTROL // SYSTEM PREFERENCES"
        title="SETTINGS"
        subtitle="Tune your alerts, appearance and account security."
        right={<span className="chip chip-green head-chip"><i className="dot dot-green pulse" /> AUTO-SAVE ON</span>}
      />
      <div className="settings-grid">
        <div className="settings-col">
          <Bevel className="settings-panel">
            <div className="panel-heading">
              <div><span className="eyebrow">NOTIFICATIONS</span><h3>PREFERENCES</h3></div>
              <span className="panel-small">5 OPTIONS</span>
            </div>
            <div className="setting-rows">
              {PREF_ROWS.map((row) => (
                <div className="setting-row" key={row.id}>
                  <span className={`setting-icon ${prefs[row.id] ? 'on' : ''}`}><Icon name={row.icon} size={19} /></span>
                  <div className="setting-copy"><b>{row.title}</b><small>{row.desc}</small></div>
                  <Toggle checked={prefs[row.id]} onChange={(v) => changePref(row, v)} label={row.title} />
                </div>
              ))}
            </div>
          </Bevel>

          <Bevel className="settings-panel">
            <div className="panel-heading">
              <div><span className="eyebrow">PRIVACY</span><h3>ACCOUNT &amp; SECURITY</h3></div>
              <span className="setting-icon small"><Icon name="shield" size={19} /></span>
            </div>
            <div className="setting-rows">
              <button type="button" className="setting-row setting-row-btn" onClick={() => notify('Password reset link sent to meguru@student.edu.', 'cyan')}>
                <span className="setting-icon"><Icon name="lock" size={19} /></span>
                <div className="setting-copy"><b>Change Password</b><small>Update your account password.</small></div>
                <Icon name="chevronRight" size={18} className="row-chevron" />
              </button>
              <div className="setting-row">
                <span className="setting-icon on"><Icon name="shield" size={19} /></span>
                <div className="setting-copy"><b>Two-Factor Authentication</b><small>Add an extra layer of security</small></div>
                <Toggle checked={twoFactor} onChange={(v) => { setTwoFactor(v); notify(`Two-factor authentication ${v ? 'enabled' : 'disabled'}.`, v ? 'green' : 'amber'); }} label="Two-Factor Authentication" />
              </div>
              <button type="button" className="setting-row setting-row-btn" onClick={() => notify('Last login: today at 09:42 AM from Chrome on Windows.', 'cyan')}>
                <span className="setting-icon"><Icon name="history" size={19} /></span>
                <div className="setting-copy"><b>Login Activity</b><small>View your recent login activities</small></div>
                <Icon name="chevronRight" size={18} className="row-chevron" />
              </button>
            </div>
          </Bevel>
        </div>

        <div className="settings-col">
          <Bevel className="settings-panel">
            <div className="panel-heading">
              <div><span className="eyebrow">INTERFACE</span><h3>APPEARANCE</h3></div>
              <span className="setting-icon small"><Icon name="palette" size={19} /></span>
            </div>
            <p className="settings-desc">Customize your interface theme. Pick the look that keeps you focused.</p>
            <div className="theme-cards">
              <button
                type="button"
                className={`bevel theme-card light ${theme === 'light' ? 'selected' : ''}`}
                onClick={() => { notify('Light mode unlocks at Level 30. Dark mode stays active for now.', 'amber'); }}
                aria-pressed={theme === 'light'}
              >
                <span className="theme-preview"><span className="theme-sun"><Icon name="sun" size={30} /></span><i /><i /><i /></span>
                <strong>Light mode</strong>
                <small>Clean and bright UI</small>
                <span className="theme-radio"><i /></span>
                <em>LV. 30</em>
              </button>
              <button
                type="button"
                className={`bevel theme-card dark ${theme === 'dark' ? 'selected' : ''}`}
                onClick={() => { setTheme('dark'); notify('Dark mode active.', 'cyan'); }}
                aria-pressed={theme === 'dark'}
              >
                <span className="theme-preview"><span className="theme-moon"><Icon name="moon" size={30} /></span><i /><i /><i /></span>
                <strong>Dark mode</strong>
                <small>Easy on the eyes</small>
                <span className="theme-radio"><i /></span>
                <em>ACTIVE</em>
              </button>
            </div>
            <div className="theme-note"><Icon name="sparkles" size={15} /> Your choice is saved automatically to your player profile.</div>
          </Bevel>

          <Bevel className="settings-saved">
            <span className="settings-saved-icon"><Icon name="check" size={26} /></span>
            <div><h3>Your settings are saved automatically.</h3><p>No “save” button needed. Changes apply to this device right away.</p></div>
            <div className="settings-account-actions">
              <GhostButton icon="user" onClick={onLogin}>SWITCH ACCOUNT</GhostButton>
              <GhostButton icon="power" onClick={onSession} className="btn-danger">LOG OUT</GhostButton>
            </div>
          </Bevel>

          <div className="settings-session-cta">
            <button type="button" className="quick-row" onClick={onSession}>
              <span><Icon name="timer" size={17} /> END SESSION &amp; SAVE PROGRESS</span><Icon name="chevronRight" size={16} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*  NOTIFICATIONS                                                             */
/* -------------------------------------------------------------------------- */

export function NotificationsScreen({ onNavigate, notify }) {
  const [filter, setFilter] = useState('ALL');
  const [read, setRead] = useState([]);
  const [enabled, setEnabled] = useState(false);
  const tabs = [
    { id: 'ALL', count: NOTIFICATIONS.length },
    { id: 'ALERTS', count: NOTIFICATIONS.filter((n) => n.type === 'ALERTS').length },
    { id: 'REMINDERS', count: NOTIFICATIONS.filter((n) => n.type === 'REMINDERS').length },
    { id: 'UPDATES', count: 0 },
  ];
  const list = NOTIFICATIONS.filter((n) => filter === 'ALL' || n.type === filter);
  const unread = NOTIFICATIONS.filter((n) => !read.includes(n.id)).length;

  const openNotification = (n) => {
    if (!read.includes(n.id)) setRead((r) => [...r, n.id]);
    onNavigate(n.target);
  };

  return (
    <>
      <ScreenHeader
        eyebrow="INBOX"
        title="NOTIFICATIONS"
        subtitle="Stay updated with important alerts and reminders."
        right={(
          <div className="notif-head-actions">
            <span className="chip chip-cyan"><i className="dot dot-cyan pulse" /> {unread} UNREAD</span>
            <GhostButton icon="check" onClick={() => { setRead(NOTIFICATIONS.map((n) => n.id)); notify('All notifications marked as read.', 'cyan'); }}>MARK ALL READ</GhostButton>
          </div>
        )}
      />

      <div className="notif-tabs" role="tablist" aria-label="Notification filters">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={filter === t.id}
            className={`notif-tab ${filter === t.id ? 'active' : ''} tab-${t.id.toLowerCase()}`}
            onClick={() => setFilter(t.id)}
          >
            {t.id} <span>{t.count}</span>
          </button>
        ))}
      </div>

      {list.length === 0 ? (
        <Bevel className="notif-empty">
          <EmptyState icon="bell" title="NO UPDATES YET" text="You are all caught up. New alerts and reminders will appear here." />
        </Bevel>
      ) : (
        <div className="notif-list">
          {list.map((n, i) => {
            const isRead = read.includes(n.id);
            return (
              <Bevel className={`notif-card tone-${n.tone} ${isRead ? 'is-read' : ''}`} key={n.id} style={{ '--i': i }}>
                <span className="notif-icon"><Icon name={n.icon} size={28} /></span>
                <div className="notif-copy">
                  <div className="notif-title-row">
                    <h3>{n.title}</h3>
                    <span className="notif-time"><Icon name="clock" size={13} /> {n.time}</span>
                  </div>
                  <p>{n.text}</p>
                  <div className="notif-actions">
                    <button type="button" className="notif-action-btn" onClick={() => openNotification(n)}>
                      {n.action} <Icon name="arrowUpRight" size={14} />
                    </button>
                    <span className="notif-read-state">{isRead ? 'READ' : 'UNREAD'}</span>
                  </div>
                </div>
                <button type="button" className="notif-go" onClick={() => openNotification(n)} aria-label={`Open ${n.title}`}>
                  <Icon name="chevronRight" size={20} />
                </button>
                {!isRead && <span className="notif-unread-dot" aria-hidden="true" />}
              </Bevel>
            );
          })}
        </div>
      )}

      <Bevel className="notif-enable">
        <div className="notif-enable-copy">
          <span className="notif-enable-icon"><Icon name="bell" size={21} /></span>
          <div>
            <b>{enabled ? 'NOTIFICATIONS ENABLED' : 'ENABLE PUSH NOTIFICATIONS'}</b>
            <small>Enable push notifications to never miss important updates.</small>
          </div>
        </div>
        <PrimaryButton icon={enabled ? 'check' : 'bell'} onClick={() => { setEnabled((v) => !v); notify(enabled ? 'Push notifications turned off.' : 'Push notifications enabled on this device.', enabled ? 'amber' : 'green'); }}>
          {enabled ? 'DISABLE NOTIFICATIONS' : 'ENABLE NOTIFICATIONS'}
        </PrimaryButton>
      </Bevel>
    </>
  );
}
