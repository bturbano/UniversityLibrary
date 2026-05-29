import React, { createContext, useContext, useState, useCallback } from 'react';
import { Book } from '../data/books';

export type ReadingStatus = 'reading' | 'pending' | 'finished';

export interface ReadingEntry {
  book: Book;
  status: ReadingStatus;
  progress: number;
  addedDate: string;
}

export interface Reservation {
  id: string;
  book: Book;
  requestDate: string;
  expiryDate: string;
  pickupLocation: string;
  status: 'approved' | 'pending' | 'cancelled';
}

interface LibraryContextType {
  favorites: Book[];
  readingList: ReadingEntry[];
  reservations: Reservation[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (book: Book) => void;
  isInReadingList: (id: string) => boolean;
  addToReadingList: (book: Book, status?: ReadingStatus) => void;
  removeFromReadingList: (id: string) => void;
  updateReadingProgress: (id: string, progress: number) => void;
  markAsFinished: (id: string) => void;
  addReservation: (book: Book) => void;
  cancelReservation: (id: string) => void;
  confirmPickup: (id: string) => void;
}

const LibraryContext = createContext<LibraryContextType | null>(null);

const pickupLocations = [
  'Biblioteca Central',
  'Biblioteca de Ingeniería',
  'Biblioteca de Ciencias',
  'Biblioteca de Humanidades',
];

let reservationCounter = 100;

export function LibraryProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<Book[]>([]);
  const [readingList, setReadingList] = useState<ReadingEntry[]>([]);
  const [reservations, setReservations] = useState<Reservation[]>([]);

  const isFavorite = useCallback((id: string) => favorites.some(b => b.id === id), [favorites]);

  const toggleFavorite = useCallback((book: Book) => {
    setFavorites(prev =>
      prev.some(b => b.id === book.id)
        ? prev.filter(b => b.id !== book.id)
        : [...prev, book]
    );
  }, []);

  const isInReadingList = useCallback((id: string) => readingList.some(e => e.book.id === id), [readingList]);

  const addToReadingList = useCallback((book: Book, status: ReadingStatus = 'pending') => {
    if (readingList.some(e => e.book.id === book.id)) return;
    const today = new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' });
    setReadingList(prev => [...prev, { book, status, progress: 0, addedDate: today }]);
  }, [readingList]);

  const removeFromReadingList = useCallback((id: string) => {
    setReadingList(prev => prev.filter(e => e.book.id !== id));
  }, []);

  const updateReadingProgress = useCallback((id: string, progress: number) => {
    setReadingList(prev => prev.map(e =>
      e.book.id === id ? { ...e, progress: Math.min(100, Math.max(0, progress)), status: 'reading' } : e
    ));
  }, []);

  const markAsFinished = useCallback((id: string) => {
    setReadingList(prev => prev.map(e =>
      e.book.id === id ? { ...e, progress: 100, status: 'finished' } : e
    ));
  }, []);

  const addReservation = useCallback((book: Book) => {
    if (reservations.some(r => r.book.id === book.id && r.status !== 'cancelled')) return;
    reservationCounter++;
    const today = new Date();
    const expiry = new Date(today);
    expiry.setDate(expiry.getDate() + 7);
    const fmt = (d: Date) => d.toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' });
    const location = pickupLocations[Math.floor(Math.random() * pickupLocations.length)];
    const newRes: Reservation = {
      id: `RES-${reservationCounter}`,
      book,
      requestDate: fmt(today),
      expiryDate: fmt(expiry),
      pickupLocation: location,
      status: 'pending',
    };
    setReservations(prev => [newRes, ...prev]);
  }, [reservations]);

  const cancelReservation = useCallback((id: string) => {
    setReservations(prev => prev.map(r => r.id === id ? { ...r, status: 'cancelled' } : r));
  }, []);

  const confirmPickup = useCallback((id: string) => {
    setReservations(prev => prev.filter(r => r.id !== id));
  }, []);

  return (
    <LibraryContext.Provider value={{
      favorites, readingList, reservations,
      isFavorite, toggleFavorite,
      isInReadingList, addToReadingList, removeFromReadingList, updateReadingProgress, markAsFinished,
      addReservation, cancelReservation, confirmPickup,
    }}>
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary() {
  const ctx = useContext(LibraryContext);
  if (!ctx) throw new Error('useLibrary must be used within LibraryProvider');
  return ctx;
}
