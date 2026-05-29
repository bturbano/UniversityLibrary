import { Routes, Route } from 'react-router-dom';
import { LibraryProvider } from './context/LibraryContext';
import Layout from './components/Layout';
import Home from './components/Home';
import BookDetail from './components/BookDetail';
import Favorites from './components/Favorites';
import ReadingLists from './components/ReadingLists';
import Reservations from './components/Reservations';

export default function App() {
  return (
    <LibraryProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="book/:id" element={<BookDetail />} />
          <Route path="favorites" element={<Favorites />} />
          <Route path="reading-lists" element={<ReadingLists />} />
          <Route path="reservations" element={<Reservations />} />
        </Route>
      </Routes>
    </LibraryProvider>
  );
}
