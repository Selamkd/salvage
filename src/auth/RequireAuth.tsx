import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from './context'


export default function RequireAuth() {
  const { user } = useAuth()
  const location = useLocation()
  if (!user || !user.name) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  return <Outlet />
}
