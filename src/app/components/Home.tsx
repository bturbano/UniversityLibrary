import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Heart, Filter, ChevronDown, Clock } from 'lucide-react';
import { BOOKS } from '../data/books';
import { useLibrary } from '../context/LibraryContext';

const RECENT_SEARCHES = ['React', 'Algoritmos', 'Python', 'Diseño'];

export default function Home() {
  const [query, setQuery] = useState('');
  const [searchType, setSearchType] = useState('');
  const [language, setLanguage] = useState('');
  const [category, setCategory] = useState('');
  const [sortBy, setSortBy] = useState('relevance');
  const [recentSearches, setRecentSearches] = useState(RECENT_SEARCHES);

  const { isFavorite, toggleFavorite } = useLibrary();

  const filtered = useMemo(() => {
    let books = [...BOOKS];
    if (query) {
      const q = query.toLowerCase();
      books = books.filter(b =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.isbn.includes(q)
      );
    }
    if (language) books = books.filter(b => b.language === language);
    if (category) books = books.filter(b => b.categories.includes(category));

    books.sort((a, b) => {
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      if (sortBy === 'year') return parseInt(b.year) - parseInt(a.year);
      if (sortBy === 'author') return a.author.localeCompare(b.author);
      return 0;
    });
    return books;
  }, [query, language, category, sortBy]);

  const handleSearch = () => {
    if (query && !recentSearches.includes(query)) {
      setRecentSearches(prev => [query, ...prev].slice(0, 5));
    }
  };

  const allCategories = useMemo(() => {
    const cats = new Set<string>();
    BOOKS.forEach(b => b.categories.forEach(c => cats.add(c)));
    return Array.from(cats).sort();
  }, []);

  return (
    <div>
      {/* Search bar */}
      <div style={{
        background: '#fff',
        borderBottom: '1px solid #e8e4dc',
        boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
        marginBottom: 32,
        width: '100vw',
        marginLeft: 'calc(50% - 50vw)',
      }}>
      <div style={{
        width: '100%',
        maxWidth: 1200, 
        margin: '0 auto',
        padding: '24px 20px',
        boxSizing: 'border-box',
      }}>
          {/* Main search */}
          <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
            <div style={{ flex: 1, position: 'relative' }}>
              <Search size={18} color="#8c7b6e" style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
              <input
                type="text"
                placeholder="Buscar por título, autor o ISBN..."
                value={query}
                onChange={e => setQuery(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleSearch()}
                style={{
                  width: '100%', padding: '14px 16px 14px 48px',
                  border: '2px solid #e8e4dc', borderRadius: 12,
                  fontSize: 15, fontFamily: 'inherit', outline: 'none',
                  transition: 'border-color 0.2s',
                  boxSizing: 'border-box',
                }}
                onFocus={e => (e.target.style.borderColor = '#e2b96e')}
                onBlur={e => (e.target.style.borderColor = '#e8e4dc')}
              />
            </div>
            <button
              onClick={handleSearch}
              style={{
                padding: '14px 32px',
                background: 'linear-gradient(135deg, #1a1a2e, #0f3460)',
                color: '#fff', border: 'none', borderRadius: 12,
                fontSize: 15, fontWeight: 600, cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 8,
                whiteSpace: 'nowrap',
              }}
            >
              <Search size={16} /> Buscar
            </button>
          </div>

          {/* Filters */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 14 }}>
            {[
              {
                value: searchType, onChange: setSearchType,
                options: [
                  { value: '', label: 'Tipo de búsqueda' },
                  { value: 'title', label: 'Título' },
                  { value: 'author', label: 'Autor' },
                  { value: 'isbn', label: 'ISBN' },
                ],
              },
              {
                value: language, onChange: setLanguage,
                options: [
                  { value: '', label: 'Idioma' },
                  { value: 'Español', label: 'Español' },
                  { value: 'Inglés', label: 'Inglés' },
                ],
              },
              {
                value: category, onChange: setCategory,
                options: [
                  { value: '', label: 'Categoría' },
                  ...allCategories.map(c => ({ value: c, label: c })),
                ],
              },
              {
                value: sortBy, onChange: setSortBy,
                options: [
                  { value: 'relevance', label: 'Ordenar por relevancia' },
                  { value: 'title', label: 'Título A-Z' },
                  { value: 'year', label: 'Año (más reciente)' },
                  { value: 'author', label: 'Autor A-Z' },
                ],
              },
            ].map((sel, i) => (
              <div key={i} style={{ position: 'relative' }}>
                <select
                  value={sel.value}
                  onChange={e => sel.onChange(e.target.value)}
                  style={{
                    width: '100%', padding: '10px 36px 10px 14px',
                    border: '2px solid #e8e4dc', borderRadius: 10,
                    fontSize: 13, fontFamily: 'inherit', outline: 'none',
                    appearance: 'none', background: '#faf9f7', cursor: 'pointer',
                    color: sel.value ? '#1a1a2e' : '#8c7b6e',
                  }}
                >
                  {sel.options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
                <ChevronDown size={14} color="#8c7b6e" style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
              </div>
            ))}
          </div>

          {/* Recent searches */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <Clock size={13} color="#8c7b6e" />
            <span style={{ fontSize: 12, color: '#8c7b6e' }}>Recientes:</span>
            {recentSearches.map((s, i) => (
              <button
                key={i}
                onClick={() => setQuery(s)}
                style={{
                  padding: '4px 12px', background: '#f0ede8',
                  border: '1px solid #ddd8d0', borderRadius: 20,
                  fontSize: 12, color: '#5a4e42', cursor: 'pointer',
                  fontFamily: 'inherit',
                }}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results */}
      <div>
        {/* Header row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Filter size={16} color="#8c7b6e" />
            <span style={{ fontFamily: "'Fraunces', serif", fontSize: 20, fontWeight: 600, color: '#1a1a2e' }}>
              {filtered.length} libro{filtered.length !== 1 ? 's' : ''} encontrado{filtered.length !== 1 ? 's' : ''}
            </span>
          </div>
          {(query || language || category) && (
            <button
              onClick={() => { setQuery(''); setLanguage(''); setCategory(''); }}
              style={{
                padding: '6px 14px', fontSize: 12, color: '#8c7b6e',
                background: 'transparent', border: '1px solid #ddd8d0', borderRadius: 8,
                cursor: 'pointer', fontFamily: 'inherit',
              }}
            >
              Limpiar filtros
            </button>
          )}
        </div>

        {/* Book grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, marginBottom: 40 }}>
          {filtered.map(book => (
            <BookCard key={book.id} book={book} isFav={isFavorite(book.id)} onToggleFav={() => toggleFavorite(book)} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: '#8c7b6e' }}>
            <BookOpen size={48} style={{ margin: '0 auto 16px', opacity: 0.4 }} />
            <p style={{ fontFamily: "'Fraunces', serif", fontSize: 20, marginBottom: 8 }}>No se encontraron libros</p>
            <p style={{ fontSize: 14 }}>Intenta con otros términos de búsqueda</p>
          </div>
        )}
      </div>
    </div>
  );
}

function BookOpen({ size, style }: { size: number; style?: React.CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} style={style}>
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" /><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}

function BookCard({ book, isFav, onToggleFav }: { book: typeof BOOKS[0]; isFav: boolean; onToggleFav: () => void }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="book-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#fff',
        borderRadius: 16,
        overflow: 'hidden',
        border: '1px solid #e8e4dc',
        boxShadow: hovered ? '0 12px 32px rgba(0,0,0,0.12)' : '0 2px 8px rgba(0,0,0,0.05)',
        transition: 'box-shadow 0.2s, transform 0.2s',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
      }}
    >
      {/* Cover */}
      <div style={{ position: 'relative', width: '100%', height: 180, background: book.cover }}>
        <div style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: 'rgba(0,0,0,0.15)',
        }}>
          <span style={{ fontSize: 48, filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.3))' }}>📖</span>
        </div>
        {/* Available badge */}
        <div style={{
          position: 'absolute', top: 10, left: 10,
          padding: '3px 8px', borderRadius: 6, fontSize: 10, fontWeight: 600,
          background: book.availableCopies > 0 ? '#dcfce7' : '#fee2e2',
          color: book.availableCopies > 0 ? '#166534' : '#991b1b',
        }}>
          {book.availableCopies > 0 ? `${book.availableCopies} disponible${book.availableCopies !== 1 ? 's' : ''}` : 'No disponible'}
        </div>
        {/* Fav button */}
        <button
          onClick={e => { e.preventDefault(); onToggleFav(); }}
          style={{
            position: 'absolute', top: 10, right: 10,
            width: 32, height: 32, borderRadius: '50%',
            background: isFav ? '#ef4444' : 'rgba(255,255,255,0.85)',
            border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
            transition: 'all 0.2s',
          }}
          title={isFav ? 'Quitar de favoritos' : 'Agregar a favoritos'}
        >
          <Heart size={15} fill={isFav ? '#fff' : 'none'} color={isFav ? '#fff' : '#666'} strokeWidth={2} />
        </button>
      </div>

      {/* Info */}
      <div style={{ padding: '14px 16px' }}>
        <h3 style={{
          fontFamily: "'Fraunces', serif", fontSize: 15, fontWeight: 700,
          color: '#1a1a2e', margin: '0 0 4px', lineHeight: 1.3,
          display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden',
          minHeight: '2.6em',
        }}>{book.title}</h3>
        <p style={{ fontSize: 12, color: '#6b7280', margin: '0 0 2px' }}>{book.author}</p>
        <p style={{ fontSize: 11, color: '#9ca3af', margin: '0 0 14px' }}>{book.year} · {book.language}</p>

        <div style={{ display: 'flex', gap: 8 }}>
          <Link
            to={`/book/${book.id}`}
            style={{
              flex: 1, padding: '8px 0', textAlign: 'center',
              background: 'linear-gradient(135deg, #1a1a2e, #0f3460)',
              color: '#fff', borderRadius: 8, textDecoration: 'none',
              fontSize: 12, fontWeight: 600, fontFamily: 'inherit',
            }}
          >
            Ver detalles
          </Link>
        </div>
      </div>
    </div>
  );
}
