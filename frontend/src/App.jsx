// src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Header  from './components/Header'
import { ROUTES } from './constants/routes'

import Dashboard       from './pages/Dashboard'
import Enrollment      from './pages/Enrollment'
import Performance     from './pages/Performance'
import Resources       from './pages/Resources'
import Recommendations from './pages/Recommendations'

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Sidebar />
        <div className="main-area">
          <Header />
          <main className="page-content">
            <Routes>
              <Route path={ROUTES.DASHBOARD}       element={<Dashboard />} />
              <Route path={ROUTES.ENROLLMENT}      element={<Enrollment />} />
              <Route path={ROUTES.PERFORMANCE}     element={<Performance />} />
              <Route path={ROUTES.RESOURCES}       element={<Resources />} />
              <Route path={ROUTES.RECOMMENDATIONS} element={<Recommendations />} />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  )
}