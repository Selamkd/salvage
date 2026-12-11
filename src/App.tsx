import { Route, Routes } from 'react-router-dom'
import RequireAuth from './auth/RequireAuth'
import Layout from './components/Layout'
import Home from './pages/Home'
import Login from './pages/Login'
import Placeholder from './pages/Placeholder'
import Profile from './pages/Profile'
import './index.css'
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="browse" element={<Placeholder title="Browse" note="Listings feed with filters" />} />
        <Route element={<RequireAuth />}>
          <Route path="sell" element={<Placeholder title="Sell or swap" note="Create-listing form." />} />
          <Route path="swaps" element={<Placeholder title="Your swaps" note="Swap offers will live here." />} />
          <Route path="profile" element={<Profile />} />
        </Route>
        <Route path="*" element={<Placeholder title="Page not found" note="That page doesn’t exist." />} />
      </Route>
    </Routes>
  )
}
