import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle, Clock, Trash2 } from 'lucide-react';
import { useLibrary, ReadingStatus } from '../context/LibraryContext';

const TABS: { key: ReadingStatus | 'all'; label: string }[] = [
  { key: 'reading', label: 'Leyendo' },
  { key: 'pending', label: 'Pendientes' },
  { key: 'finished', label: 'Terminados' },
];

const STATUS_CONFIG = {
  reading: { label: 'Leyendo', bg: '#dbeafe', color: '#1d4ed8' },
  pending: { label: 'Pendiente', bg: '#fef9c3', color: '#854d0e' },
  finished: { label: 'Terminado', bg: '#dcfce7', color: '#15803d' },
};

export default function ReadingLists() {
  const { readingList, removeFromReadingList, updateReadingProgress, markAsFinished } = useLibrary();
  const [activeTab, setActiveTab] = useState<ReadingStatus>('reading');
  const [editingProgress, setEditingProgress] = useState<string | null>(null);
  const [progressInput, setProgressInput] = useState(0);

  const counts = {
    reading: readingList.filter(e => e.status === 'reading').length,
    pending: readingList.filter(e => e.status === 'pending').length,
    finished: readingList.filter(e => e.status === 'finished').length,
  };

  const filtered = readingList.filter(e => e.status === activeTab);

  const startEditing = (id: string, currentProgress: number) => {
    setEditingProgress(id);
    setProgressInput(currentProgress);
  };

  const saveProgress = (id: string) => {
    updateReadingProgress(id, progressInput);
    setEditingProgress(null);
  };

  if (readingList.length === 0) {
    return (
      <div style={{ padding: '64px 0', textAlign: 'center' }}>
        <div style={{
          width: 80, height: 80, borderRadius: '50%',
          background: '#eff6ff', border: '2px solid #bfdbfe',
          display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px',
        }}>
          <BookOpen size={32} color="#3b82f6" />
        </div>
        <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 24, color: '#1a1a2e', marginBottom: 10 }}>
          Tu lista está vacía
        </h2>
        <p style={{ color: '#8c7b6e', fontSize: 15, marginBottom: 24 }}>
          Agrega libros desde el catálogo o desde el detalle de un libro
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
      {/* Header */}
      <div style={{ marginBottom: 28 }}>
        <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 30, fontWeight: 800, color: '#1a1a2e', margin: '0 0 6px' }}>
          Mis Listas de Lectura
        </h1>
        <p style={{ color: '#8c7b6e', fontSize: 15, margin: 0 }}>Organiza tus libros por estado de lectura</p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 28 }}>
        {[
          { status: 'reading' as ReadingStatus, icon: <BookOpen size={20} color="#1d4ed8" />, bg: '#eff6ff', border: '#bfdbfe', numColor: '#1e40af' },
          { status: 'pending' as ReadingStatus, icon: <Clock size={20} color="#d97706" />, bg: '#fffbeb', border: '#fde68a', numColor: '#92400e' },
          { status: 'finished' as ReadingStatus, icon: <CheckCircle size={20} color="#16a34a" />, bg: '#f0fdf4', border: '#86efac', numColor: '#15803d' },
        ].map(({ status, icon, bg, border, numColor }) => (
          <div key={status} style={{
            background: bg, border: `2px solid ${border}`,
            borderRadius: 14, padding: '18px 20px',
            display: 'flex', alignItems: 'center', gap: 14,
          }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
              {icon}
            </div>
            <div>
              <p style={{ fontSize: 12, color: '#6b7280', margin: '0 0 2px', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>
                {STATUS_CONFIG[status].label}
              </p>
              <p style={{ fontSize: 28, fontWeight: 800, color: numColor, margin: 0, fontFamily: "'Fraunces', serif" }}>
                {counts[status]}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: 2, borderBottom: '2px solid #e8e4dc', marginBottom: 24 }}>
        {TABS.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key as ReadingStatus)}
            style={{
              padding: '10px 22px', border: 'none', borderBottom: '3px solid',
              borderBottomColor: activeTab === key ? '#1a1a2e' : 'transparent',
              background: 'transparent', cursor: 'pointer', fontFamily: 'inherit',
              fontSize: 14, fontWeight: 600,
              color: activeTab === key ? '#1a1a2e' : '#8c7b6e',
              transition: 'all 0.2s', marginBottom: -2,
            }}
          >
            {label} ({counts[key as ReadingStatus]})
          </button>
        ))}
      </div>

      {/* Book list */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '40px', color: '#8c7b6e' }}>
          <p style={{ fontSize: 16 }}>No hay libros en esta categoría</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {filtered.map(entry => {
            const isEditing = editingProgress === entry.book.id;
            const cfg = STATUS_CONFIG[entry.status];
            return (
              <div key={entry.book.id} style={{
                background: '#fff', borderRadius: 14, border: '1px solid #e8e4dc',
                padding: '18px 20px', boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
              }}>
                <div style={{ display: 'flex', gap: 16 }}>
                  {/* Cover */}
                  <div style={{
                    width: 64, height: 90, background: entry.book.cover, borderRadius: 10,
                    flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28,
                  }}>📖</div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 4 }}>
                      <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 17, fontWeight: 700, color: '#1a1a2e', margin: 0 }}>
                        {entry.book.title}
                      </h3>
                      <span style={{
                        padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600,
                        background: cfg.bg, color: cfg.color, flexShrink: 0, marginLeft: 12,
                      }}>{cfg.label}</span>
                    </div>
                    <p style={{ fontSize: 13, color: '#6b7280', margin: '0 0 4px' }}>{entry.book.author}</p>
                    <p style={{ fontSize: 12, color: '#9ca3af', margin: '0 0 14px' }}>Añadido: {entry.addedDate}</p>

                    {/* Progress bar (only for reading/pending) */}
                    {entry.status !== 'finished' && (
                      <div style={{ marginBottom: 14 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                          <span style={{ fontSize: 12, color: '#6b7280' }}>Progreso</span>
                          <span style={{ fontSize: 12, fontWeight: 700, color: '#1a1a2e' }}>{entry.progress}%</span>
                        </div>
                        <div style={{ height: 8, background: '#f0ede8', borderRadius: 4, overflow: 'hidden' }}>
                          <div style={{
                            height: '100%', borderRadius: 4,
                            background: 'linear-gradient(90deg, #1a1a2e, #0f3460)',
                            width: `${entry.progress}%`, transition: 'width 0.4s ease',
                          }} />
                        </div>
                      </div>
                    )}

                    {entry.status === 'finished' && (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 14 }}>
                        <CheckCircle size={16} color="#16a34a" />
                        <span style={{ fontSize: 13, color: '#16a34a', fontWeight: 600 }}>¡Lectura completada!</span>
                      </div>
                    )}

                    {/* Actions */}
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {entry.status !== 'finished' && (
                        <>
                          {isEditing ? (
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                              <input
                                type="range" min={0} max={100} value={progressInput}
                                onChange={e => setProgressInput(parseInt(e.target.value))}
                                style={{ width: 120 }}
                              />
                              <span style={{ fontSize: 13, fontWeight: 700, color: '#1a1a2e', minWidth: 36 }}>{progressInput}%</span>
                              <button
                                onClick={() => saveProgress(entry.book.id)}
                                style={{
                                  padding: '6px 14px', background: '#1a1a2e', color: '#fff',
                                  border: 'none', borderRadius: 7, fontSize: 12, fontWeight: 600,
                                  cursor: 'pointer', fontFamily: 'inherit',
                                }}
                              >Guardar</button>
                              <button
                                onClick={() => setEditingProgress(null)}
                                style={{
                                  padding: '6px 12px', background: '#f5f4f0', color: '#6b7280',
                                  border: '1px solid #e8e4dc', borderRadius: 7, fontSize: 12,
                                  cursor: 'pointer', fontFamily: 'inherit',
                                }}
                              >Cancelar</button>
                            </div>
                          ) : (
                            <button
                              onClick={() => startEditing(entry.book.id, entry.progress)}
                              style={{
                                padding: '7px 14px', background: '#eff6ff', color: '#1d4ed8',
                                border: '1px solid #bfdbfe', borderRadius: 8, fontSize: 12, fontWeight: 600,
                                cursor: 'pointer', fontFamily: 'inherit',
                              }}
                            >Actualizar progreso</button>
                          )}
                          {!isEditing && (
                            <button
                              onClick={() => markAsFinished(entry.book.id)}
                              style={{
                                padding: '7px 14px', background: '#f0fdf4', color: '#16a34a',
                                border: '1px solid #86efac', borderRadius: 8, fontSize: 12, fontWeight: 600,
                                cursor: 'pointer', fontFamily: 'inherit',
                              }}
                            >Marcar como terminado</button>
                          )}
                        </>
                      )}
                      <Link to={`/book/${entry.book.id}`} style={{
                        padding: '7px 14px', background: 'linear-gradient(135deg, #1a1a2e, #0f3460)',
                        color: '#fff', borderRadius: 8, textDecoration: 'none', fontSize: 12, fontWeight: 600, fontFamily: 'inherit',
                      }}>Ver libro</Link>
                      <button
                        onClick={() => removeFromReadingList(entry.book.id)}
                        style={{
                          padding: '7px 12px', background: '#fef2f2', color: '#ef4444',
                          border: '1px solid #fecaca', borderRadius: 8, fontSize: 12,
                          cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: 5,
                        }}
                      >
                        <Trash2 size={13} /> Quitar
                      </button>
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
