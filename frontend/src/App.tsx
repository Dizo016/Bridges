import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Dashboard from './pages/dashboard/Dashboard'
import MainLayout from './components/layout/MainLayout';
import Clients from './pages/dashboard/clients/Clients'

function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/clients" element={<Clients />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>

  )
}

export default App