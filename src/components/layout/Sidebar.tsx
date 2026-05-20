import { NavLink, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  LayoutDashboard, Package, FlaskConical, Factory,
  Box, Bell, LogOut, Menu, Moon, Sun, ChevronLeft,
  Zap
} from 'lucide-react'
import { useAuthStore, useUIStore, useAlertsStore } from '@/store'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/inventory', icon: Package, label: 'Inventory' },
  { to: '/recipes', icon: FlaskConical, label: 'Recipes' },
  { to: '/production', icon: Factory, label: 'Production' },
  { to: '/packaging', icon: Box, label: 'Packaging' },
  { to: '/alerts', icon: Bell, label: 'Alerts' },
]

export const Sidebar = () => {
  const { user, logout } = useAuthStore()
  const { isDark, sidebarCollapsed, toggleDark, toggleSidebar } = useUIStore()
  const { unreadCount } = useAlertsStore()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <motion.aside
      animate={{ width: sidebarCollapsed ? 72 : 240 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="relative flex flex-col h-screen bg-card border-r border-border/60 shrink-0 overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-border/60">
        <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary shadow-lg shadow-primary/30 shrink-0">
          <Zap className="w-5 h-5 text-primary-foreground" />
        </div>
        {!sidebarCollapsed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.1 }}
          >
            <p className="font-display font-bold text-base leading-none">ManuFlow</p>
            <p className="text-xs text-muted-foreground mt-0.5">Production OS</p>
          </motion.div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              cn('sidebar-item group', isActive ? 'sidebar-item-active' : 'sidebar-item-inactive')
            }
          >
            {({ isActive }) => (
              <>
                <div className="relative shrink-0">
                  <Icon className="w-5 h-5" />
                  {label === 'Alerts' && unreadCount > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-white">
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                  )}
                </div>
                {!sidebarCollapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="truncate text-sm"
                  >
                    {label}
                  </motion.span>
                )}
                {isActive && !sidebarCollapsed && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-foreground/60"
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t border-border/60 px-2 py-3 space-y-1">
        {/* Theme toggle */}
        <button
          onClick={toggleDark}
          className={cn('sidebar-item w-full sidebar-item-inactive')}
        >
          {isDark ? <Sun className="w-5 h-5 shrink-0" /> : <Moon className="w-5 h-5 shrink-0" />}
          {!sidebarCollapsed && (
            <span className="text-sm">{isDark ? 'Light mode' : 'Dark mode'}</span>
          )}
        </button>

        {/* User */}
        {!sidebarCollapsed && user && (
          <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted/50">
            <div className="w-7 h-7 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
              <span className="text-xs font-bold text-primary">
                {user.name?.charAt(0)?.toUpperCase() ?? 'U'}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold truncate">{user.name}</p>
              <p className="text-[11px] text-muted-foreground truncate">{user.role}</p>
            </div>
          </div>
        )}

        {/* Logout */}
        <button
          onClick={handleLogout}
          className={cn('sidebar-item w-full text-destructive hover:bg-destructive/10')}
        >
          <LogOut className="w-5 h-5 shrink-0" />
          {!sidebarCollapsed && <span className="text-sm">Logout</span>}
        </button>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={toggleSidebar}
        className="absolute top-5 -right-3 z-10 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-card shadow-sm hover:bg-muted transition-colors"
      >
        <ChevronLeft
          className={cn('w-3 h-3 transition-transform duration-300', sidebarCollapsed && 'rotate-180')}
        />
      </button>
    </motion.aside>
  )
}

export const TopBar = ({ title, subtitle }: { title: string; subtitle?: string }) => {
  const { toggleSidebar } = useUIStore()

  return (
    <header className="sticky top-0 z-20 flex items-center gap-4 px-6 py-4 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <button
        onClick={toggleSidebar}
        className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
      >
        <Menu className="w-5 h-5" />
      </button>
      <div>
        <h1 className="font-display font-bold text-xl leading-none">{title}</h1>
        {subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}
      </div>
    </header>
  )
}
