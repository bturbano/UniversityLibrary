import { Link, useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, List, Calendar, MapPin, BookOpen, Hash, FileText, Globe, CheckCircle, XCircle } from 'lucide-react';
import { useState } from 'react';
import { BOOKS } from '../data/books';
import { useLibrary } from '../context/LibraryContext';

export default function BookDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const book = BOOKS.find(b => b.id === id);

  const { isFavorite, toggleFavorite, isInReadingList, addToReadingList, addReservation, reservations } = useLibrary();

  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  if (!book) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 20px' }}>
        <p style={{ fontSize: 20, color: '#8c7b6e', marginBottom: 16 }}>Libro no encontrado</p>
        <button onClick={() => navigate('/')} style={{ padding: '10px 24px', background: '#1a1a2e', color: '#fff', border: 'none', borderRadius: 10, cursor: 'pointer', fontFamily: 'inherit', fontSize: 14 }}>
          Volver al catálogo
        </button>
      </div>
    );
  }

  const isFav = isFavorite(book.id);
  const inList = isInReadingList(book.id);
  const activeReservation = reservations.find(r => r.book.id === book.id && r.status !== 'cancelled');

  const handleReserve = () => {
    if (book.availableCopies === 0) { showToast('No hay copias disponibles'); return; }
    addReservation(book);
    showToast('✅ Reserva realizada con éxito');
  };

  const handleAddToList = () => {
    if (!inList) {
      addToReadingList(book, 'pending');
      showToast('📚 Añadido a tu lista de lectura');
    } else {
      showToast('Ya está en tu lista de lectura');
    }
  };

  return (
    <div style={{ padding: '32px 0' }}>
      {/* Toast */}
      {toast && (
        <div style={{
          position: 'fixed', top: 24, right: 24, zIndex: 999,
          background: '#1a1a2e', color: '#fff',
          padding: '14px 20px', borderRadius: 12,
          fontSize: 14, fontFamily: 'inherit',
          boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
          animation: 'fadeIn 0.2s ease',
        }}>
          {toast}
        </div>
      )}

      {/* Breadcrumb */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 28 }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#e2b96e', textDecoration: 'none', fontSize: 14 }}>
          <ArrowLeft size={14} /> Catálogo
        </Link>
        <span style={{ color: '#c4bdb4', fontSize: 14 }}>/</span>
        <span style={{ color: '#6b7280', fontSize: 14 }}>{book.title}</span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 40 }}>
        {/* Left column */}
        <div>
          {/* Cover */}
          <div style={{
            width: '100%', aspectRatio: '3/4', background: book.cover,
            borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 72, boxShadow: '0 16px 48px rgba(0,0,0,0.2)',
            marginBottom: 24,
          }}>
            📖
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 24 }}>
            <button
              onClick={handleReserve}
              disabled={book.availableCopies === 0 || !!activeReservation}
              style={{
                width: '100%', padding: '13px', borderRadius: 10, border: 'none',
                background: book.availableCopies === 0 || activeReservation
                  ? '#e8e4dc' : 'linear-gradient(135deg, #1a1a2e, #0f3460)',
                color: book.availableCopies === 0 || activeReservation ? '#a0978e' : '#fff',
                fontSize: 14, fontWeight: 600, cursor: book.availableCopies === 0 || activeReservation ? 'not-allowed' : 'pointer',
                fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              }}
            >
              <Calendar size={15} />
              {activeReservation ? 'Reserva en curso' : 'Reservar libro'}
            </button>

            <button
              onClick={() => { toggleFavorite(book); showToast(isFav ? '💔 Eliminado de favoritos' : '❤️ Añadido a favoritos'); }}
              style={{
                width: '100%', padding: '12px',
                background: isFav ? '#fef2f2' : '#fff',
                border: `2px solid ${isFav ? '#ef4444' : '#e8e4dc'}`,
                borderRadius: 10, color: isFav ? '#ef4444' : '#4b5563',
                fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                transition: 'all 0.2s',
              }}
            >
              <Heart size={15} fill={isFav ? 'currentColor' : 'none'} />
              {isFav ? 'En favoritos' : 'Agregar a favoritos'}
            </button>

            <button
              onClick={handleAddToList}
              style={{
                width: '100%', padding: '12px',
                background: inList ? '#f0fdf4' : '#fff',
                border: `2px solid ${inList ? '#22c55e' : '#e8e4dc'}`,
                borderRadius: 10, color: inList ? '#16a34a' : '#4b5563',
                fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                transition: 'all 0.2s',
              }}
            >
              <List size={15} />
              {inList ? 'En mi lista' : 'Agregar a lista'}
            </button>
          </div>

          {/* Availability */}
          <div style={{
            padding: 16, borderRadius: 12,
            background: book.availableCopies > 0 ? '#f0fdf4' : '#fef2f2',
            border: `2px solid ${book.availableCopies > 0 ? '#86efac' : '#fca5a5'}`,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              {book.availableCopies > 0
                ? <CheckCircle size={18} color="#16a34a" />
                : <XCircle size={18} color="#dc2626" />}
              <span style={{ fontWeight: 700, color: book.availableCopies > 0 ? '#15803d' : '#b91c1c', fontSize: 15 }}>
                {book.availableCopies > 0 ? 'Disponible' : 'No disponible'}
              </span>
            </div>
            <p style={{ fontSize: 13, color: book.availableCopies > 0 ? '#15803d' : '#b91c1c', margin: '0 0 4px' }}>
              {book.availableCopies} de {book.totalCopies} copias disponibles
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <MapPin size={12} color={book.availableCopies > 0 ? '#15803d' : '#b91c1c'} />
              <p style={{ fontSize: 12, color: book.availableCopies > 0 ? '#166534' : '#991b1b', margin: 0 }}>
                {book.location.split(',')[0]}
              </p>
            </div>
          </div>
        </div>

        {/* Right column */}
        <div>
          <h1 style={{ fontFamily: "'Fraunces', serif", fontSize: 34, fontWeight: 800, color: '#1a1a2e', margin: '0 0 6px', lineHeight: 1.2 }}>
            {book.title}
          </h1>
          <p style={{ fontSize: 18, color: '#6b7280', margin: '0 0 28px' }}>por {book.author}</p>

          {/* Metadata grid */}
          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12,
            background: '#faf9f7', padding: 20, borderRadius: 14,
            border: '1px solid #e8e4dc', marginBottom: 28,
          }}>
            {[
              { icon: <BookOpen size={14} />, label: 'Autor', value: book.author },
              { icon: <Hash size={14} />, label: 'Año', value: book.year },
              { icon: <FileText size={14} />, label: 'Editorial', value: book.publisher },
              { icon: <Globe size={14} />, label: 'Idioma', value: book.language },
              { icon: <Hash size={14} />, label: 'ISBN', value: book.isbn },
              { icon: <FileText size={14} />, label: 'Páginas', value: book.pages.toString() },
            ].map(({ icon, label, value }) => (
              <div key={label}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: '#8c7b6e', marginBottom: 3 }}>
                  {icon}
                  <span style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>{label}</span>
                </div>
                <p style={{ fontSize: 14, fontWeight: 600, color: '#1a1a2e', margin: 0 }}>{value}</p>
              </div>
            ))}
          </div>

          {/* Description */}
          <div style={{ marginBottom: 24 }}>
            <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 18, fontWeight: 700, color: '#1a1a2e', marginBottom: 12 }}>
              Descripción
            </h3>
            <p style={{ fontSize: 14, lineHeight: 1.8, color: '#4b5563', margin: 0 }}>
              {book.description}
            </p>
          </div>

          {/* Categories */}
          <div style={{ marginBottom: 28 }}>
            <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 18, fontWeight: 700, color: '#1a1a2e', marginBottom: 12 }}>
              Categorías
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {book.categories.map(cat => (
                <span key={cat} style={{
                  padding: '5px 14px',
                  background: 'linear-gradient(135deg, #1a1a2e15, #0f346010)',
                  border: '1px solid #1a1a2e30',
                  borderRadius: 20, fontSize: 13, color: '#1a1a2e', fontWeight: 500,
                }}>
                  {cat}
                </span>
              ))}
            </div>
          </div>

          {/* Additional info */}
          <div style={{ borderTop: '2px solid #e8e4dc', paddingTop: 24 }}>
            <h3 style={{ fontFamily: "'Fraunces', serif", fontSize: 18, fontWeight: 700, color: '#1a1a2e', marginBottom: 16 }}>
              Información adicional
            </h3>
            <div>
              {[
                { label: 'Clasificación', value: book.classification },
                { label: 'Ubicación', value: book.location },
                { label: 'Fecha de adquisición', value: book.acquisitionDate },
              ].map(({ label, value }) => (
                <div key={label} style={{
                  display: 'flex', justifyContent: 'space-between', padding: '12px 0',
                  borderBottom: '1px solid #f0ede8',
                }}>
                  <span style={{ color: '#8c7b6e', fontSize: 14 }}>{label}</span>
                  <span style={{ color: '#1a1a2e', fontWeight: 600, fontSize: 14 }}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
