import { Route, Routes } from 'react-router';
import ArticlePage from './pages/ArticlePage';
import HomePage from './pages/HomePage';

export default function App() {
  return (
    <Routes>
      <Route path='/' element={<HomePage />} />
      <Route path='/proyectos/:slug' element={<ArticlePage />} />
    </Routes>
  );
}
