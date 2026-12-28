import { Route, Routes } from 'react-router'
import StartPage from '@/pages/StartPage'

export default function App() {
  return (
    <Routes>
      <Route path="*" element={<StartPage />} />
    </Routes>
  )
}
