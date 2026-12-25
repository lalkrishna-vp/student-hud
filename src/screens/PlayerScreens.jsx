import { useState } from 'react';
import {
  AuthTopBar, Bevel, Brand, Emblem, GhostButton, HudCorners, Icon, Meter, PrimaryButton,
  ProfileChip, Ring, useCountUp,
} from '../components/ui.jsx';
import { ATTENDANCE_CLASSES, ATTENDANCE_DAYS, ATTENDANCE_HISTORY, PLAYER, PLAYER_STATS } from '../data.js';

/* -------------------------------------------------------------------------- */
/*  PLAYER PROFILE                                                            */
/* -------------------------------------------------------------------------- */

export function ProfileScreen({ onBack, onNavigate }) {
  const xp = useCountUp(PLAYER.xp, 1200);
  const level = useCountUp(PLAYER.level, 900);
  return (
    <div className="subpage profile-page">
      <HudCorners />
      <div className="subpage-inner">
        <AuthTopBar title="PLAYER PROFILE" onBack={onBack} />
        <div className="bevel profile-frame">
          <div className="profile-watermark" aria-hidden="true">PLAYER</div>
          <div className="profile-top">
            <div className="profile-avatar-zone">
              <span className="avatar-orbit o1" /><span className="avatar-orbit o2" />
              <div className="profile-avatar-ring">
                <img src={`${import.meta.env.BASE_URL}avatar.jpg`} alt="Meguru Bachira" />
              </div>
            </div>

            <div className="profile-details">
              <div className="profile-name-row">
                <div>
                  <h1 className="profile-name">{PLAYER.name}</h1>
                  <p className="profile-id">Player ID : <b>{PLAYER.id}</b></p>
                </div>
              </div>

              <div className="profile-cards">
                <Bevel className="mini-hud level-hud">
                  <span className="mini-label">LEVEL</span>
                  <div className="mini-value-row">
                    <b className="big-cyan">Lv. {level}</b>
                    <Icon name="zap" size={20} className="cyan" />
                  </div>
                  <Meter value={(PLAYER.xp / PLAYER.xpMax) * 100} height={8} tone="cyan" />
                  <small className="mini-foot">XP: <b>{xp.toLocaleString()}</b> / {PLAYER.xpMax.toLocaleString()}</small>
                </Bevel>

                <Bevel className="mini-hud rank-hud">
                  <span className="mini-label">RANK</span>
                  <div className="rank-emblem"><Icon name="shield" size={38} /></div>
                  <b className="rank-name">{PLAYER.rank}</b>
                  <small className="mini-foot">{PLAYER.topPercent}</small>
                </Bevel>

                <Bevel className="mini-hud title-hud">
                  <span className="mini-label">TITLE</span>
                  <div className="title-emblem"><Icon name="award" size={38} /></div>
                  <b className="title-name">{PLAYER.title}</b>
                </Bevel>
              </div>
            </div>
          </div>

          <div className="stat-divider"><i /><span>PLAYER STAT</span><i /></div>

          <div className="profile-stats">
            {PLAYER_STATS.map((stat, i) => (
              <div className={`profile-stat tone-${stat.tone}`} key={stat.id} style={{ '--i': i }}>
                <div className="profile-stat-top">
                  <Ring value={stat.value} size={88} stroke={7} tone={stat.tone}>
                    <Icon name={stat.icon} size={28} />
                  </Ring>
                  <div className="profile-stat-copy">
                    <b>{stat.label}</b>
                    <span className="stat-value">
                      {stat.value}{stat.suffix ? <small>{stat.suffix}</small> : <small>/{stat.max}</small>}
                    </span>
                    <Meter value={stat.value} height={4} tone="cyan" ticks={false} delay={i * 80} />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="profile-foot">
            <div className="profile-foot-actions">
              <GhostButton icon="calendar" onClick={() => onNavigate('attendance')}>VIEW ATTENDANCE</GhostButton>
              <PrimaryButton icon="chevronLeft" onClick={onBack}>BACK TO DASHBOARD</PrimaryButton>
            </div>
          </div>
        </div>
      </div>
      <div className="subpage-foot">
        <span className="auth-foot-left">
          <span>STATUS: CONNECTING...</span>
          <span className="status-squares" aria-hidden="true"><i /><i /><i /><i /><i /></span>
        </span>
        <span className="auth-foot-right"><span>SECURE LINK ESTABLISHED</span><Icon name="lock" size={13} /></span>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  ATTENDANCE                                                                */
/* -------------------------------------------------------------------------- */

export function AttendanceScreen({ onBack, onNavigate }) {
  const [selectedDay, setSelectedDay] = useState(null);
  const pct = useCountUp(PLAYER.attendance, 1400);
  const total = useCountUp(ATTENDANCE_CLASSES.total, 1100);
  const present = useCountUp(ATTENDANCE_CLASSES.attended, 1100);
  const absent = useCountUp(ATTENDANCE_CLASSES.missed, 900);

  const maxValue = 100;
  const chartW = 560;
  const chartH = 170;
  const barGap = 18;
  const barW = (chartW - barGap * (ATTENDANCE_HISTORY.length - 1)) / ATTENDANCE_HISTORY.length;

  return (
    <div className="subpage attendance-page">
      <HudCorners />
      <div className="subpage-inner">
        <header className="attendance-header">
          <Brand />
          <div className="attendance-header-right">
            <button type="button" className="btn btn-ghost btn-sm" onClick={onBack}>
              <Icon name="chevronLeft" size={15} /> <span>BACK TO DASHBOARD</span>
            </button>
            <ProfileChip onProfile={() => onNavigate('profile')} />
          </div>
        </header>

        <div className="attendance-grid">
          <Bevel className="stamina-panel">
            <div className="attendance-title-pill">
              <span className="attendance-title-icon"><Icon name="activity" size={24} /></span>
              <div><h2>ATTENDANCE</h2><span>STAMINA</span></div>
            </div>
            <div className="stamina-ring-zone">
              <span className="stamina-orbit s1" /><span className="stamina-orbit s2" /><span className="stamina-orbit s3" />
              <Ring value={PLAYER.attendance} size={306} stroke={12} tone="cyan" className="stamina-ring">
                <span className="stamina-value">{pct}<small>%</small></span>
                <span className="stamina-kicker">ATTENDANCE</span>
                <span className="stamina-sub">
                  <span className="stamina-chip"><Icon name="zap" size={14} /> STAMINA</span>
                </span>
              </Ring>
            </div>
            <div className="stamina-copy">
              <h2>KEEP IT UP, PLAYER !</h2>
              <p>CONSISTENCY IS YOUR GREATEST WEAPON.</p>
            </div>
            <div className="attendance-tip">
              <Icon name="settings" size={16} />
              <span><b>TIP :</b> MAINTAIN 90%+ ATTENDANCE TO UNLOCK MAX XP BONUS</span>
            </div>
            <div className="stamina-actions">
              <GhostButton icon="profile" onClick={() => onNavigate('profile')}>VIEW PROFILE</GhostButton>
              <PrimaryButton icon="dashboard" onClick={onBack}>BACK TO DASHBOARD</PrimaryButton>
            </div>
          </Bevel>

          <div className="attendance-right">
            <Bevel className="attendance-summary">
              <div className="summary-head">
                <span className="summary-icon"><Icon name="calendar" size={22} /></span>
                <h3>ATTENDANCE SUMMARY</h3>
              </div>
              <div className="summary-cells">
                <div className="summary-cell"><small>TOTAL CLASSES</small><b>{total}</b></div>
                <div className="summary-cell tone-green"><small>CLASSES ATTENDED</small><b>{present}</b></div>
                <div className="summary-cell tone-red"><small>CLASSES MISSED</small><b>{absent}</b></div>
              </div>
            </Bevel>

            <Bevel className="week-panel">
              <div className="panel-heading">
                <h3>THIS WEEK</h3>
              </div>
              <div className="week-days">
                {ATTENDANCE_DAYS.map((d) => (
                  <button
                    type="button"
                    key={d.day}
                    className={`week-day ${d.status} ${selectedDay === d.day ? 'selected' : ''}`}
                    onClick={() => setSelectedDay(selectedDay === d.day ? null : d.day)}
                    aria-pressed={selectedDay === d.day}
                  >
                    <span className="week-day-name">{d.day}</span>
                    <span className="week-day-mark">
                      {d.status === 'present' && <Icon name="check" size={20} />}
                      {d.status === 'absent' && <Icon name="x" size={20} />}
                      {d.status === 'today' && <i className="week-day-today" />}
                    </span>
                    <span className="week-day-state">
                      {d.status === 'present' ? 'PRESENT' : d.status === 'absent' ? 'ABSENT' : 'TODAY'}
                    </span>
                  </button>
                ))}
              </div>
              {selectedDay && (
                <p className="week-note">
                  <Icon name="sparkles" size={14} />
                  {selectedDay === 'SAT'
                    ? 'Saturday was marked absent. Attend the next class to protect your 90% bonus.'
                    : selectedDay === 'THU'
                      ? 'Thursday is in progress. Check in before the attendance window closes.'
                      : `${selectedDay} was logged as present. +1 attendance point secured.`}
                </p>
              )}
            </Bevel>

            <div className="attendance-lower">
              <Bevel className="history-panel">
                <div className="panel-heading">
                  <h3>ATTENDANCE HISTORY</h3>
                </div>
                <div className="history-chart">
                  <div className="history-y">
                    <span>100%</span><span>75%</span><span>50%</span><span>25%</span><span>0%</span>
                  </div>
                  <svg viewBox={`0 0 ${chartW} ${chartH + 26}`} className="history-svg" role="img" aria-label="Attendance history bar chart, weekly average 91 percent">
                    <defs>
                      <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#67e8f9" />
                        <stop offset="1" stopColor="#0e7490" />
                      </linearGradient>
                      <linearGradient id="barGradDim" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#38bdf8" />
                        <stop offset="1" stopColor="#0c4a6e" />
                      </linearGradient>
                    </defs>
                    {[0, 0.25, 0.5, 0.75, 1].map((g) => (
                      <line key={g} x1="0" x2={chartW} y1={g * chartH} y2={g * chartH} className="chart-grid-line" />
                    ))}
                    {ATTENDANCE_HISTORY.map((h, i) => {
                      const bh = (h.value / maxValue) * chartH;
                      const x = i * (barW + barGap);
                      const isLast = i === ATTENDANCE_HISTORY.length - 1;
                      return (
                        <g key={h.label}>
                          <rect x={x} y={chartH - bh} width={barW} height={bh} rx="3" fill={isLast ? 'url(#barGrad)' : 'url(#barGradDim)'} className="history-bar" style={{ '--i': i }} />
                          {isLast && <text x={x + barW / 2} y={chartH - bh - 10} textAnchor="middle" className="chart-value last">{h.value}%</text>}
                          <text x={x + barW / 2} y={chartH + 20} textAnchor="middle" className="chart-label">{h.label}</text>
                        </g>
                      );
                    })}
                  </svg>
                </div>
              </Bevel>

              <div className="attendance-side">
                <Bevel className="bonus-banner tone-amber">
                  <span className="bonus-icon"><Icon name="zap" size={24} /></span>
                  <div>
                    <span className="eyebrow">MAX XP BONUS</span>
                    <h3>MAINTAIN 90%+ ATTENDANCE TO UNLOCK MAX XP BONUS</h3>
                    <p>You are at <b>91%</b>. Keep it above the line to hold your bonus.</p>
                  </div>
                </Bevel>
                <Bevel className="attendance-keys">
                  <span className="eyebrow">QUICK ACTIONS</span>
                  <button type="button" className="quick-row" onClick={() => onNavigate('subjects')}>
                    <span><Icon name="subjects" size={17} /> SUBJECT SKILLS</span><Icon name="chevronRight" size={16} />
                  </button>
                  <button type="button" className="quick-row" onClick={() => onNavigate('exams')}>
                    <span><Icon name="exams" size={17} /> UPCOMING EXAMS</span><Icon name="chevronRight" size={16} />
                  </button>
                  <button type="button" className="quick-row" onClick={() => onNavigate('notifications')}>
                    <span><Icon name="bell" size={17} /> ATTENDANCE ALERTS</span><Icon name="chevronRight" size={16} />
                  </button>
                </Bevel>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
