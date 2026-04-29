import { RouterProvider } from 'react-router-dom'
import { Suspense } from 'react'
import { router } from '@/router/index'
import { LoadingScreen } from '@/shared/components/LoadingScreen'

export default function App() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <RouterProvider router={router} />
    </Suspense>
  )
}
