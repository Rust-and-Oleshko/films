import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import MovieDetail from './pages/MovieDetail';
import Watched from './pages/Watched';
import SearchPage from './pages/SearchPage';
import Navigation from './components/Navigation';

export default function App() {
  return (
    <>
      <Navigation />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
        <Route path="/watched" element={<Watched />} />
        <Route path="/search" element={<SearchPage />} />
      </Routes>
    </>
  );
}
