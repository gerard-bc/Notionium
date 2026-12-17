import { Route, Routes } from 'react-router';
import Fog from './components/Fog';
import MotionProvider from './components/MotionProvider';
import SoundProvider from './components/SoundProvider';
import ArticlePage from './pages/ArticlePage';
import HomePage from './pages/HomePage';

export default function App() {
  return (
    <SoundProvider>
      <MotionProvider>
        <Fog />
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/proyectos/:slug' element={<ArticlePage />} />
        </Routes>
      </MotionProvider>
    </SoundProvider>
  );
}
