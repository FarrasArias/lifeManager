import { useState, useEffect, useRef } from 'react';
import { signInWithEmailAndPassword, sendPasswordResetEmail, signOut } from 'firebase/auth';
import { auth } from './firebase';
import { useAuth } from './contexts/AuthContext';
import { sendUnsentChanges } from './hooks/useCloudSync';
import { NAV_GROUPS, FONT, MONO } from './constants/sections';
import { C } from './constants/colors';
import Overview from './sections/Overview';
import Ailments from './sections/Ailments';
import GymTracker from './sections/GymTracker';
import PainTracker from './sections/PainTracker';
import FoodPlan from './sections/FoodPlan';
import GrocerySection from './sections/GrocerySection';
import PhysioTracker from './sections/PhysioTracker';
import SupplementTracker from './sections/SupplementTracker';
import ScheduleTracker from './sections/ScheduleTracker';
import MeditationSection from './sections/MeditationSection';
import GuitarSection from './sections/GuitarSection';

// ─── Login ────────────────────────────────────────────────────────────────────

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [shake, setShake] = useState(false);
  const [resetSent, setResetSent] = useState(false);

  const resetPassword = async () => {
    if (!email) { setError('Enter your email first'); return; }
    setLoading(true);
    setError('');
    try {
      await sendPasswordResetEmail(auth, email);
      setResetSent(true);
    } catch (e) {
      setError(e.code === 'auth/user-not-found' ? 'No account with that email' : 'Could not send reset email');
    } finally {
      setLoading(false);
    }
  };

  const attempt = async () => {
    if (!email || !password) return;
    setLoading(true);
    setError('');
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (e) {
      const msg =
        e.code === 'auth/invalid-credential' || e.code === 'auth/wrong-password'
          ? 'Incorrect email or password'
          : e.code === 'auth/too-many-requests'
          ? 'Too many attempts — try again later'
          : 'Sign-in failed';
      setError(msg);
      setShake(true);
      setTimeout(() => setShake(false), 400);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      fontFamily: FONT, background: C.pageBg, minHeight: '100vh',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div style={{
        background: C.cardBg, border: `1px solid ${C.cardBorder}`, borderRadius: 8,
        padding: '48px 40px', width: '100%', maxWidth: 360,
        animation: shake ? 'shake 0.4s ease' : 'none',
        boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
      }}>
        <div style={{ fontSize: 24, color: C.textPrimary, marginBottom: 8, fontWeight: 400, letterSpacing: '0.06em' }}>
          Life Manager
        </div>
        <div style={{ fontSize: 13, color: C.textMuted, marginBottom: 32, letterSpacing: '0.03em' }}>
          Body · Mind · Recovery
        </div>
        <input
          type="email" value={email} autoFocus
          onChange={e => { setEmail(e.target.value); setError(''); }}
          onKeyDown={e => e.key === 'Enter' && attempt()}
          placeholder="Email"
          style={{
            width: '100%', background: C.inputBg,
            border: error ? `1px solid ${C.danger}` : `1px solid ${C.inputBorder}`,
            color: C.textPrimary, padding: '12px 16px', fontSize: 15, fontFamily: MONO,
            borderRadius: 4, outline: 'none', boxSizing: 'border-box', marginBottom: 10,
          }}
        />
        <input
          type="password" value={password}
          onChange={e => { setPassword(e.target.value); setError(''); }}
          onKeyDown={e => e.key === 'Enter' && attempt()}
          placeholder="Password"
          style={{
            width: '100%', background: C.inputBg,
            border: error ? `1px solid ${C.danger}` : `1px solid ${C.inputBorder}`,
            color: C.textPrimary, padding: '12px 16px', fontSize: 15, fontFamily: MONO,
            borderRadius: 4, outline: 'none', boxSizing: 'border-box', marginBottom: 12,
          }}
        />
        {error && (
          <div style={{ fontSize: 12, color: C.danger, marginBottom: 12, fontFamily: MONO }}>
            {error}
          </div>
        )}
        <button
          onClick={attempt} disabled={loading}
          style={{
            width: '100%',
            background: loading ? C.inputBorder : '#2563eb',
            color: loading ? C.textMuted : '#ffffff',
            border: 'none', padding: '12px 0', fontSize: 14,
            fontFamily: FONT, fontWeight: 700, borderRadius: 4,
            cursor: loading ? 'default' : 'pointer', letterSpacing: '0.05em',
          }}
        >{loading ? 'Signing in…' : 'Enter'}</button>
        {resetSent ? (
          <div style={{ fontSize: 12, color: '#16a34a', marginTop: 12, fontFamily: MONO, textAlign: 'center' }}>
            Reset email sent — check your inbox
          </div>
        ) : (
          <button
            onClick={resetPassword}
            disabled={loading}
            style={{
              display: 'block', width: '100%', background: 'none', border: 'none',
              color: C.textMuted, fontSize: 12, fontFamily: MONO, cursor: 'pointer',
              marginTop: 12, padding: 0, textAlign: 'center',
            }}
          >Forgot password?</button>
        )}
      </div>
      <style>{`
        @keyframes shake {
          0%,100%{transform:translateX(0)}
          20%,60%{transform:translateX(-8px)}
          40%,80%{transform:translateX(8px)}
        }
      `}</style>
    </div>
  );
}

function Spinner() {
  return (
    <div style={{
      fontFamily: FONT, background: C.pageBg, minHeight: '100vh',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: C.textMuted, fontSize: 13, letterSpacing: '0.08em',
    }}>◌</div>
  );
}

// ─── Dropdown Nav ─────────────────────────────────────────────────────────────

function GroupNav({ active, setActive }) {
  const [dropdown, setDropdown] = useState(null);
  const navRef = useRef(null);

  useEffect(() => {
    if (!dropdown) return;
    const close = () => setDropdown(null);
    document.addEventListener('mousedown', close);
    window.addEventListener('scroll', close, true);
    return () => {
      document.removeEventListener('mousedown', close);
      window.removeEventListener('scroll', close, true);
    };
  }, [dropdown]);

  const handleGroup = (g, e) => {
    if (g.direct) { setActive(g.direct); setDropdown(null); return; }
    if (dropdown?.groupId === g.id) { setDropdown(null); return; }
    const rect = e.currentTarget.getBoundingClientRect();
    setDropdown({ groupId: g.id, top: rect.bottom, left: rect.left });
  };

  const handleSection = id => { setActive(id); setDropdown(null); };

  return (
    <div ref={navRef} style={{ display: 'flex', gap: 0 }}>
      {NAV_GROUPS.map(g => {
        const isGroupActive = g.direct
          ? active === g.direct
          : g.sections?.some(s => s.id === active);
        const isOpen = dropdown?.groupId === g.id;

        return (
          <div key={g.id}>
            <button
              onClick={e => { e.stopPropagation(); handleGroup(g, e); }}
              style={{
                background: isGroupActive ? g.color + '14' : 'none',
                border: 'none',
                borderBottom: isGroupActive ? `2px solid ${g.color}` : '2px solid transparent',
                color: isGroupActive ? g.color : C.textMuted,
                padding: '13px 16px 11px', fontSize: 12, fontFamily: FONT,
                cursor: 'pointer', whiteSpace: 'nowrap', transition: 'all 0.2s',
                letterSpacing: '0.04em', display: 'flex', alignItems: 'center', gap: 5,
              }}
            >
              <span>{g.icon}</span>
              <span>{g.label}</span>
              {!g.direct && (
                <span style={{ fontSize: 8, opacity: 0.5 }}>{isOpen ? '▲' : '▼'}</span>
              )}
            </button>

            {isOpen && (
              <div
                onMouseDown={e => e.stopPropagation()}
                style={{
                  position: 'fixed',
                  top: dropdown.top,
                  left: dropdown.left,
                  zIndex: 9999,
                  background: C.cardBg,
                  border: `1px solid ${C.cardBorder}`,
                  borderRadius: 6, minWidth: 180,
                  boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
                }}
              >
                {g.sections.map(s => (
                  <button
                    key={s.id}
                    onClick={() => handleSection(s.id)}
                    style={{
                      display: 'block', width: '100%', textAlign: 'left',
                      background: active === s.id ? g.color + '14' : 'none',
                      border: 'none',
                      borderLeft: active === s.id ? `2px solid ${g.color}` : '2px solid transparent',
                      color: active === s.id ? g.color : C.textSecondary,
                      padding: '11px 16px', fontSize: 13, fontFamily: FONT,
                      cursor: 'pointer', letterSpacing: '0.02em',
                    }}
                    onMouseEnter={e => { if (active !== s.id) e.currentTarget.style.background = C.hoverBg; }}
                    onMouseLeave={e => { if (active !== s.id) e.currentTarget.style.background = 'none'; }}
                  >
                    {s.title}
                  </button>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const { user, loading } = useAuth();
  const [active, setActive] = useState('overview');

  useEffect(() => {
    if (user) sendUnsentChanges(user.uid);
  }, [user]);

  if (loading) return <Spinner />;
  if (!user) return <Login />;

  return (
    <div style={{ fontFamily: FONT, background: C.pageBg, color: C.textPrimary, minHeight: '100vh', lineHeight: 1.65 }}>
      {/* Header */}
      <div style={{
        background: C.cardBg,
        borderBottom: `1px solid ${C.cardBorder}`, padding: '24px 24px 16px',
      }}>
        <div style={{ maxWidth: 960, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <h1 style={{ fontSize: 24, fontWeight: 400, letterSpacing: '0.08em', margin: 0, color: C.textPrimary, textTransform: 'uppercase' }}>
              Holistic Life Manager
            </h1>
            <p style={{ fontSize: 13, color: C.textMuted, margin: '5px 0 0', letterSpacing: '0.04em' }}>
              Body · Mind · Recovery — An integrated approach
            </p>
          </div>
          <button
            onClick={() => signOut(auth)}
            style={{ background: 'none', border: 'none', color: C.textMuted, fontSize: 12, fontFamily: MONO, cursor: 'pointer', padding: 0 }}
            title="Sign out"
          >◼ lock</button>
        </div>
      </div>

      {/* Nav */}
      <div style={{ background: C.cardBg, borderBottom: `1px solid ${C.cardBorder}`, padding: '0 24px', overflowX: 'auto', position: 'relative', zIndex: 100 }}>
        <div style={{ maxWidth: 960, margin: '0 auto' }}>
          <GroupNav active={active} setActive={setActive} />
        </div>
      </div>

      {/* Content — conditional sections */}
      <div style={{ maxWidth: 960, margin: '0 auto', padding: '32px 24px 80px' }}>
        {active === 'overview'  && <Overview />}
        {active === 'pain'      && <PainTracker />}
        {active === 'ailments'  && <Ailments />}
        {active === 'gym'       && <GymTracker />}
        {active === 'food'      && <FoodPlan />}
        {active === 'grocery'   && <GrocerySection />}
        {active === 'physio'    && <PhysioTracker />}
        {active === 'supps'     && <SupplementTracker />}
        {active === 'dsched'    && <ScheduleTracker />}
        {active === 'meditate' && <MeditationSection />}
        {active === 'guitar'   && <GuitarSection />}
      </div>
    </div>
  );
}
