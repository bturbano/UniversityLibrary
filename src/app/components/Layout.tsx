import { Outlet, NavLink } from 'react-router-dom';
import { BookOpen, Heart, List, Calendar, Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import { useLibrary } from '../context/LibraryContext';

export default function Layout() {
  const [dark, setDark] = useState(false);
  const { favorites, readingList, reservations } = useLibrary();

  const pendingReservations = reservations.filter(r => r.status !== 'cancelled').length;

  return (
    <div className={dark ? 'dark' : ''} style={{ minHeight: '100vh', backgroundColor: '#f5f4f0' }}>
      <header style={{
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%)',
        boxShadow: '0 4px 24px rgba(0,0,0,0.25)',
      }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
          {/* Top bar */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 0 16px' }}>
            <NavLink to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{
                width: 44, height: 44,
                background: 'linear-gradient(135deg, #e2b96e, #c8952a)',
                borderRadius: 12,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 2px 12px rgba(226,185,110,0.4)',
              }}>
                <BookOpen size={22} color="#1a1a2e" strokeWidth={2.5} />
              </div>
              <div>
                <h1 style={{
                  fontFamily: "'Fraunces', Georgia, serif",
                  fontSize: 22, fontWeight: 700,
                  color: '#fff', margin: 0, lineHeight: 1.1,
                }}>Campus Library</h1>
                <p style={{ fontSize: 11, color: '#8da4c4', margin: 0, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                  Sistema de Biblioteca
                </p>
              </div>
            </NavLink>

            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <button
                onClick={() => setDark(d => !d)}
                style={{
                  width: 38, height: 38, borderRadius: 10, border: '1px solid rgba(255,255,255,0.15)',
                  background: 'rgba(255,255,255,0.08)', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  transition: 'background 0.2s',
                }}
                title="Cambiar tema"
              >
                {dark ? <Sun size={16} color="#e2b96e" /> : <Moon size={16} color="#8da4c4" />}
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 13, color: '#8da4c4' }}>estudiante@campus.edu</span>
                <div style={{
                  width: 38, height: 38, borderRadius: '50%',
                  background: 'linear-gradient(135deg, #e2b96e, #c8952a)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, fontWeight: 700, color: '#1a1a2e', cursor: 'pointer',
                }}>
                  ES
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav style={{ display: 'flex', gap: 4, paddingBottom: 0 }}>
            {[
              { to: '/', label: 'Catálogo', Icon: BookOpen, exact: true, badge: null },
              { to: '/favorites', label: 'Favoritos', Icon: Heart, exact: false, badge: favorites.length || null },
              { to: '/reading-lists', label: 'Mis Listas', Icon: List, exact: false, badge: readingList.length || null },
              { to: '/reservations', label: 'Reservas', Icon: Calendar, exact: false, badge: pendingReservations || null },
            ].map(({ to, label, Icon, exact, badge }) => (
              <NavLink
                key={to}
                to={to}
                end={exact}
                style={({ isActive }) => ({
                  display: 'flex', alignItems: 'center', gap: 7,
                  padding: '10px 18px',
                  borderRadius: '10px 10px 0 0',
                  textDecoration: 'none',
                  fontSize: 14, fontWeight: 500,
                  transition: 'all 0.2s',
                  position: 'relative',
                  background: isActive ? 'rgba(255,255,255,0.1)' : 'transparent',
                  color: isActive ? '#e2b96e' : '#a8bcd4',
                  borderBottom: isActive ? '2px solid #e2b96e' : '2px solid transparent',
                })}
              >
                <Icon size={15} />
                {label}
                {badge !== null && badge > 0 && (
                  <span style={{
                    background: '#e2b96e', color: '#1a1a2e',
                    borderRadius: 10, fontSize: 10, fontWeight: 700,
                    padding: '1px 6px', lineHeight: '16px',
                    minWidth: 18, textAlign: 'center',
                  }}>{badge}</span>
                )}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
        <Outlet />
      </main>
    </div>
  );
}
