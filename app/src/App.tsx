import { Routes, Route } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'
import PathPage from './pages/PathPage'
import BookPage from './pages/BookPage'
import CurriculumPage from './pages/CurriculumPage'
import AboutPage from './pages/AboutPage'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/path/:slug" element={<PathPage />} />
        <Route path="/book/:slug" element={<BookPage />} />
        <Route path="/curriculum/:slug" element={<CurriculumPage />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </Layout>
  )
}
