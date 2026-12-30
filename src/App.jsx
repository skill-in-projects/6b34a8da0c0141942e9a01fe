import { HashRouter, Route, Routes } from 'react-router-dom'
import SearchPage from './pages/SearchPage.jsx'
import RecordPage from './pages/RecordPage.jsx'
import './App.css'

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<SearchPage />} />
        <Route path="/customer/:id" element={<RecordPage kind="customer" />} />
        <Route path="/ticket/:id" element={<RecordPage kind="ticket" />} />
      </Routes>
    </HashRouter>
  )
}
