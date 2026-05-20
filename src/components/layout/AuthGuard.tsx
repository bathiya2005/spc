import { Navigate, Outlet } from 'react-router-dom'
import { useEffect } from 'react'
import { useAuthStore, useUIStore } from '@/store'
import { connectSocket, useSocketEvents } from '@/services/socket'

export const AuthGuard = () => {
  const { isAuthenticated, token } = useAuthStore()
  const { isDark } = useUIStore()
  const { setupListeners } = useSocketEvents()

  // Apply theme on mount
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  // Connect socket if authenticated
  useEffect(() => {
    if (isAuthenticated && token) {
      const socket = connectSocket(token)
      setupListeners(socket)
    }
  }, [isAuthenticated, token])

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}
