import { useCallback, useEffect, useState } from 'react';
import { AppShell, Icon } from './components/ui.jsx';
import { AlertScreen, LoadingScreen, LoginScreen, SessionScreen, SignupScreen } from './screens/AuthScreens.jsx';
import { AttendanceScreen, ProfileScreen } from './screens/PlayerScreens.jsx';
import {
  AttainmentScreen, DashboardScreen, ExamScreen, InventoryScreen, MissionsScreen,
  NotificationsScreen, QuestsScreen, SettingsScreen, StatsScreen, SubjectsScreen,
} from './screens/AppScreens.jsx';

const AUTH_SCREENS = ['loading', 'alert', 'login', 'signup', 'session'];
const APP_SCREENS = ['dashboard', 'stats', 'subjects', 'quests', 'missions', 'exams', 'attainment', 'inventory', 'settings', 'notifications'];

function Toast({ toast, onClose }) {
  if (!toast) return null;
  const icon = toast.tone === 'green' ? 'check' : toast.tone === 'amber' || toast.tone === 'red' ? 'alert' : 'sparkles';
  return (
    <div className={`toast tone-${toast.tone || 'cyan'}`} role="status" key={toast.id}>
      <span className="toast-icon"><Icon name={icon} size={18} /></span>
      <span className="toast-text">{toast.text}</span>
      <button type="button" className="toast-close" onClick={onClose} aria-label="Dismiss message"><Icon name="x" size={15} /></button>
      <span className="toast-timer" />
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState('loading');
  const [toast, setToast] = useState(null);

  const go = useCallback((next) => {
    setScreen(next);
    setToast(null);
    window.scrollTo({ top: 0, left: 0 });
  }, []);

  const notify = useCallback((text, tone = 'cyan') => {
    setToast({ id: Date.now(), text, tone });
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const id = setTimeout(() => setToast(null), 3600);
    return () => clearTimeout(id);
  }, [toast]);

  let content;
  let className = 'app-root';

  if (AUTH_SCREENS.includes(screen)) {
    className += ' app-root-auth';
    if (screen === 'loading') content = <LoadingScreen onDone={() => go('login')} />;
    if (screen === 'alert') content = <AlertScreen onBack={() => go('login')} onContinue={() => go('dashboard')} />;
    if (screen === 'login') content = <LoginScreen onLogin={() => go('dashboard')} onSignup={() => go('signup')} onAlert={() => go('alert')} />;
    if (screen === 'signup') content = <SignupScreen onSignup={() => go('dashboard')} onLogin={() => go('login')} />;
    if (screen === 'session') content = <SessionScreen onLogin={() => go('login')} onDashboard={() => go('dashboard')} />;
    content = <div className="screen-enter" key={screen}>{content}</div>;
  } else if (screen === 'profile' || screen === 'attendance') {
    className += ' app-root-auth';
    content = (
      <div className="screen-enter" key={screen}>
        {screen === 'profile'
          ? <ProfileScreen onBack={() => go('dashboard')} onNavigate={go} />
          : <AttendanceScreen onBack={() => go('dashboard')} onNavigate={go} />}
      </div>
    );
  } else {
    const props = { onNavigate: go, notify };
    const render = () => {
      if (screen === 'dashboard') return <DashboardScreen {...props} />;
      if (screen === 'stats') return <StatsScreen {...props} />;
      if (screen === 'subjects') return <SubjectsScreen {...props} />;
      if (screen === 'quests') return <QuestsScreen {...props} />;
      if (screen === 'missions') return <MissionsScreen {...props} />;
      if (screen === 'exams') return <ExamScreen {...props} />;
      if (screen === 'attainment') return <AttainmentScreen {...props} />;
      if (screen === 'inventory') return <InventoryScreen {...props} />;
      if (screen === 'settings') return <SettingsScreen onLogin={() => go('login')} onSession={() => go('session')} notify={notify} />;
      if (screen === 'notifications') return <NotificationsScreen {...props} />;
      return <DashboardScreen {...props} />;
    };
    const current = APP_SCREENS.includes(screen) ? screen : 'dashboard';
    content = (
      <AppShell current={current} onNavigate={go}>
        {render()}
      </AppShell>
    );
  }

  return (
    <div className={className}>
      <div className="ambient" aria-hidden="true">
        <span className="ambient-glow g1" /><span className="ambient-glow g2" /><span className="ambient-glow g3" />
        <span className="ambient-grid" /><span className="ambient-stars" /><span className="ambient-scan" />
      </div>
      {content}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
