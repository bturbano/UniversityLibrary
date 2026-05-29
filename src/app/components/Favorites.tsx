import { Link } from 'react-router-dom';
import { Heart, Grid, List, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useLibrary } from '../context/LibraryContext';

export default function Favorites() {
  const { favorites, toggleFavorite, addToReadingList, isInReadingList } = useLibrary();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('date');

  const sorted = [...favorites].sort((a, b) => {
    if (sortBy === 'title') return a.title.localeCompare(b.title);
    if (sortBy === 'author') return a.author.localeCompare(b.author);
    return 0; // date: order added (default)
  });

  if (favorites.length === 0) {
    return (
      <div style={{ padding: '64px 0', textAlign: 'center' }}>
        <div style={{
          width: 80, height: 80, borderRadius: '50%',
          background: '#fef2f2', border: '2px solid #fecaca',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 20px',
        }}>
          <Heart size={32} color="#f87171" />
        </div>
        <h2 style={{ fontFamily: "'Fraunces', serif", fontSize: 24, color: '#1a1a2e', marginBottom: 10 }}>
          Sin favoritos aún
        </h2>
        <p style={{ color: '#8c7b6e', fontSize: 15, marginBottom: 24 }}>
          Agrega libros a tus favoritos desde el catálogo
        </p>
        <Link to="/" style={{
          padding: '12px 28px',
          background: 'linear-gradient(135deg, #1a1a2e, #0f3460)',
          color: '#fff', borderRadius: 10, textDecoration: 'none',
          fontSize: 14, fontWeight: 600,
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
          Mis Favoritos
        </h1>
        <p style={{ color: '#8c7b6e', fontSize: 15, margin: 0 }}>
          Tienes {favorites.length} libro{favorites.length !== 1 ? 's' : ''} guardado{favorites.length !== 1 ? 's' : ''} como favorito{favorites.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div style={{ display: 'flex', gap: 8 }}>
          {(['grid', 'list'] as const).map(mode => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              style={{
                width: 38, height: 38, borderRadius: 8, border: '2px solid',
                borderColor: viewMode === mode ? '#1a1a2e' : '#e8e4dc',
                background: viewMode === mode ? '#1a1a2e' : '#fff',
                cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              {mode === 'grid' ? <Grid size={16} color={viewMode === 'grid' ? '#fff' : '#6b7280'} /> : <List size={16} color={viewMode === 'list' ? '#fff' : '#6b7280'} />}
            </button>
          ))}
        </div>
        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
          style={{
            padding: '8px 14px', border: '2px solid #e8e4dc', borderRadius: 8,
            fontSize: 13, fontFamily: 'inherit', outline: 'none', background: '#fff',
            appearance: 'none', cursor: 'pointer',
          }}
        >
          <option value="date">Ordenar por fecha</option>
          <option value="title">Título A-Z</option>
          <option value="author">Autor A-Z</option>
        </select>
      </div>

      {/* Grid view */}
      {viewMode === 'grid' && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 20 }}>
          {sorted.map(book => {
            const inList = isInReadingList(book.id);
            return (
              <div key={book.id} style={{
                background: '#fff', borderRadius: 14, overflow: 'hidden',
                border: '1px solid #e8e4dc', boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                transition: 'transform 0.2s, box-shadow 0.2s',
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 12px 28px rgba(0,0,0,0.1)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; (e.currentTarget as HTMLDivElement).style.boxShadow = '0 2px 8px rgba(0,0,0,0.05)'; }}
              >
                <div style={{ position: 'relative', height: 150, background: book.cover, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40 }}>
                  📖
                  <button
                    onClick={() => toggleFavorite(book)}
                    title="Quitar de favoritos"
                    style={{
                      position: 'absolute', top: 8, right: 8,
                      width: 28, height: 28, borderRadius: '50%',
                      background: '#ef4444', border: 'none', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}
                  >
                    <Trash2 size={13} color="#fff" />
                  </button>
                </div>
                <div style={{ padding: '12px 14px' }}>
                  <h3 style={{
                    fontFamily: "'Fraunces', serif", fontSize: 13, fontWeight: 700, color: '#1a1a2e',
                    margin: '0 0 3px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', minHeight: '2.4em',
                  }}>{book.title}</h3>
                  <p style={{ fontSize: 11, color: '#8c7b6e', margin: '0 0 10px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{book.author}</p>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <Link to={`/book/${book.id}`} style={{
                      flex: 1, padding: '7px 0', textAlign: 'center',
                      background: 'linear-gradient(135deg, #1a1a2e, #0f3460)',
                      color: '#fff', borderRadius: 7, textDecoration: 'none', fontSize: 11, fontWeight: 600, fontFamily: 'inherit',
                    }}>Ver</Link>
                    <button
                      onClick={() => !inList && addToReadingList(book)}
                      style={{
                        flex: 1, padding: '7px 0', textAlign: 'center',
                        background: inList ? '#f0fdf4' : '#f5f4f0',
                        color: inList ? '#16a34a' : '#4b5563',
                        border: `1px solid ${inList ? '#86efac' : '#e8e4dc'}`,
                        borderRadius: 7, fontSize: 11, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
                      }}
                    >{inList ? '✓ En lista' : '+ Lista'}</button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* List view */}
      {viewMode === 'list' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {sorted.map(book => {
            const inList = isInReadingList(book.id);
            return (
              <div key={book.id} style={{
                background: '#fff', borderRadius: 14, border: '1px solid #e8e4dc',
                padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 16,
                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
              }}>
                <div style={{ width: 52, height: 72, background: book.cover, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>
                  📖
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 16, fontWeight: 700, color: '#1a1a2e', margin: '0 0 2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{book.title}</h3>
                  <p style={{ fontSize: 13, color: '#6b7280', margin: '0 0 2px' }}>{book.author}</p>
                  <p style={{ fontSize: 12, color: '#9ca3af', margin: 0 }}>{book.year} · {book.language}</p>
                </div>
                <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                  <button onClick={() => !inList && addToReadingList(book)} style={{
                    padding: '8px 14px', fontSize: 12, fontWeight: 600,
                    background: inList ? '#f0fdf4' : '#f5f4f0',
                    color: inList ? '#16a34a' : '#4b5563',
                    border: `1px solid ${inList ? '#86efac' : '#e8e4dc'}`,
                    borderRadius: 8, cursor: 'pointer', fontFamily: 'inherit',
                  }}>
                    {inList ? '✓ En lista' : '+ Agregar a lista'}
                  </button>
                  <Link to={`/book/${book.id}`} style={{
                    padding: '8px 14px', fontSize: 12, fontWeight: 600,
                    background: 'linear-gradient(135deg, #1a1a2e, #0f3460)', color: '#fff',
                    borderRadius: 8, textDecoration: 'none', fontFamily: 'inherit',
                  }}>
                    Ver detalles
                  </Link>
                  <button onClick={() => toggleFavorite(book)} style={{
                    width: 36, height: 36, borderRadius: 8, border: '1px solid #fca5a5',
                    background: '#fef2f2', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    <Trash2 size={15} color="#ef4444" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
