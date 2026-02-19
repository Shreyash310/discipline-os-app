import { NavLink, useNavigate, useLocation, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import {
    LayoutDashboard, Timer, Settings, LogOut, Flame, X, Menu,
    BookOpen, BarChart3, ShieldAlert, Wind, Sun, Moon
} from 'lucide-react'
import { useState } from 'react'

const navItems = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/focus', label: 'Focus', icon: Timer },
    { to: '/journal', label: 'Journal', icon: BookOpen },
    { to: '/progress', label: 'Progress', icon: BarChart3 },
    { to: '/emergency', label: 'Urge SOS', icon: ShieldAlert },
    { to: '/breathe', label: 'Breathe', icon: Wind },
    { to: '/settings', label: 'Settings', icon: Settings },
]

export default function Navbar() {
    const { logout, user, theme, toggleTheme } = useAuth()
    const navigate = useNavigate()
    const location = useLocation()
    const [mobileOpen, setMobileOpen] = useState(false)

    const handleLogout = () => {
        logout()
        navigate('/')
    }

    // Mobile bottom nav shows only first 5 items
    const mobileItems = navItems.slice(0, 5)

    return (
        <>
            {/* Desktop Sidebar */}
            <aside className="desktop-sidebar" style={{
                position: 'fixed', left: 0, top: 0, bottom: 0,
                width: 'var(--sidebar-width)',
                background: 'var(--bg-secondary)',
                borderRight: '1px solid var(--border-color)',
                display: 'flex', flexDirection: 'column',
                padding: 'var(--spacing-lg)',
                zIndex: 100
            }}>
                {/* Logo */}
                <Link to="/dashboard" style={{
                    display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)',
                    marginBottom: 'var(--spacing-2xl)', padding: 'var(--spacing-sm)',
                    textDecoration: 'none'
                }}>
                    <div style={{
                        width: 40, height: 40, borderRadius: 'var(--border-radius)',
                        background: 'var(--gradient-accent)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                        <Flame size={22} color="white" />
                    </div>
                    <span style={{
                        fontSize: 'var(--font-size-lg)', fontWeight: 800,
                        background: 'var(--gradient-hero)',
                        backgroundClip: 'text', WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        DisciplineOS
                    </span>
                </Link>

                {/* Nav Items */}
                <nav style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-xs)', flex: 1 }}>
                    {navItems.map(item => {
                        const Icon = item.icon
                        const isActive = location.pathname === item.to
                        return (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)',
                                    padding: '10px var(--spacing-md)',
                                    borderRadius: 'var(--border-radius)',
                                    color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
                                    background: isActive ? 'rgba(124, 58, 237, 0.15)' : 'transparent',
                                    fontWeight: isActive ? 600 : 400,
                                    fontSize: 'var(--font-size-sm)',
                                    transition: 'all var(--transition-fast)',
                                    textDecoration: 'none',
                                    position: 'relative'
                                }}
                            >
                                <Icon size={18} style={{ opacity: isActive ? 1 : 0.6 }} />
                                {item.label}
                                {isActive && (
                                    <div style={{
                                        position: 'absolute', left: 0, width: 3, height: 20,
                                        borderRadius: '0 3px 3px 0',
                                        background: 'var(--accent-primary)'
                                    }} />
                                )}
                            </NavLink>
                        )
                    })}
                </nav>

                {/* Theme Toggle + User & Logout */}
                <div style={{
                    borderTop: '1px solid var(--border-color)',
                    paddingTop: 'var(--spacing-md)'
                }}>
                    {/* Theme Toggle */}
                    <button
                        onClick={toggleTheme}
                        style={{
                            display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)',
                            width: '100%', padding: '10px var(--spacing-md)',
                            borderRadius: 'var(--border-radius)',
                            color: 'var(--text-secondary)',
                            background: 'transparent',
                            fontSize: 'var(--font-size-sm)',
                            cursor: 'pointer', marginBottom: 'var(--spacing-sm)'
                        }}
                    >
                        {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                        {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
                    </button>

                    <div style={{
                        fontSize: 'var(--font-size-xs)', color: 'var(--text-muted)',
                        marginBottom: 'var(--spacing-sm)', padding: '0 var(--spacing-sm)',
                        overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'
                    }}>
                        {user?.email}
                    </div>
                    <button
                        onClick={handleLogout}
                        style={{
                            display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)',
                            width: '100%', padding: '10px var(--spacing-md)',
                            borderRadius: 'var(--border-radius)',
                            color: 'var(--text-secondary)',
                            background: 'transparent',
                            fontSize: 'var(--font-size-sm)',
                            cursor: 'pointer'
                        }}
                    >
                        <LogOut size={18} />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Mobile Top Bar */}
            <header className="mobile-topbar" style={{
                position: 'fixed', top: 0, left: 0, right: 0,
                height: 'var(--navbar-height)',
                background: 'var(--bg-secondary)',
                borderBottom: '1px solid var(--border-color)',
                display: 'none', alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0 var(--spacing-md)',
                zIndex: 100
            }}>
                <Link to="/dashboard" style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', textDecoration: 'none', color: 'var(--text-primary)' }}>
                    <Flame size={22} color="var(--accent-primary)" />
                    <span style={{ fontWeight: 800, fontSize: 'var(--font-size-base)' }}>DisciplineOS</span>
                </Link>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                    <button
                        onClick={toggleTheme}
                        style={{ background: 'transparent', color: 'var(--text-secondary)', padding: 6 }}
                    >
                        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        style={{ background: 'transparent', color: 'var(--text-primary)', padding: 4 }}
                    >
                        {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </header>

            {/* Mobile Bottom Nav */}
            <nav className="mobile-bottom-nav" style={{
                position: 'fixed', bottom: 0, left: 0, right: 0,
                height: 'var(--bottom-nav-height)',
                background: 'var(--bg-secondary)',
                borderTop: '1px solid var(--border-color)',
                display: 'none', alignItems: 'center',
                justifyContent: 'space-around',
                paddingBottom: 'env(safe-area-inset-bottom)',
                zIndex: 100
            }}>
                {mobileItems.map(item => {
                    const Icon = item.icon
                    const isActive = location.pathname === item.to
                    return (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            style={{
                                display: 'flex', flexDirection: 'column', alignItems: 'center',
                                gap: 2, padding: '6px 10px',
                                color: isActive ? 'var(--accent-primary)' : 'var(--text-muted)',
                                textDecoration: 'none',
                                fontSize: '10px', fontWeight: isActive ? 600 : 400,
                                transition: 'color var(--transition-fast)'
                            }}
                        >
                            <Icon size={20} />
                            {item.label}
                        </NavLink>
                    )
                })}
            </nav>

            {/* Responsive CSS */}
            <style>{`
        @media (min-width: 769px) {
          .desktop-sidebar { display: flex !important; }
          .mobile-topbar { display: none !important; }
          .mobile-bottom-nav { display: none !important; }
        }
        @media (max-width: 768px) {
          .desktop-sidebar { display: none !important; }
          .mobile-topbar { display: flex !important; }
          .mobile-bottom-nav { display: flex !important; }
        }
      `}</style>
        </>
    )
}
