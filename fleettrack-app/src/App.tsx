import { Routes, Route } from 'react-router-dom'
import Dashboard from './components/Dashboard'
import FlotaDetail from './components/FlotaDetail'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/flota/:id" element={<FlotaDetail />} />
    </Routes>
  )
}

export default App