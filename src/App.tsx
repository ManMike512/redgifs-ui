import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import TrendingPage from './pages/TrendingPage';
import NichesPage from './pages/NichesPage';
import NicheDetailPage from './pages/NicheDetailPage';
import SearchPage from './pages/SearchPage';
import PostDetailPage from './pages/PostDetailPage';
import './index.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-[#0f0f0f]">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/trending" element={<TrendingPage />} />
            <Route path="/niches" element={<NichesPage />} />
            <Route path="/niches/:id" element={<NicheDetailPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/post/:id" element={<PostDetailPage />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
