import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './layout/AppLayout'
import { SimuladorProvider } from './simulador/SimuladorContext'
import { telas } from './routes'

function App() {
  return (
    <SimuladorProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            {telas.map(({ path, componente: Componente }) => (
              <Route key={path} path={path} element={<Componente />} />
            ))}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </SimuladorProvider>
  )
}

export default App
