import { Suspense } from 'react'
import MainLayout from './components/layout/MainLayout.jsx'
import AppRoutes from './routes/AppRoutes.jsx'

export default function App() {
  return (
    <Suspense fallback={null}>
      <MainLayout>
        <AppRoutes />
      </MainLayout>
    </Suspense>
  )
}
