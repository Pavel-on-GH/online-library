import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Catalog from './pages/Catalog';
import Favorites from './pages/Favorites';
import BookDetails from './pages/BookDetails';

function App() {
  return (
    <Router>
      <nav style={{ marginBottom: 20 }}>
        <Link to="/">Каталог</Link> | <Link to="/favorites">Избранное</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Catalog />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/book/:id" element={<BookDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
