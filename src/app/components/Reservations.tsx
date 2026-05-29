import { Link } from 'react-router-dom';
import { Calendar, MapPin, CheckCircle, Clock, XCircle, Plus } from 'lucide-react';
import { useState } from 'react';
import { useLibrary } from '../context/LibraryContext';

type FilterStatus = 'all' | 'approved' | 'pending' | 'cancelled';

const STATUS_CONFIG = {
  approved: { label: 'Aprobada', bg: '#dcfce7', color: '#15803d', icon: <CheckCircle size={14} /> },
  pending: { label: 'Solicitada', bg: '#fef9c3', color: '#854d0e', icon: <Clock size={14} /> },
  cancelled: { label: 'Cancelada', bg: '#fee2e2', color: '#991b1b', icon: <XCircle size={14} /> },
};

export default function Reservations() {
  const { reservations, cancelReservation, confirmPickup } = useLibrary();
  const [filter, setFilter] = useState<FilterStatus>('all');
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const counts = {
    all: reservations.length,
    approved: reservations.filter(r => r.status === 'approved').length,
    pending: reservations.filter(r => r.status === 'pending').length,
    cancelled: reservations.filter(r => r.status === 'cancelled').length,
  };

  const filtered = filter === 'all' ? reservations : reservations.filter(r => r.status === filter);

  if (reservations.length === 0) {
    return (
      <div style={{ padding: '64px 0', textAlign: 'center' }}>
        <div style={{
          width: 80, height: 80, borderRadius: '50%',
          background: '#f5f3ff', border: '2px solid #ddd6fe',
          display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px',
        }}>
          <Calendar size={32} color="#7c3aed" />
        </div>
        <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 24, color: '#1a1a2e', marginBottom: 10 }}>
          Sin reservas
        </h2>
        <p style={{ color: '#8c7b6e', fontSize: 15, marginBottom: 24 }}>
          Reserva libros desde el catálogo o desde el detalle de cualquier libro
        </p>
        <Link to="/" style={{
          padding: '12px 28px',
          background: 'linear-gradient(135deg, #1a1a2e, #0f3460)',
          color: '#fff', borderRadius: 10, textDecoration: 'none', fontSize: 14, fontWeight: 600,
        }}>
          Explorar catálogo
        </Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '32px 0' }}>
      {/* Toast */}
      {toast && (
        <div style={{
          position: 'fixed', top: 24, right: 24, zIndex: 999,
          background: '#1a1a2e', color: '#fff',
          padding: '14px 20px', borderRadius: 12, fontSize: 14, fontFamily: 'inherit',
          boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
        }}>
          {toast}
        </div>
      )}

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
        <div>
          <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 30, fontWeight: 800, color: '#1a1a2e', margin: '0 0 6px' }}>
            Mis Reservas
          </h1>
          <p style={{ color: '#8c7b6e', fontSize: 15, margin: 0 }}>
            Gestiona tus solicitudes de reserva de libros
          </p>
        </div>
        <Link to="/" style={{
          padding: '11px 22px',
          background: 'linear-gradient(135deg, #1a1a2e, #0f3460)',
          color: '#fff', borderRadius: 10, textDecoration: 'none', fontSize: 14, fontWeight: 600,
          display: 'flex', alignItems: 'center', gap: 7, fontFamily: 'inherit',
        }}>
          <Plus size={15} /> Nueva reserva
        </Link>
      </div>

      {/* Filter pills */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
        {([
          { key: 'all', label: 'Todas' },
          { key: 'approved', label: 'Aprobadas' },
          { key: 'pending', label: 'Pendientes' },
          { key: 'cancelled', label: 'Canceladas' },
        ] as { key: FilterStatus; label: string }[]).map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            style={{
              padding: '8px 18px', borderRadius: 20, border: '2px solid',
              borderColor: filter === key ? '#1a1a2e' : '#e8e4dc',
              background: filter === key ? '#1a1a2e' : '#fff',
              color: filter === key ? '#fff' : '#6b7280',
              fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
              transition: 'all 0.2s',
            }}
          >
            {label} ({counts[key]})
          </button>
        ))}
      </div>

      {/* Reservation list */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#8c7b6e' }}>
          <p>No hay reservas en esta categoría</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {filtered.map(reservation => {
            const cfg = STATUS_CONFIG[reservation.status];
            return (
              <div key={reservation.id} style={{
                background: '#fff', borderRadius: 14, border: '1px solid #e8e4dc',
                padding: '18px 20px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
              }}>
                <div style={{ display: 'flex', gap: 16 }}>
                  {/* Cover */}
                  <div style={{
                    width: 52, height: 74, background: reservation.book.cover, borderRadius: 9,
                    flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22,
                  }}>📖</div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 4 }}>
                      <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 17, fontWeight: 700, color: '#1a1a2e', margin: 0 }}>
                        {reservation.book.title}
                      </h3>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexShrink: 0, marginLeft: 12 }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '4px 10px', borderRadius: 20, fontSize: 11, fontWeight: 700, background: cfg.bg, color: cfg.color }}>
                          {cfg.icon} {cfg.label}
                        </span>
                        <span style={{ fontSize: 11, color: '#9ca3af', fontFamily: 'monospace' }}>{reservation.id}</span>
                      </div>
                    </div>

                    <p style={{ fontSize: 13, color: '#6b7280', margin: '0 0 14px' }}>{reservation.book.author}</p>

                    {/* Details grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12, marginBottom: 14 }}>
                      {[
                        { icon: <Calendar size={13} color="#8c7b6e" />, label: 'Solicitud', value: reservation.requestDate },
                        { icon: <Clock size={13} color="#8c7b6e" />, label: 'Expiración', value: reservation.expiryDate },
                        { icon: <MapPin size={13} color="#8c7b6e" />, label: 'Punto de recogida', value: reservation.pickupLocation },
                      ].map(({ icon, label, value }) => (
                        <div key={label} style={{ background: '#faf9f7', borderRadius: 8, padding: '10px 12px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 3 }}>
                            {icon}
                            <span style={{ fontSize: 10, color: '#8c7b6e', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>{label}</span>
                          </div>
                          <p style={{ fontSize: 13, fontWeight: 600, color: '#1a1a2e', margin: 0 }}>{value}</p>
                        </div>
                      ))}
                    </div>

                    {/* Actions */}
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {reservation.status === 'approved' && (
                        <>
                          <button
                            onClick={() => { confirmPickup(reservation.id); showToast('✅ Recogida confirmada'); }}
                            style={{
                              padding: '7px 16px', background: '#f0fdf4', color: '#16a34a',
                              border: '1px solid #86efac', borderRadius: 8, fontSize: 12, fontWeight: 600,
                              cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: 6,
                            }}
                          >
                            <CheckCircle size={13} /> Confirmar recogida
                          </button>
                          <button
                            onClick={() => { cancelReservation(reservation.id); showToast('❌ Reserva cancelada'); }}
                            style={{
                              padding: '7px 16px', background: '#fef2f2', color: '#ef4444',
                              border: '1px solid #fca5a5', borderRadius: 8, fontSize: 12, fontWeight: 600,
                              cursor: 'pointer', fontFamily: 'inherit',
                            }}
                          >
                            Cancelar reserva
                          </button>
                        </>
                      )}
                      {reservation.status === 'pending' && (
                        <button
                          onClick={() => { cancelReservation(reservation.id); showToast('❌ Solicitud cancelada'); }}
                          style={{
                            padding: '7px 16px', background: '#fef2f2', color: '#ef4444',
                            border: '1px solid #fca5a5', borderRadius: 8, fontSize: 12, fontWeight: 600,
                            cursor: 'pointer', fontFamily: 'inherit',
                          }}
                        >
                          Cancelar solicitud
                        </button>
                      )}
                      {reservation.status === 'cancelled' && (
                        <span style={{ fontSize: 12, color: '#9ca3af', display: 'flex', alignItems: 'center', gap: 6 }}>
                          <XCircle size={13} /> Esta reserva fue cancelada
                        </span>
                      )}
                      <Link to={`/book/${reservation.book.id}`} style={{
                        padding: '7px 14px', background: 'linear-gradient(135deg, #1a1a2e, #0f3460)',
                        color: '#fff', borderRadius: 8, textDecoration: 'none', fontSize: 12, fontWeight: 600, fontFamily: 'inherit',
                      }}>
                        Ver libro
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
